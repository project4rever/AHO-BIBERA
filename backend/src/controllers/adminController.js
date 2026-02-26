const { body } = require('express-validator');
const adminService = require('../services/adminService');

const validators = { loginBypass: [body('email').isEmail(), body('password').isString()] };

module.exports = {
  validators,
  async loginBypass(req, res, next) {
    try {
      const payload = { ...req.body, ipAddress: req.ip, userAgent: req.headers['user-agent'] || 'unknown' };
      res.json(await adminService.loginBypass(payload));
    } catch (e) { next(e); }
  },
  async auditLogs(req, res, next) { try { res.json(await adminService.getAuditLogs()); } catch (e) { next(e); } }
};
