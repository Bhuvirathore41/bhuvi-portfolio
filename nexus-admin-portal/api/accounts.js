const crypto = require('crypto');
const { ADMIN_EMAIL, isMongoConfigured, getDb, setCorsHeaders, getAllowedAdminPins, verifyAdminRequest, parseJsonBody } = require('./_db');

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
      const password = String(body.password || '');

      if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ ok: false, message: 'Please enter a valid full name and email address.' });
      }
      if (phone.replace(/\D/g, '').length < 10) {
        return res.status(400).json({ ok: false, message: 'Please enter a valid 10-digit mobile number.' });
      }
      if (password.length < 6) {
        return res.status(400).json({ ok: false, message: 'Password must be at least 6 characters long.' });
      }

      const dup = await col.findOne({ email });
      if (dup) {
        return res.status(409).json({ ok: false, message: `An account for "${email}" already exists. Please Sign In.` });
      }

      const newDoc = {
        name,
        email,
        phone,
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
      const isAdminAcct = email === ADMIN_EMAIL;
      const passwordMatched = verifyPassword(password, acct.passwordHash) ||
        (isAdminAcct && !acct.passwordResetAt && getAllowedAdminPins().includes(password));
      if (!passwordMatched) {
        return res.status(401).json({ ok: false, reason: 'wrong-password', message: 'Incorrect password. Please try again.' });
      }
      return res.status(200).json({ ok: true, configured: true, account: sanitizeAccount(acct) });
    }

    if (action === 'adminResetPassword') {
      const email = String(body.email || '').trim().toLowerCase();
      const phoneDigits = String(body.phone || '').replace(/\D/g, '').slice(-10);
      const newPassword = String(body.newPassword || '').trim();
      const recoveryCode = String(body.recoveryCode || '').trim();
      const expectedCode = String(body.expectedCode || '').trim();

      if (email !== ADMIN_EMAIL) {
        return res.status(403).json({ ok: false, message: 'Password recovery is restricted to the authorized Super Admin account.' });
      }
      const adminAcct = await ensureSeededAdminAccount(col);
      const registeredDigits = String(adminAcct.phone || '7999510832').replace(/\D/g, '').slice(-10);
      if (!phoneDigits || phoneDigits !== registeredDigits) {
        return res.status(400).json({ ok: false, message: 'Recovery mobile number does not match the registered Super Admin number.' });
      }
      if (!recoveryCode || recoveryCode !== expectedCode) {
        return res.status(400).json({ ok: false, message: 'Invalid 6-digit recovery code.' });
      }
      if (newPassword.length < 6) {
        return res.status(400).json({ ok: false, message: 'New password must be at least 6 characters long.' });
      }

      const nowIso = new Date().toISOString();
      await col.updateOne(
        { email: ADMIN_EMAIL },
        { $set: { passwordHash: hashPassword(newPassword), passwordResetAt: nowIso, updatedAt: nowIso } }
      );
      return res.status(200).json({ ok: true, configured: true, message: 'Super Admin password updated successfully.' });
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
