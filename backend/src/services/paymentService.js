const crypto = require('crypto');
const razorpay = require('../config/razorpay');
const Payment = require('../models/paymentModel');
const Booking = require('../models/bookingModel');

const createOrder = async (bookingId, userId) => {
  const booking = await Booking.findById(bookingId);
  if (!booking) throw Object.assign(new Error('Booking not found'), { statusCode: 404 });

  const order = await razorpay.orders.create({
    amount: booking.totalPrice * 100,
    currency: 'INR',
    receipt: `receipt_${bookingId}`,
  });

  const payment = await Payment.create({
    booking: bookingId,
    user: userId,
    razorpayOrderId: order.id,
    amount: booking.totalPrice,
  });

  return { order, payment };
};

const verifyPayment = async ({ razorpayOrderId, razorpayPaymentId, razorpaySignature, bookingId }) => {
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex');

  if (expectedSignature !== razorpaySignature) {
    throw Object.assign(new Error('Invalid payment signature'), { statusCode: 400 });
  }

  const payment = await Payment.findOneAndUpdate(
    { razorpayOrderId },
    { razorpayPaymentId, razorpaySignature, status: 'paid' },
    { new: true }
  );

  await Booking.findByIdAndUpdate(bookingId, {
    status: 'confirmed',
    paymentStatus: 'paid',
    paymentId: razorpayPaymentId,
  });

  return payment;
};

const getPaymentHistory = (userId) =>
  Payment.find({ user: userId }).populate('booking').sort({ createdAt: -1 });

module.exports = { createOrder, verifyPayment, getPaymentHistory };
