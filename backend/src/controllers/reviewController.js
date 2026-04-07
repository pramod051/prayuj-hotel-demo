const Review = require('../models/reviewModel');
const Booking = require('../models/bookingModel');

const addReview = async (req, res, next) => {
  try {
    const { room, booking, rating, comment } = req.body;

    const validBooking = await Booking.findOne({ _id: booking, user: req.user._id, status: 'completed' });
    if (!validBooking) {
      return res.status(403).json({ message: 'You can only review completed bookings' });
    }

    const existing = await Review.findOne({ booking });
    if (existing) return res.status(400).json({ message: 'Review already submitted for this booking' });

    const review = await Review.create({ user: req.user._id, room, booking, rating, comment });
    res.status(201).json(review);
  } catch (err) { next(err); }
};

const getRoomReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ room: req.params.roomId })
      .populate('user', 'name')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) { next(err); }
};

const deleteReview = async (req, res, next) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: 'Review not found' });
    if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await review.deleteOne();
    res.json({ message: 'Review deleted' });
  } catch (err) { next(err); }
};

module.exports = { addReview, getRoomReviews, deleteReview };
