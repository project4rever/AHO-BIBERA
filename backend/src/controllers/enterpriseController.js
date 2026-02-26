const enterpriseService = require('../services/enterpriseService');

module.exports = {
  async dashboard(req, res, next) { try { res.json(await enterpriseService.dashboard(1)); } catch (e) { next(e); } },
  async addUser(req, res, next) { try { await enterpriseService.addUser(1, req.body.userId, req.body.role); res.json({ ok: true }); } catch (e) { next(e); } },
  async removeUser(req, res, next) { try { await enterpriseService.removeUser(1, req.body.userId); res.json({ ok: true }); } catch (e) { next(e); } },
  async reports(req, res, next) { try { res.json(await enterpriseService.reports(1)); } catch (e) { next(e); } }
};
