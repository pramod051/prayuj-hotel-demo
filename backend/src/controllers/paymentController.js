const paymentService = require('../services/paymentService');
const notificationService = require('../services/notificationService');
const invoiceService = require('../services/invoiceService');
const Booking = require('../models/bookingModel');
const Room = require('../models/roomModel');

const createOrder = async (req, res, next) => {
  try {
    const result = await paymentService.createOrder(req.body.bookingId, req.user._id);
    res.json(result);
  } catch (err) { next(err); }
};

const verifyPayment = async (req, res, next) => {
  try {
    const payment = await paymentService.verifyPayment(req.body);

    const booking = await Booking.findById(req.body.bookingId).populate('user').populate('room');
    if (booking) {
      await notificationService.sendBookingConfirmation(booking.user, booking, booking.room).catch(() => {});
      await invoiceService.sendInvoice(booking.user, booking, booking.room).catch(() => {});
    }

    res.json({ message: 'Payment verified', payment });
  } catch (err) { next(err); }
};

const getPaymentHistory = async (req, res, next) => {
  try {
    res.json(await paymentService.getPaymentHistory(req.user._id));
  } catch (err) { next(err); }
};

module.exports = { createOrder, verifyPayment, getPaymentHistory };
