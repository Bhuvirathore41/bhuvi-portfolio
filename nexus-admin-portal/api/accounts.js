const crypto = require('crypto');
const { ADMIN_EMAIL, isMongoConfigured, getDb, setCorsHeaders, verifyAdminRequest, parseJsonBody } = require('./_db');

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  const keyBuf = Buffer.from(keyHex, 'hex');
  const derivedBuf = crypto.scryptSync(String(password), salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return crypto.timingSafeEqual(keyBuf, derivedBuf);
}

function sanitizeAccount(doc) {
  if (!doc) return null;
  const { _id, passwordHash, password, ...safe } = doc;
  return safe;
}

function normalizePhone10(rawPhone) {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  if (digits.length < 10) return '';
  return digits.slice(-10);
}

async function findAccountByPhone(col, phone10) {
  if (!phone10 || phone10.length !== 10) return null;
  const byNorm = await col.findOne({ phoneNormalized: phone10 });
  if (byNorm) return byNorm;
  const spacedPattern = phone10.split('').join('[-\\s]*') + '$';
  const candidate = await col.findOne({ phone: { $regex: spacedPattern } });
  if (candidate) return candidate;
  const allDocs = await col.find({}).toArray();
  return allDocs.find((doc) => normalizePhone10(doc.phone) === phone10) || null;
}

