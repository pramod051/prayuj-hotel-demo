const bookingService = require('../services/bookingService');
const notificationService = require('../services/notificationService');
const invoiceService = require('../services/invoiceService');
const Room = require('../models/roomModel');

const createBooking = async (req, res, next) => {
  try {
    const { room: roomId, checkIn, checkOut, guests } = req.body;
    const booking = await bookingService.createBooking({
      userId: req.user._id, roomId, checkIn, checkOut, guests,
    });
    res.status(201).json(booking);
  } catch (err) { next(err); }
};

const getUserBookings = async (req, res, next) => {
  try {
    res.json(await bookingService.getUserBookings(req.user._id));
  } catch (err) { next(err); }
};

const getAllBookings = async (req, res, next) => {
  try {
    res.json(await bookingService.getAllBookings());
  } catch (err) { next(err); }
};

const cancelBooking = async (req, res, next) => {
  try {
    const isAdmin = req.user.role === 'admin';
    const booking = await bookingService.cancelBooking(req.params.id, req.user._id.toString(), isAdmin);
    res.json(booking);
  } catch (err) { next(err); }
};

module.exports = { createBooking, getUserBookings, getAllBookings, cancelBooking };
