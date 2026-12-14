const { DEFAULT_DB_NAME, isMongoConfigured, getConfiguredSmsProvider, getDb, setCorsHeaders } = require('./_db');

module.exports = async function handler(req, res) {
  setCorsHeaders(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  const smsProvider = getConfiguredSmsProvider();

  if (!isMongoConfigured()) {
    return res.status(200).json({
      ok: true,
      configured: false,
      connected: false,
      database: DEFAULT_DB_NAME,
      smsGatewayConfigured: Boolean(smsProvider),
      smsProvider: smsProvider || null,
      message: 'MONGODB_URI is not configured yet. Store is running in local browser mode.'
    });
  }

  try {
    const db = await getDb();
    await db.command({ ping: 1 });
    return res.status(200).json({
      ok: true,
      configured: true,
      connected: true,
      database: DEFAULT_DB_NAME,
      smsGatewayConfigured: Boolean(smsProvider),
      smsProvider: smsProvider || null
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      configured: true,
      connected: false,
      smsGatewayConfigured: Boolean(smsProvider),
      smsProvider: smsProvider || null,
      error: err.message || 'Failed to connect to MongoDB Atlas'
    });
  }
};
