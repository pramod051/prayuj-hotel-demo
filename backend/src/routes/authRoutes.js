const router = require('express').Router();
const { register, verifyOTP, login, logout } = require('../controllers/authController');
const { registerRules, loginRules, otpRules } = require('../validators/authValidator');
const { validate } = require('../middlewares/validationMiddleware');
const { protect } = require('../middlewares/authMiddleware');

router.post('/register', registerRules, validate, register);
router.post('/verify-otp', otpRules, validate, verifyOTP);
router.post('/login', loginRules, validate, login);
router.post('/logout', protect, logout);

module.exports = router;
