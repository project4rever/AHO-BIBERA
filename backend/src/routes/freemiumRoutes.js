const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const service = require('../services/freemiumService');

router.post('/subscribe', auth(), (req, res) => res.json(service.subscribe(req.user.sub, req.body.tier)));
router.get('/subscription', auth(), (req, res) => res.json(service.status(req.user.sub)));
router.post('/cancel', auth(), (req, res) => res.json(service.cancel(req.user.sub)));

module.exports = router;
