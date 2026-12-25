const crypto = require('crypto');
const { isMongoConfigured, getDb, setCorsHeaders, parseJsonBody } = require('./_db');

function getRazorpayCredentials() {
  const keyId = String(process.env.RAZORPAY_KEY_ID || '').trim();
  const keySecret = String(process.env.RAZORPAY_KEY_SECRET || '').trim();
  return {
    keyId,
    keySecret,
    configured: Boolean(keyId && keySecret && keyId.startsWith('rzp_'))
  };
}

function verifyRazorpaySignature(orderId, paymentId, signature, secret) {
  const cleanOrderId = String(orderId || '').trim();
  const cleanPaymentId = String(paymentId || '').trim();
  const cleanSig = String(signature || '').trim();
  const cleanSecret = String(secret || '').trim();
  if (!cleanOrderId || !cleanPaymentId || !cleanSig || !cleanSecret) return false;

  const expectedHex = crypto
    .createHmac('sha256', cleanSecret)
    .update(`${cleanOrderId}|${cleanPaymentId}`)
    .digest('hex');

  const expectedBuf = Buffer.from(expectedHex, 'utf8');
  const receivedBuf = Buffer.from(cleanSig, 'utf8');
  if (expectedBuf.length !== receivedBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, receivedBuf);
}

async function handler(req, res) {
  setCorsHeaders(res);
  if (req.method === 'OPTIONS') return res.status(200).end();

  const { keyId, keySecret, configured } = getRazorpayCredentials();

  if (req.method === 'GET') {
    return res.status(200).json({
      ok: true,
      configured,
      mode: !configured ? 'unconfigured' : (keyId.startsWith('rzp_live_') ? 'live' : 'test'),
      keyId: configured ? keyId : null
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const body = await parseJsonBody(req);
    const action = String(body.action || '').trim();

    if (!configured) {
      return res.status(200).json({
        ok: false,
        configured: false,
        reason: 'missing-keys',
        message: 'RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET are not configured in Vercel Environment Variables.'
      });
    }

    if (action === 'createOrder') {
      const amountRupees = Number(body.amountRupees || 0);
      const customerEmail = String(body.customerEmail || '').trim().toLowerCase();
      const receipt = String(body.receipt || `rcpt_${Date.now()}`).slice(0, 40);

      if (!Number.isFinite(amountRupees) || amountRupees <= 0) {
        return res.status(400).json({ ok: false, configured: true, message: 'Valid positive payment amount is required.' });
      }

      if (isMongoConfigured() && customerEmail) {
        const db = await getDb();
        const acct = await db.collection('accounts').findOne({ email: customerEmail }, { projection: { blocked: 1 } });
        if (acct && acct.blocked === true) {
          return res.status(403).json({
            ok: false,
            configured: true,
            blocked: true,
            message: 'Your account has been suspended by Store Admin and cannot complete payments.'
          });
        }
      }

      const amountPaise = Math.round(amountRupees * 100);
      const authHeader = 'Basic ' + Buffer.from(`${keyId}:${keySecret}`).toString('base64');
      const rzpResp = await fetch('https://api.razorpay.com/v1/orders', {
        method: 'POST',
        headers: {
          'Authorization': authHeader,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          amount: amountPaise,
          currency: 'INR',
          receipt,
          payment_capture: 1,
          notes: {
            customerEmail: customerEmail || 'guest@nexusstore.in',
            preferredMethod: String(body.preferredMethod || 'upi')
          }
        })
      });
      const rzpData = await rzpResp.json().catch(() => null);
      if (!rzpResp.ok || !rzpData || !rzpData.id) {
        const errMsg = (rzpData && rzpData.error && rzpData.error.description) || 'Failed to initialize Razorpay order.';
        return res.status(502).json({ ok: false, configured: true, message: errMsg });
      }

      return res.status(200).json({
        ok: true,
        configured: true,
        mode: keyId.startsWith('rzp_live_') ? 'live' : 'test',
        keyId,
        razorpayOrderId: rzpData.id,
        amountPaise: rzpData.amount,
        currency: rzpData.currency || 'INR'
      });
    }

    if (action === 'verifyPayment') {
      const razorpayOrderId = String(body.razorpay_order_id || '').trim();
      const razorpayPaymentId = String(body.razorpay_payment_id || '').trim();
      const razorpaySignature = String(body.razorpay_signature || '').trim();

      const valid = verifyRazorpaySignature(razorpayOrderId, razorpayPaymentId, razorpaySignature, keySecret);
      if (!valid) {
        return res.status(400).json({
          ok: false,
          configured: true,
          verified: false,
          error: 'Payment signature verification failed. Order was not confirmed.'
        });
      }

      return res.status(200).json({
        ok: true,
        configured: true,
        verified: true,
        paymentStatus: 'Verified',
        razorpayOrderId,
        razorpayPaymentId
      });
    }

    return res.status(400).json({ ok: false, configured: true, error: 'Unsupported payment action' });
  } catch (err) {
    const msg = err.message || 'Payment gateway server error';
    return res.status(500).json({ ok: false, configured, message: msg, error: msg });
  }
}

handler.verifyRazorpaySignature = verifyRazorpaySignature;
module.exports = handler;