async function dispatchSmsOtp(phone10, otp) {
  const fast2smsKey = String(process.env.FAST2SMS_API_KEY || '').trim();
  if (fast2smsKey && typeof fetch === 'function') {
    const res = await fetch('https://www.fast2sms.com/dev/bulkV2', {
      method: 'POST',
      headers: {
        authorization: fast2smsKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        route: process.env.FAST2SMS_ROUTE || 'q',
        message: `Your NexusStore login verification OTP is ${otp}. Valid for 5 minutes. Do not share this code.`,
        language: 'english',
        flash: 0,
        numbers: phone10
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.return === false) {
      throw new Error(data.message?.[0] || data.message || 'Fast2SMS failed to deliver OTP.');
    }
    return { delivered: true, provider: 'fast2sms' };
  }

  const twilioSid = String(process.env.TWILIO_ACCOUNT_SID || '').trim();
  const twilioToken = String(process.env.TWILIO_AUTH_TOKEN || '').trim();
  const twilioFrom = String(process.env.TWILIO_PHONE_NUMBER || '').trim();
  if (twilioSid && twilioToken && twilioFrom && typeof fetch === 'function') {
    const authHeader = 'Basic ' + Buffer.from(`${twilioSid}:${twilioToken}`).toString('base64');
    const body = new URLSearchParams({
      To: `+91${phone10}`,
      From: twilioFrom,
      Body: `Your NexusStore verification OTP is ${otp}. Valid for 5 minutes.`
    });
    const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${twilioSid}/Messages.json`, {
      method: 'POST',
      headers: {
        Authorization: authHeader,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: body.toString()
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.message || 'Twilio failed to send SMS OTP.');
    }
    return { delivered: true, provider: 'twilio' };
  }

  const twoFactorKey = String(process.env.TWO_FACTOR_API_KEY || '').trim();
  if (twoFactorKey && typeof fetch === 'function') {
    const res = await fetch(`https://2factor.in/API/V1/${encodeURIComponent(twoFactorKey)}/SMS/+91${phone10}/${encodeURIComponent(otp)}`);
    const data = await res.json().catch(() => ({}));
    if (!res.ok || String(data.Status || '').toLowerCase() !== 'success') {
      throw new Error(data.Details || '2Factor SMS delivery failed.');
    }
    return { delivered: true, provider: '2factor' };
  }

  return { delivered: false, provider: 'demo' };
}

async function ensureSeededAdminAccount(col) {
  const existing = await col.findOne({ email: ADMIN_EMAIL });
  if (existing) return existing;
  const adminDoc = {
    name: 'Bhuvi Rathore',
    email: ADMIN_EMAIL,
    phone: '7999510832',
    passwordHash: hashPassword('admin123'),
    role: 'super_admin',
    address: 'City Center, Near MPCT Campus',
    city: 'Gwalior',
    state: 'Madhya Pradesh',
    pin: '474001',
    onboardingCompleted: true,
    preferredCategories: ['phones', 'laptops'],
    preferredPayment: 'Razorpay',
    deliveryPreference: 'Standard Free Delivery',
    createdAt: new Date().toISOString()
  };
  await col.insertOne(adminDoc);
  return adminDoc;
}

module.exports = async function handler(req, res) {
  setCorsHeaders(res);
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (!isMongoConfigured()) {
    return res.status(200).json({ ok: false, configured: false, message: 'MONGODB_URI not configured' });
  }

  try {
    const db = await getDb();
    const col = db.collection('accounts');
    await ensureSeededAdminAccount(col);

    if (req.method === 'GET') {
      const statusEmail = String(req.query?.statusEmail || '').trim().toLowerCase();
      if (statusEmail) {
        const acct = await col.findOne({ email: statusEmail }, { projection: { _id: 0, blocked: 1 } });
        return res.status(200).json({
          ok: true,
          configured: true,
          exists: Boolean(acct),
          blocked: Boolean(acct && acct.blocked === true)
        });
      }
      const isAdminReq = String(req.query?.admin || '').toLowerCase() === 'true';
      if (!isAdminReq || !verifyAdminRequest(req)) {
        return res.status(403).json({ ok: false, error: 'Admin authorization required' });
      }
      const accounts = await col
        .find({}, { projection: { _id: 0, passwordHash: 0, password: 0 } })
        .sort({ createdAt: -1 })
        .toArray();
      return res.status(200).json({ ok: true, configured: true, accounts });
    }

    if (req.method === 'PATCH') {
      if (!verifyAdminRequest(req)) {
        return res.status(403).json({ ok: false, error: 'Admin authorization required' });
      }
      const body = await parseJsonBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      if (!email || email === ADMIN_EMAIL) {
        return res.status(400).json({ ok: false, message: 'Valid customer email is required' });
      }
      const updates = { updatedAt: new Date().toISOString() };
      if (typeof body.blocked === 'boolean') updates.blocked = body.blocked;
      await col.updateOne({ email }, { $set: updates });
      const updated = await col.findOne({ email });
      return res.status(200).json({ ok: true, configured: true, account: sanitizeAccount(updated) });
    }

    if (req.method !== 'POST') {
      return res.status(405).json({ ok: false, error: 'Method not allowed' });
    }

    const body = await parseJsonBody(req);
    const action = String(body.action || '').trim();

    if (action === 'register') {
      const name = String(body.name || '').trim();
      const email = String(body.email || '').trim().toLowerCase();
      const phone = String(body.phone || '').trim();
      const phone10 = normalizePhone10(phone);
      const password = String(body.password || '');

      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ ok: false, message: 'Please enter a valid full name and email address.' });
      }
      if (!phone10) {
        return res.status(400).json({ ok: false, message: 'Please enter a valid 10-digit mobile number.' });
      }
      if (password.length < 6) {
        return res.status(400).json({ ok: false, message: 'Password must be at least 6 characters long.' });
      }

      const dup = await col.findOne({ email });
      if (dup) {
        return res.status(409).json({ ok: false, message: `An account for "${email}" already exists. Please Sign In.` });
      }
      const dupPhone = await findAccountByPhone(col, phone10);
      if (dupPhone) {
        return res.status(409).json({ ok: false, message: `Mobile number ending in ${phone10.slice(-4)} is already registered. Please Sign In.` });
      }

      const newDoc = {
        name,
        email,
        phone,
        phoneNormalized: phone10,
        passwordHash: hashPassword(password),
        role: email === ADMIN_EMAIL ? 'super_admin' : 'customer',
        address: '',
        city: '',
        state: '',
        pin: '',
        onboardingCompleted: false,
        preferredCategories: ['phones'],
        preferredPayment: 'Razorpay',
        deliveryPreference: 'Standard Free Delivery',
        createdAt: new Date().toISOString()
      };
      await col.insertOne(newDoc);
      return res.status(201).json({ ok: true, configured: true, account: sanitizeAccount(newDoc) });
    }

    if (action === 'login') {
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      if (!email || !password) {
        return res.status(400).json({ ok: false, message: 'Please enter both your email address and password.' });
      }
      const acct = await col.findOne({ email });
      if (!acct) {
        return res.status(404).json({ ok: false, reason: 'not-found', message: `No account found for "${email}". Please Create Account first.` });
      }
      if (acct.blocked === true) {
        return res.status(403).json({ ok: false, reason: 'blocked', message: 'Account is temporarily suspended. Please contact support.' });
      }
      if (!verifyPassword(password, acct.passwordHash)) {
        return res.status(401).json({ ok: false, reason: 'wrong-password', message: 'Incorrect password. Please try again.' });
      }
      return res.status(200).json({ ok: true, configured: true, account: sanitizeAccount(acct) });
    }

    if (action === 'sendPhoneOtp') {
      const phone10 = normalizePhone10(body.phone);
      if (!phone10) {
        return res.status(400).json({ ok: false, message: 'Please enter a valid 10-digit mobile number.' });
      }
      const acct = await findAccountByPhone(col, phone10);
      if (!acct) {
        return res.status(404).json({ ok: false, reason: 'not-found', message: `No account registered with mobile ending in ${phone10.slice(-4)}. Please Create Account first.` });
      }
      if (acct.blocked === true) {
        return res.status(403).json({ ok: false, reason: 'blocked', message: 'Account is temporarily suspended. Please contact support.' });
      }

      const otpCol = db.collection('phone_otps');
      const existingOtp = await otpCol.findOne({ phoneNormalized: phone10 });
      if (existingOtp && existingOtp.lastSentAt) {
        const elapsedMs = Date.now() - new Date(existingOtp.lastSentAt).getTime();
        if (elapsedMs < 20000) {
          const waitSec = Math.ceil((20000 - elapsedMs) / 1000);
          return res.status(429).json({ ok: false, message: `Please wait ${waitSec}s before requesting another OTP.` });
        }
      }

      const otp = String(crypto.randomInt(100000, 1000000));
      const nowIso = new Date().toISOString();
      const expiresAt = new Date(Date.now() + 5 * 60 * 1000).toISOString();
      await otpCol.updateOne(
        { phoneNormalized: phone10 },
        {
          $set: {
            phoneNormalized: phone10,
            email: acct.email,
            otpHash: hashPassword(otp),
            attempts: 0,
            lastSentAt: nowIso,
            expiresAt
          }
        },
        { upsert: true }
      );
      if (!acct.phoneNormalized) {
        await col.updateOne({ email: acct.email }, { $set: { phoneNormalized: phone10 } });
      }

      let smsStatus;
      try {
        smsStatus = await dispatchSmsOtp(phone10, otp);
      } catch (smsErr) {
        return res.status(502).json({ ok: false, configured: true, message: smsErr.message || 'Could not send SMS OTP.' });
      }

      return res.status(200).json({
        ok: true,
        configured: true,
        smsDelivered: smsStatus.delivered,
        provider: smsStatus.provider,
        ...(smsStatus.delivered ? {} : { testOtp: otp }),
        maskedPhone: '******' + phone10.slice(-4),
        expiresInSec: 300,
        message: smsStatus.delivered
          ? `6-digit OTP sent to your mobile ending in ${phone10.slice(-4)}.`
          : `Test Mode (SMS provider not configured): use code ${otp} to verify.`
      });
    }

    if (action === 'verifyPhoneOtp') {
      const phone10 = normalizePhone10(body.phone);
      const otp = String(body.otp || '').replace(/\D/g, '');
      if (!phone10) {
        return res.status(400).json({ ok: false, message: 'Please enter a valid 10-digit mobile number.' });
      }
      if (otp.length !== 6) {
        return res.status(400).json({ ok: false, message: 'Please enter the 6-digit OTP.' });
      }

      const otpCol = db.collection('phone_otps');
      const otpDoc = await otpCol.findOne({ phoneNormalized: phone10 });
      if (!otpDoc) {
        return res.status(400).json({ ok: false, message: 'No active OTP found for this number. Please tap Send OTP again.' });
      }
      if (new Date(otpDoc.expiresAt).getTime() < Date.now()) {
        await otpCol.deleteOne({ phoneNormalized: phone10 });
        return res.status(400).json({ ok: false, message: 'OTP expired. Please request a new 6-digit code.' });
      }
      if ((otpDoc.attempts || 0) >= 5) {
        await otpCol.deleteOne({ phoneNormalized: phone10 });
        return res.status(429).json({ ok: false, message: 'Too many wrong OTP attempts. Please request a fresh OTP.' });
      }

      if (!verifyPassword(otp, otpDoc.otpHash)) {
        await otpCol.updateOne({ phoneNormalized: phone10 }, { $inc: { attempts: 1 } });
        return res.status(401).json({ ok: false, reason: 'invalid-otp', message: 'Invalid OTP. Please check the 6-digit code and try again.' });
      }

      await otpCol.deleteOne({ phoneNormalized: phone10 });
      const acct = (await col.findOne({ email: otpDoc.email })) || (await findAccountByPhone(col, phone10));
      if (!acct) {
        return res.status(404).json({ ok: false, reason: 'not-found', message: 'Account could not be found.' });
      }
      if (acct.blocked === true) {
        return res.status(403).json({ ok: false, reason: 'blocked', message: 'Account is temporarily suspended. Please contact support.' });
      }
      return res.status(200).json({ ok: true, configured: true, account: sanitizeAccount(acct) });
    }

    if (action === 'updateProfile') {
      const email = String(body.email || '').trim().toLowerCase();
      if (!email) {
        return res.status(400).json({ ok: false, message: 'Email is required' });
      }
      const existingProfile = await col.findOne({ email }, { projection: { blocked: 1 } });
      if (existingProfile && existingProfile.blocked === true) {
        return res.status(403).json({ ok: false, reason: 'blocked', blocked: true, message: 'Account is temporarily suspended. Please contact support.' });
      }
      const allowedKeys = [
        'name', 'phone', 'address', 'city', 'state', 'pin',
        'preferredCategories', 'preferredPayment', 'deliveryPreference', 'onboardingCompleted'
      ];
      const updates = { updatedAt: new Date().toISOString() };
      for (const k of allowedKeys) {
        if (body[k] !== undefined) updates[k] = body[k];
      }
      if (body.phone !== undefined) {
        const p10 = normalizePhone10(body.phone);
        if (p10) updates.phoneNormalized = p10;
      }
      await col.updateOne({ email }, { $set: updates });
      const updated = await col.findOne({ email });
      return res.status(200).json({ ok: true, configured: true, account: sanitizeAccount(updated) });
    }

    return res.status(400).json({ ok: false, message: 'Unsupported action' });
  } catch (err) {
    const msg = err.message || 'Accounts API error';
    return res.status(500).json({ ok: false, configured: true, message: msg, error: msg });
  }
};
