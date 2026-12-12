const { isMongoConfigured, getDb, setCorsHeaders, verifyAdminRequest, parseJsonBody } = require('./_db');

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

      const doc = {
        ...body,
        orderId,
        customerEmail,
        name,
        phone,
        address,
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
