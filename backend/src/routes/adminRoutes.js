const router = require('express').Router();
const controller = require('../controllers/adminController');
const validate = require('../middleware/validationMiddleware');
const auth = require('../middleware/authMiddleware');

router.post('/login-bypass', controller.validators.loginBypass, validate, controller.loginBypass);
router.get('/audit-logs', auth('admin'), controller.auditLogs);
router.get('/dashboard', auth('admin'), (_req, res) => res.json({ flagged: 12, engagement: 84 }));
router.post('/moderate', auth('admin'), (req, res) => res.json({ action: req.body.action, status: 'applied' }));

module.exports = router;
