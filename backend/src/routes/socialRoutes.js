const router = require('express').Router();
const controller = require('../controllers/socialController');
const auth = require('../middleware/authMiddleware');
const validate = require('../middleware/validationMiddleware');

router.get('/users/:id/profile', auth(), controller.getProfile);
router.post('/users/:id/profile', auth(), controller.validators.profile, validate, controller.updateProfile);
router.get('/feed', auth(), controller.feed);
router.post('/feed', auth(), controller.validators.post, validate, controller.post);
router.post('/feed/:id/like', auth(), controller.like);
router.post('/feed/:id/comment', auth(), controller.validators.comment, validate, controller.comment);
router.post('/follow', auth(), controller.validators.follow, validate, controller.follow);
router.post('/unfollow', auth(), controller.validators.follow, validate, controller.unfollow);

module.exports = router;
