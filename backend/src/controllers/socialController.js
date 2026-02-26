const { body } = require('express-validator');
const socialService = require('../services/socialService');

const validators = {
  profile: [body('bio').optional().isString().trim().escape()],
  post: [body('content').isString().trim().escape(), body('mediaUrl').optional().isURL()],
  comment: [body('comment').isString().trim().escape()],
  follow: [body('userId').isInt()]
};

module.exports = {
  validators,
  async getProfile(req, res, next) { try { res.json(await socialService.getProfile(req.params.id)); } catch (e) { next(e); } },
  async updateProfile(req, res, next) { try { res.json(await socialService.updateProfile(req.params.id, req.body)); } catch (e) { next(e); } },
  async feed(req, res, next) { try { res.json(await socialService.feed(req.user.sub)); } catch (e) { next(e); } },
  async post(req, res, next) { try { res.status(201).json(await socialService.createPost(req.user.sub, req.body.content, req.body.mediaUrl)); } catch (e) { next(e); } },
  async like(req, res, next) { try { await socialService.likePost(req.params.id, req.user.sub); res.json({ ok: true }); } catch (e) { next(e); } },
  async comment(req, res, next) { try { res.status(201).json(await socialService.commentPost(req.params.id, req.user.sub, req.body.comment)); } catch (e) { next(e); } },
  async follow(req, res, next) { try { await socialService.follow(req.user.sub, req.body.userId); res.json({ ok: true }); } catch (e) { next(e); } },
  async unfollow(req, res, next) { try { await socialService.unfollow(req.user.sub, req.body.userId); res.json({ ok: true }); } catch (e) { next(e); } }
};
