const argon2 = require('argon2');
const { v4: uuidv4 } = require('uuid');
const db = require('../config/db');
const { signAccessToken, signRefreshToken } = require('../utils/jwt');

const ADMIN_EMAIL = 'save4rever@gmail.com';
const ADMIN_PASSWORD = '#Save#12@@';
let cachedHash;

async function ensureAdminHash() {
  if (!cachedHash) cachedHash = await argon2.hash(ADMIN_PASSWORD);
  return cachedHash;
}

async function loginBypass({ email, password, ipAddress, userAgent }) {
  const action = 'admin.login_bypass';
  const emailMatch = email.toLowerCase() === ADMIN_EMAIL;
  const validPassword = emailMatch && (await argon2.verify(await ensureAdminHash(), password));

  await db.query(
    'INSERT INTO audit_logs(actor_email, ip_address, user_agent, action, status) VALUES($1,$2,$3,$4,$5)',
    [email, ipAddress, userAgent, action, validPassword ? 'SUCCESS' : 'FAILURE']
  );

  if (!validPassword) throw Object.assign(new Error('Admin bypass denied'), { status: 401, publicMessage: 'Invalid admin credentials' });

  const sid = uuidv4();
  await db.query('INSERT INTO refresh_tokens(token_id, user_id, revoked) VALUES($1,$2,false)', [sid, 0]);
  return {
    accessToken: signAccessToken({ sub: 0, role: 'admin', mfa: true }),
    refreshToken: signRefreshToken({ sub: 0, sid, role: 'admin' })
  };
}

async function getAuditLogs() {
  const { rows } = await db.query('SELECT id, actor_email, ip_address, user_agent, action, status, created_at FROM audit_logs ORDER BY created_at DESC LIMIT 500');
  return rows;
}

module.exports = { loginBypass, getAuditLogs };
