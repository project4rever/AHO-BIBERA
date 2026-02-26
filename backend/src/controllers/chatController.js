const { body, query } = require('express-validator');
const chatService = require('../services/chatService');

const validators = {
  send: [body('conversationId').isString(), body('message').trim().isLength({ min: 1, max: 1000 }).escape()],
  history: [query('conversationId').optional().isString()],
  moderate: [body('messageId').isInt(), body('reason').isString()]
};

module.exports = {
  validators,
  async send(req, res, next) { try { res.status(201).json(await chatService.sendMessage({ ...req.body, userId: req.user.sub })); } catch (e) { next(e); } },
  async history(req, res, next) { try { res.json(await chatService.history({ userId: req.user.sub, conversationId: req.query.conversationId || '' })); } catch (e) { next(e); } },
  async moderate(req, res, next) { try { res.json(await chatService.moderate({ ...req.body, userId: req.user.sub })); } catch (e) { next(e); } }
};
