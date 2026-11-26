const crypto = require('crypto');

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'osculative';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '2005';
const TOKEN_SECRET =
  process.env.AUTH_SECRET ||
  crypto.createHash('sha256').update(`neuralearn:${ADMIN_USERNAME}:${ADMIN_PASSWORD}`).digest('hex');

const TOKEN_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ''));
  const bufB = Buffer.from(String(b || ''));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function verifyCredentials(username, password) {
  return safeEqual(username, ADMIN_USERNAME) && safeEqual(password, ADMIN_PASSWORD);
}

function signToken(username) {
  const payload = Buffer.from(
    JSON.stringify({ u: username, exp: Date.now() + TOKEN_TTL_MS })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  const expected = crypto.createHmac('sha256', TOKEN_SECRET).update(payload).digest('base64url');
  if (!safeEqual(sig, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data.exp || Date.now() > data.exp) return null;
    return data;
  } catch {
    return null;
  }
}

function extractBearer(req) {
  const header = req.headers.authorization || '';
  if (header.startsWith('Bearer ')) return header.slice(7).trim();
  return null;
}

function requireAdmin(req, res, next) {
  const token = extractBearer(req);
  const decoded = verifyToken(token);
  if (!decoded) {
    return res.status(401).json({ error: 'Admin authentication required. Please log in.' });
  }
  req.admin = { username: decoded.u };
  return next();
}

module.exports = {
  verifyCredentials,
  signToken,
  verifyToken,
  extractBearer,
  requireAdmin,
};
