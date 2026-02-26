const router = require('express').Router();
const controller = require('../controllers/chatController');
const auth = require('../middleware/authMiddleware');
const validate = require('../middleware/validationMiddleware');
const rateLimit = require('express-rate-limit');

const chatLimiter = rateLimit({ windowMs: 60000, max: 30 });

router.post('/send', auth(), chatLimiter, controller.validators.send, validate, controller.send);
router.get('/history', auth(), chatLimiter, controller.validators.history, validate, controller.history);
router.post('/moderate', auth(), chatLimiter, controller.validators.moderate, validate, controller.moderate);

module.exports = router;
