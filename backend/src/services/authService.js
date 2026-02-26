const argon2 = require('argon2');
const speakeasy = require('speakeasy');
const { v4: uuidv4 } = require('uuid');
const db = require('../config/db');
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require('../utils/jwt');

function otpCode() {
  return `${Math.floor(100000 + Math.random() * 900000)}`;
}

async function registerUser({ email, password }) {
  const hash = await argon2.hash(password);
  const { rows } = await db.query(
    'INSERT INTO users (email, password_hash, role) VALUES ($1,$2,$3) RETURNING id, email, role',
    [email.toLowerCase(), hash, 'user']
  );
  return rows[0];
}

async function loginUser({ email, password }) {
  const { rows } = await db.query('SELECT * FROM users WHERE email=$1', [email.toLowerCase()]);
  const user = rows[0];
  if (!user || !(await argon2.verify(user.password_hash, password))) {
    throw Object.assign(new Error('Invalid credentials'), { status: 401, publicMessage: 'Invalid credentials' });
  }
  const code = otpCode();
  await db.query('INSERT INTO otp_codes(user_id, code, expires_at) VALUES($1,$2, NOW() + INTERVAL \"10 minutes\")', [user.id, code]);
  return { userId: user.id, otp: code };
}

async function verifyEmailOtp({ userId, code }) {
  const { rows } = await db.query(
    `SELECT o.*, u.role, u.totp_enabled FROM otp_codes o
     JOIN users u ON u.id=o.user_id
     WHERE user_id=$1 AND code=$2 AND expires_at > NOW()
     ORDER BY created_at DESC LIMIT 1`,
    [userId, code]
  );
  const match = rows[0];
  if (!match) throw Object.assign(new Error('OTP invalid'), { status: 401, publicMessage: 'Invalid OTP code' });
  const sessionId = uuidv4();
  const accessToken = signAccessToken({ sub: userId, role: match.role, mfa: !match.totp_enabled });
  const refreshToken = signRefreshToken({ sub: userId, sid: sessionId, role: match.role });
  await db.query('INSERT INTO refresh_tokens(token_id, user_id, revoked) VALUES($1,$2,false)', [sessionId, userId]);
  return { accessToken, refreshToken, requiresTotp: !!match.totp_enabled };
}

async function setupTotp(userId) {
  const secret = speakeasy.generateSecret({ name: `AHO-BIBERA:${userId}` });
  await db.query('UPDATE users SET totp_secret=$1 WHERE id=$2', [secret.base32, userId]);
  return { secret: secret.base32, otpauthUrl: secret.otpauth_url };
}

async function verifyTotp(userId, token) {
  const { rows } = await db.query('SELECT totp_secret, role FROM users WHERE id=$1', [userId]);
  const user = rows[0];
  if (!user?.totp_secret) throw Object.assign(new Error('No TOTP configured'), { status: 400, publicMessage: 'TOTP not configured' });
  const valid = speakeasy.totp.verify({ secret: user.totp_secret, encoding: 'base32', token });
  if (!valid) throw Object.assign(new Error('Invalid TOTP'), { status: 401, publicMessage: 'Invalid TOTP token' });
  await db.query('UPDATE users SET totp_enabled=true WHERE id=$1', [userId]);
  const sid = uuidv4();
  const accessToken = signAccessToken({ sub: userId, role: user.role, mfa: true });
  const refreshToken = signRefreshToken({ sub: userId, sid, role: user.role });
  await db.query('INSERT INTO refresh_tokens(token_id, user_id, revoked) VALUES($1,$2,false)', [sid, userId]);
  return { accessToken, refreshToken };
}

async function refreshAuthToken(token) {
  const payload = verifyRefreshToken(token);
  const { rows } = await db.query('SELECT revoked FROM refresh_tokens WHERE token_id=$1', [payload.sid]);
  if (!rows[0] || rows[0].revoked) throw Object.assign(new Error('Refresh rejected'), { status: 401, publicMessage: 'Refresh token invalid' });
  await db.query('UPDATE refresh_tokens SET revoked=true WHERE token_id=$1', [payload.sid]);
  const newSid = uuidv4();
  await db.query('INSERT INTO refresh_tokens(token_id, user_id, revoked) VALUES($1,$2,false)', [newSid, payload.sub]);
  return {
    accessToken: signAccessToken({ sub: payload.sub, role: payload.role, mfa: true }),
    refreshToken: signRefreshToken({ sub: payload.sub, sid: newSid, role: payload.role })
  };
}

async function logout(refreshToken) {
  const payload = verifyRefreshToken(refreshToken);
  await db.query('UPDATE refresh_tokens SET revoked=true WHERE token_id=$1', [payload.sid]);
}

module.exports = { registerUser, loginUser, verifyEmailOtp, setupTotp, verifyTotp, refreshAuthToken, logout };
