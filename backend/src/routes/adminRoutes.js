const router = require('express').Router();
const { getDashboardStats, manageBookings, manageUsers, updateBookingStatus } = require('../controllers/adminController');
const { protect } = require('../middlewares/authMiddleware');
const { adminOnly } = require('../middlewares/roleMiddleware');

router.use(protect, adminOnly);

router.get('/dashboard', getDashboardStats);
router.get('/bookings', manageBookings);
router.put('/bookings/:id/status', updateBookingStatus);
router.get('/users', manageUsers);

module.exports = router;
