const User = require('../models/userModel');
const Booking = require('../models/bookingModel');
const Room = require('../models/roomModel');
const Payment = require('../models/paymentModel');

const getDashboardStats = async (req, res, next) => {
  try {
    const [totalUsers, totalBookings, totalRooms, payments] = await Promise.all([
      User.countDocuments({ role: 'user' }),
      Booking.countDocuments(),
      Room.countDocuments(),
      Payment.find({ status: 'paid' }),
    ]);
    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
    const bookingsByStatus = await Booking.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);
    res.json({ totalUsers, totalBookings, totalRooms, totalRevenue, bookingsByStatus });
  } catch (err) { next(err); }
};

const manageBookings = async (req, res, next) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};
    const bookings = await Booking.find(filter)
      .populate('user', 'name email')
      .populate('room', 'name type')
      .sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) { next(err); }
};

const manageUsers = async (req, res, next) => {
  try {
    const users = await User.find({ role: 'user' }).select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) { next(err); }
};

const updateBookingStatus = async (req, res, next) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json(booking);
  } catch (err) { next(err); }
};

module.exports = { getDashboardStats, manageBookings, manageUsers, updateBookingStatus };
