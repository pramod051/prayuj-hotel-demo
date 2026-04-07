const router = require('express').Router();
const { addReview, getRoomReviews, deleteReview } = require('../controllers/reviewController');
const { protect } = require('../middlewares/authMiddleware');

router.post('/', protect, addReview);
router.get('/room/:roomId', getRoomReviews);
router.delete('/:id', protect, deleteReview);

module.exports = router;
