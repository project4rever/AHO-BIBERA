const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const env = require('../config/env');

const loginLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5,
  message: { message: 'Too many login attempts, please try later.' }
});

function enforceHttps(req, res, next) {
  if (!env.requireHttps) return next();
  if (req.secure || req.headers['x-forwarded-proto'] === 'https') return next();
  return res.status(403).json({ message: 'HTTPS required.' });
}

module.exports = { helmet, loginLimiter, enforceHttps };
