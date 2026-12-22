'use strict';

/**
 * Server-side authentication for organizers (admins) and jury members (judges).
 *
 * - Admin passwords are bcrypt hashes stored in the `admins` table (never shipped
 *   to the browser). `ADMIN_PASSWORD` is re-hashed on boot when provided.
 * - Sessions are signed JWTs stored in an httpOnly, SameSite=Lax cookie (an
 *   Authorization: Bearer <token> header is also accepted for API clients).
 */

const crypto = require('node:crypto');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { db } = require('./db');

const COOKIE_NAME = 'k27_session';
const TOKEN_TTL_SECONDS = 12 * 60 * 60; // 12 hours
const ADMIN_USERNAME = String(process.env.ADMIN_USERNAME || 'swapanth kumar').trim() || 'swapanth kumar';

let jwtSecret = String(process.env.JWT_SECRET || '').trim();
if (jwtSecret.length < 16) {
  jwtSecret = crypto.randomBytes(48).toString('hex');
  console.warn(
    '[auth] JWT_SECRET is missing or too short. Using an ephemeral secret for this process; ' +
    'sessions will be invalidated on restart. Set a long JWT_SECRET in .env for production.'
  );
}

function safeEqual(a, b) {
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

/**
 * Ensure an admin account exists. When ADMIN_PASSWORD is set, it is always the
 * source of truth; otherwise a strong random password is generated once and
 * printed to the server console.
 */
async function initializeAuth() {
  const envPassword = process.env.ADMIN_PASSWORD;
  const existing = db.prepare('SELECT id FROM admins WHERE username = ?').get(ADMIN_USERNAME);

  if (envPassword) {
    const hash = await bcrypt.hash(String(envPassword), 10);
    if (existing) {
      db.prepare('UPDATE admins SET password_hash = ?, role = ? WHERE id = ?').run(hash, 'admin', existing.id);
    } else {
      db.prepare(
        'INSERT INTO admins (username, password_hash, role, created_at) VALUES (?, ?, ?, ?)'
      ).run(ADMIN_USERNAME, hash, 'admin', new Date().toISOString());
    }
    return;
  }

  if (!existing) {
    const generated = crypto.randomBytes(12).toString('base64url');
    const hash = await bcrypt.hash(generated, 10);
    db.prepare(
      'INSERT INTO admins (username, password_hash, role, created_at) VALUES (?, ?, ?, ?)'
    ).run(ADMIN_USERNAME, hash, 'admin', new Date().toISOString());
    console.warn('=======================================================================');
    console.warn(`[auth] ADMIN_PASSWORD was not set. Generated organizer password for "${ADMIN_USERNAME}":`);
    console.warn(`       ${generated}`);
    console.warn('       Set ADMIN_PASSWORD in .env to choose your own password.');
    console.warn('=======================================================================');
  }
}

/**
 * Validate credentials. Accepts the organizer password or (when configured)
 * the shared JUDGE_CODE.
 * @returns {Promise<{role: 'admin'|'judge', username: string}|null>}
 */
async function verifyLogin(password, requestedUsername) {
  const secret = String(password || '');
  if (!secret) return null;

  const username = String(requestedUsername == null ? ADMIN_USERNAME : requestedUsername).trim();
  if (username) {
    const admin = db.prepare('SELECT id, username, password_hash FROM admins WHERE lower(username) = lower(?)').get(username);
    if (admin && await bcrypt.compare(secret, admin.password_hash)) {
      return { role: 'admin', username: admin.username };
    }
  }

  const judgeCode = String(process.env.JUDGE_CODE || '').trim();
  if (judgeCode && safeEqual(secret, judgeCode)) {
    return { role: 'judge', username: 'judge' };
  }

  return null;
}

function signToken(user) {
  return jwt.sign(
    { role: user.role, username: user.username },
    jwtSecret,
    { expiresIn: TOKEN_TTL_SECONDS, subject: user.username }
  );
}

function verifyToken(token) {
  try {
    const payload = jwt.verify(token, jwtSecret);
    if (!payload || typeof payload !== 'object' || !payload.role || !payload.username) return null;
    if (payload.role !== 'admin' && payload.role !== 'judge') return null;
    return { role: payload.role, username: payload.username };
  } catch {
    return null;
  }
}

function setAuthCookie(res, token) {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    maxAge: TOKEN_TTL_SECONDS * 1000,
    path: '/'
  });
}

function clearAuthCookie(res) {
  res.clearCookie(COOKIE_NAME, { path: '/' });
}

function readToken(req) {
  if (req.cookies && req.cookies[COOKIE_NAME]) return req.cookies[COOKIE_NAME];
  const header = req.headers && req.headers.authorization;
  if (typeof header === 'string' && header.toLowerCase().startsWith('bearer ')) {
    return header.slice(7).trim();
  }
  return null;
}

function getUserFromRequest(req) {
  const token = readToken(req);
  if (!token) return null;
  return verifyToken(token);
}

/** Populate req.user when a valid session exists; never rejects. */
function optionalAuth(req, _res, next) {
  req.user = getUserFromRequest(req) || null;
  next();
}

/** Require any authenticated role. */
function authenticate(req, res, next) {
  const user = getUserFromRequest(req);
  if (!user) return res.status(401).json({ error: 'Authentication required. Please sign in.' });
  req.user = user;
  return next();
}

/** Require one of the allowed roles. */
function requireRole(...roles) {
  return (req, res, next) => {
    const user = getUserFromRequest(req);
    if (!user) return res.status(401).json({ error: 'Authentication required. Please sign in.' });
    if (!roles.includes(user.role)) {
      return res.status(403).json({ error: 'You do not have permission to perform this action.' });
    }
    req.user = user;
    return next();
  };
}

const requireAdmin = requireRole('admin');
const requireJudge = requireRole('admin', 'judge');

module.exports = {
  COOKIE_NAME,
  ADMIN_USERNAME,
  initializeAuth,
  verifyLogin,
  signToken,
  verifyToken,
  setAuthCookie,
  clearAuthCookie,
  getUserFromRequest,
  optionalAuth,
  authenticate,
  requireRole,
  requireAdmin,
  requireJudge
};
