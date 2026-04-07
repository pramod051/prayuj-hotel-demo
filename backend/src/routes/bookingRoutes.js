const router = require('express').Router();
const { createBooking, getUserBookings, getAllBookings, cancelBooking } = require('../controllers/bookingController');
const { protect } = require('../middlewares/authMiddleware');
const { adminOnly } = require('../middlewares/roleMiddleware');
const { bookingRules } = require('../validators/bookingValidator');
const { validate } = require('../middlewares/validationMiddleware');

router.post('/', protect, bookingRules, validate, createBooking);
router.get('/my', protect, getUserBookings);
router.get('/all', protect, adminOnly, getAllBookings);
router.put('/:id/cancel', protect, cancelBooking);

module.exports = router;
