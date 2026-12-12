const { isMongoConfigured, getDb, setCorsHeaders, verifyAdminRequest, parseJsonBody } = require('./_db');

module.exports = async function handler(req, res) {
  setCorsHeaders(res);
  if (req.method === 'OPTIONS') return res.status(200).end();

  if (!isMongoConfigured()) {
    return res.status(200).json({ ok: false, configured: false, message: 'MONGODB_URI not configured' });
  }

  try {
    const db = await getDb();
    const col = db.collection('store_config');

    if (req.method === 'GET') {
      const [catalogDoc, couponsDoc] = await Promise.all([
        col.findOne({ _id: 'catalog_overrides' }),
        col.findOne({ _id: 'coupons' })
      ]);
      return res.status(200).json({
        ok: true,
        configured: true,
        catalog: catalogDoc ? catalogDoc.data : null,
        coupons: couponsDoc ? couponsDoc.data : null
      });
    }

    if (req.method === 'PUT') {
      if (!verifyAdminRequest(req)) {
        return res.status(403).json({ ok: false, error: 'Admin authorization required' });
      }
      const body = await parseJsonBody(req);
      const ops = [];
      if (body.catalog !== undefined) {
        ops.push(col.updateOne(
          { _id: 'catalog_overrides' },
          { $set: { data: body.catalog, updatedAt: new Date().toISOString() } },
          { upsert: true }
        ));
      }
      if (body.coupons !== undefined) {
        ops.push(col.updateOne(
          { _id: 'coupons' },
          { $set: { data: body.coupons, updatedAt: new Date().toISOString() } },
          { upsert: true }
        ));
      }
      await Promise.all(ops);
      return res.status(200).json({ ok: true, configured: true });
    }

    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  } catch (err) {
    const msg = err.message || 'Store config API error';
    return res.status(500).json({ ok: false, configured: true, message: msg, error: msg });
  }
};
