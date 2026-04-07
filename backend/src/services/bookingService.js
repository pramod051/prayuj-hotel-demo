const Booking = require('../models/bookingModel');
const { getRoomById, checkAvailability } = require('./roomService');
const calculatePrice = require('../utils/calculatePrice');

const createBooking = async ({ userId, roomId, checkIn, checkOut, guests }) => {
  const room = await getRoomById(roomId);
  if (!room.isAvailable) throw Object.assign(new Error('Room is not available'), { statusCode: 400 });

  const available = await checkAvailability(roomId, checkIn, checkOut);
  if (!available) throw Object.assign(new Error('Room is already booked for selected dates'), { statusCode: 409 });

  const totalPrice = calculatePrice(checkIn, checkOut, room.price);
  return Booking.create({ user: userId, room: roomId, checkIn, checkOut, guests, totalPrice });
};

const getUserBookings = (userId) =>
  Booking.find({ user: userId }).populate('room', 'name type images price').sort({ createdAt: -1 });

const getAllBookings = () =>
  Booking.find().populate('user', 'name email').populate('room', 'name type').sort({ createdAt: -1 });

const cancelBooking = async (bookingId, userId, isAdmin = false) => {
  const booking = await Booking.findById(bookingId);
  if (!booking) throw Object.assign(new Error('Booking not found'), { statusCode: 404 });
  if (!isAdmin && booking.user.toString() !== userId) {
    throw Object.assign(new Error('Not authorized'), { statusCode: 403 });
  }
  if (booking.status === 'cancelled') throw Object.assign(new Error('Already cancelled'), { statusCode: 400 });

  booking.status = 'cancelled';
  return booking.save();
};

module.exports = { createBooking, getUserBookings, getAllBookings, cancelBooking };
