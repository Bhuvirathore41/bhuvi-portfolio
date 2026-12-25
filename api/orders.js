const { isMongoConfigured, getDb, setCorsHeaders, verifyAdminRequest, parseJsonBody } = require('./_db');
const { verifyRazorpaySignature } = require('./payments');

module.exports = async function handler(req, res) {
  setCorsHeaders(res);
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (!isMongoConfigured()) {
    return res.status(200).json({ ok: false, configured: false, orders: [], message: 'MONGODB_URI not configured' });
  }

  try {
    const db = await getDb();
    const col = db.collection('orders');

    if (req.method === 'GET') {
      const isAdminReq = String(req.query?.admin || '').toLowerCase() === 'true';
      if (isAdminReq) {
        if (!verifyAdminRequest(req)) {
          return res.status(403).json({ ok: false, error: 'Admin authorization required' });
        }
        const orders = await col.find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).toArray();
        return res.status(200).json({ ok: true, configured: true, orders });
      }

      const email = String(req.query?.email || '').trim().toLowerCase();
      if (!email) {
        return res.status(400).json({ ok: false, error: 'Customer email query is required' });
      }
      const orders = await col
        .find({ customerEmail: email }, { projection: { _id: 0 } })
        .sort({ createdAt: -1 })
        .toArray();
      return res.status(200).json({ ok: true, configured: true, orders });
    }

    if (req.method === 'POST') {
      const body = await parseJsonBody(req);
      const orderId = String(body.orderId || '').trim();
      const customerEmail = String(body.customerEmail || '').trim().toLowerCase();
      const name = String(body.name || '').trim();
      const phone = String(body.phone || '').trim();
      const address = String(body.address || '').trim();

      if (!orderId || !customerEmail || !name || !phone || !address || !Array.isArray(body.items) || body.items.length === 0) {
        return res.status(400).json({ ok: false, error: 'Missing required order fields' });
      }

      // Enforce Admin account suspension on backend: reject any order from a blocked customer account
      const buyerAcct = await db.collection('accounts').findOne({ email: customerEmail }, { projection: { blocked: 1 } });
      if (buyerAcct && buyerAcct.blocked === true) {
        const blockMsg = 'Your account has been suspended by Store Admin and cannot place orders.';
        return res.status(403).json({ ok: false, configured: true, blocked: true, reason: 'blocked', message: blockMsg, error: blockMsg });
      }

      // Check whether this POST updates cancellation/return on an existing customer order
      const existingOrder = await col.findOne({ orderId }, { projection: { orderId: 1, customerEmail: 1 } });
      const isCustomerStatusAction = Boolean(
        existingOrder &&
        existingOrder.customerEmail === customerEmail &&
        (body.cancelledBy === 'user' || /cancel|return/i.test(String(body.status || '')))
      );

      // Enforce Admin stock status on backend for new order placements
      if (!isCustomerStatusAction) {
        const catalogDoc = await db.collection('store_config').findOne({ _id: 'catalog_overrides' });
        const cfg = catalogDoc && catalogDoc.data ? catalogDoc.data : {};
        const overrides = cfg.overrides || {};
        const customList = Array.isArray(cfg.custom) ? cfg.custom : [];
        const deletedIds = Array.isArray(cfg.deletedIds) ? cfg.deletedIds : [];
        for (const item of body.items) {
          const id = String(item.id || '').trim();
          const storage = String(item.storage || '').trim();
          const customMatch = customList.find((c) => c.id === id);
          const stockStatus = (overrides[id] && overrides[id].stockType) || (customMatch && customMatch.stockType) || 'in-stock';
          const storageStockMap = (overrides[id] && overrides[id].storageStock) || (customMatch && customMatch.storageStock) || null;
          const storageStatus = (storage && storageStockMap && storageStockMap[storage]) || stockStatus;
          if (deletedIds.includes(id) || stockStatus === 'out-of-stock' || storageStatus === 'out-of-stock') {
            const msg = `${item.name || id}${storage ? ` (${storage})` : ''} is currently out of stock and cannot be ordered.`;
            return res.status(400).json({ ok: false, configured: true, message: msg, error: msg });
          }
        }
      }

      const placedBy = body.placedBy === 'admin' ? 'admin' : 'user';
      let paymentVerified = Boolean(body.paymentVerified);
      const rzpOrderId = String(body.razorpayOrderId || '').trim();
      const rzpPayId = String(body.razorpayPaymentId || '').trim();
      const rzpSig = String(body.razorpaySignature || '').trim();
      const rzpSecret = String(process.env.RAZORPAY_KEY_SECRET || '').trim();

      if (rzpOrderId && rzpPayId && rzpSig && rzpSecret) {
        const sigValid = verifyRazorpaySignature(rzpOrderId, rzpPayId, rzpSig, rzpSecret);
        if (!sigValid) {
          return res.status(400).json({ ok: false, configured: true, error: 'Razorpay payment signature verification failed.' });
        }
        paymentVerified = true;
      }

      const doc = {
        ...body,
        orderId,
        customerEmail,
        name,
        phone,
        address,
        placedBy,
        updatedBy: body.updatedBy || placedBy,
        cancelledBy: body.cancelledBy || null,
        paymentVerified,
        paymentStatus: body.paymentStatus || (paymentVerified ? 'Verified' : (/cod/i.test(String(body.payMethod || '')) ? 'Pending COD' : (body.utrNumber ? 'Awaiting Merchant UTR Verification' : 'Pending Verification'))),
        utrNumber: body.utrNumber ? String(body.utrNumber).trim() : null,
        createdAt: body.createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };

      await col.updateOne({ orderId }, { $set: doc }, { upsert: true });
      return res.status(201).json({ ok: true, configured: true, order: doc });
    }

    if (req.method === 'PATCH') {
      if (!verifyAdminRequest(req)) {
        return res.status(403).json({ ok: false, error: 'Admin authorization required' });
      }
      const body = await parseJsonBody(req);
      const orderId = String(body.orderId || '').trim();
      if (!orderId) {
        return res.status(400).json({ ok: false, error: 'orderId is required' });
      }

      const updateFields = { updatedAt: new Date().toISOString() };
      if (typeof body.trackingStep === 'number') updateFields.trackingStep = body.trackingStep;
      if (typeof body.status === 'string' && body.status.trim()) updateFields.status = body.status.trim();
      if (typeof body.paymentStatus === 'string' && body.paymentStatus.trim()) updateFields.paymentStatus = body.paymentStatus.trim();
      if (typeof body.paymentVerified === 'boolean') updateFields.paymentVerified = body.paymentVerified;
      if (typeof body.paymentVerifiedAt === 'string' || body.paymentVerifiedAt === null) updateFields.paymentVerifiedAt = body.paymentVerifiedAt;
      if (typeof body.utrNumber === 'string' || body.utrNumber === null) updateFields.utrNumber = body.utrNumber;
      if (body.cancelledBy === 'admin' || body.cancelledBy === 'user' || body.cancelledBy === null) {
        updateFields.cancelledBy = body.cancelledBy;
      }
      if (typeof body.cancelledAt === 'string' || body.cancelledAt === null) {
        updateFields.cancelledAt = body.cancelledAt;
      }
      if (typeof body.cancelReason === 'string' || body.cancelReason === null) {
        updateFields.cancelReason = body.cancelReason;
      }
      if (body.updatedBy === 'admin' || body.updatedBy === 'user') {
        updateFields.updatedBy = body.updatedBy;
      }
      if (body.placedBy === 'admin' || body.placedBy === 'user') {
        updateFields.placedBy = body.placedBy;
      }

      await col.updateOne({ orderId }, { $set: updateFields });
      return res.status(200).json({ ok: true, configured: true, orderId, ...updateFields });
    }

    if (req.method === 'DELETE') {
      if (!verifyAdminRequest(req)) {
        return res.status(403).json({ ok: false, error: 'Admin authorization required' });
      }
      const orderId = String(req.query?.orderId || '').trim();
      if (!orderId) {
        return res.status(400).json({ ok: false, error: 'orderId query parameter is required' });
      }
      await col.deleteOne({ orderId });
      return res.status(200).json({ ok: true, configured: true, deleted: orderId });
    }

    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  } catch (err) {
    const msg = err.message || 'Orders API error';
    return res.status(500).json({ ok: false, configured: true, message: msg, error: msg });
  }
};
