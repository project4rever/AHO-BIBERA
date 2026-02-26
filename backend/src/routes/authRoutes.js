const router = require('express').Router();
const controller = require('../controllers/authController');
const validate = require('../middleware/validationMiddleware');
const { loginLimiter } = require('../middleware/securityMiddleware');

router.post('/register', controller.validators.register, validate, controller.register);
router.post('/login', loginLimiter, controller.validators.login, validate, controller.login);
router.post('/verify-otp', controller.validators.verifyOtp, validate, controller.verifyOtp);
router.post('/setup-totp', controller.validators.setupTotp, validate, controller.setupTotp);
router.post('/verify-totp', controller.validators.verifyTotp, validate, controller.verifyTotp);
router.post('/refresh-token', controller.validators.refresh, validate, controller.refresh);
router.post('/logout', controller.validators.logout, validate, controller.logout);

module.exports = router;
