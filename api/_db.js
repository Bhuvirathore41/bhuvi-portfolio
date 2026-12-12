const { MongoClient } = require('mongodb');

const ADMIN_EMAIL = 'rathorebhuvi52@gmail.com';
const DEFAULT_DB_NAME = process.env.MONGODB_DB || 'nexusstore';

function isMongoConfigured() {
  return Boolean(process.env.MONGODB_URI && String(process.env.MONGODB_URI).trim());
}

async function getDb() {
  const uri = String(process.env.MONGODB_URI || '').trim();
  if (!uri) {
    const err = new Error('MONGODB_URI environment variable is not configured.');
    err.code = 'MONGO_NOT_CONFIGURED';
    throw err;
  }

  if (!globalThis._nexusMongoPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 5,
      serverSelectionTimeoutMS: 5000
    });
    globalThis._nexusMongoPromise = client.connect().catch((err) => {
      globalThis._nexusMongoPromise = null;
      throw err;
    });
  }

  const client = await globalThis._nexusMongoPromise;
  return client.db(DEFAULT_DB_NAME);
}

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, X-Admin-Email, X-Admin-Pin');
}

function getAllowedAdminPins() {
  const custom = process.env.ADMIN_PASSCODE || process.env.ADMIN_PINS || '';
  const list = custom
    ? custom.split(',').map((s) => s.trim()).filter(Boolean)
    : ['admin123', '2026', 'bhuvi2026'];
  return list;
}

function verifyAdminRequest(req) {
  const email = String(req.headers['x-admin-email'] || '').trim().toLowerCase();
  const pin = String(req.headers['x-admin-pin'] || '').trim();
  if (email !== ADMIN_EMAIL) return false;
  return getAllowedAdminPins().includes(pin);
}

async function parseJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string' && req.body.trim()) {
    return JSON.parse(req.body);
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => { raw += chunk; });
    req.on('end', () => {
      if (!raw.trim()) return resolve({});
      try { resolve(JSON.parse(raw)); } catch (err) { reject(err); }
    });
    req.on('error', reject);
  });
}

module.exports = {
  ADMIN_EMAIL,
  DEFAULT_DB_NAME,
  isMongoConfigured,
  getDb,
  setCorsHeaders,
  verifyAdminRequest,
  parseJsonBody
};
