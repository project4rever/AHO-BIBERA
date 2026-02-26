const { body } = require('express-validator');
const authService = require('../services/authService');

const validators = {
  register: [body('email').isEmail().normalizeEmail(), body('password').isLength({ min: 8 })],
  login: [body('email').isEmail().normalizeEmail(), body('password').isString()],
  verifyOtp: [body('userId').isInt(), body('code').isString().isLength({ min: 6, max: 6 })],
  setupTotp: [body('userId').isInt()],
  verifyTotp: [body('userId').isInt(), body('token').isString().isLength({ min: 6, max: 6 })],
  refresh: [body('refreshToken').isString()],
  logout: [body('refreshToken').isString()]
};

module.exports = {
  validators,
  async register(req, res, next) { try { res.status(201).json(await authService.registerUser(req.body)); } catch (e) { next(e); } },
  async login(req, res, next) { try { res.json(await authService.loginUser(req.body)); } catch (e) { next(e); } },
  async verifyOtp(req, res, next) { try { res.json(await authService.verifyEmailOtp(req.body)); } catch (e) { next(e); } },
  async setupTotp(req, res, next) { try { res.json(await authService.setupTotp(req.body.userId)); } catch (e) { next(e); } },
  async verifyTotp(req, res, next) { try { res.json(await authService.verifyTotp(req.body.userId, req.body.token)); } catch (e) { next(e); } },
  async refresh(req, res, next) { try { res.json(await authService.refreshAuthToken(req.body.refreshToken)); } catch (e) { next(e); } },
  async logout(req, res, next) { try { await authService.logout(req.body.refreshToken); res.json({ ok: true }); } catch (e) { next(e); } }
};
