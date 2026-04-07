const { body } = require('express-validator');

const bookingRules = [
  body('room').notEmpty().withMessage('Room ID is required'),
  body('checkIn').isISO8601().withMessage('Valid check-in date is required'),
  body('checkOut').isISO8601().withMessage('Valid check-out date is required'),
  body('guests').isInt({ min: 1 }).withMessage('At least 1 guest is required'),
];

module.exports = { bookingRules };
