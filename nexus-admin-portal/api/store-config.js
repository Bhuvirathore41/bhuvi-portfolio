const { isMongoConfigured, getDb, setCorsHeaders, verifyAdminRequest, parseJsonBody } = require('./_db');

const CONFIG_KEYS = [
  { bodyKey: 'catalog', docId: 'catalog_overrides' },
  { bodyKey: 'coupons', docId: 'coupons' },
  { bodyKey: 'categories', docId: 'categories' },
  { bodyKey: 'reviews', docId: 'reviews' },
  { bodyKey: 'settings', docId: 'settings' }
];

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
      const docs = await Promise.all(CONFIG_KEYS.map((k) => col.findOne({ _id: k.docId })));
      const payload = { ok: true, configured: true };
      CONFIG_KEYS.forEach((k, idx) => {
        payload[k.bodyKey] = docs[idx] ? docs[idx].data : null;
      });
      return res.status(200).json(payload);
    }

    if (req.method === 'PUT') {
      if (!verifyAdminRequest(req)) {
        return res.status(403).json({ ok: false, error: 'Admin authorization required' });
      }
      const body = await parseJsonBody(req);
      const now = new Date().toISOString();
      const ops = [];
      for (const k of CONFIG_KEYS) {
        if (body[k.bodyKey] !== undefined) {
          ops.push(col.updateOne(
            { _id: k.docId },
            { $set: { data: body[k.bodyKey], updatedAt: now } },
            { upsert: true }
          ));
        }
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
