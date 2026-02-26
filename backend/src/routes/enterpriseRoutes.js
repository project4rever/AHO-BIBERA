const router = require('express').Router();
const auth = require('../middleware/authMiddleware');
const controller = require('../controllers/enterpriseController');

router.get('/dashboard', auth('admin'), controller.dashboard);
router.post('/add-user', auth('admin'), controller.addUser);
router.post('/remove-user', auth('admin'), controller.removeUser);
router.get('/reports', auth('admin'), controller.reports);

module.exports = router;
