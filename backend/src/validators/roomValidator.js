const { body } = require('express-validator');

const roomRules = [
  body('name').notEmpty().withMessage('Room name is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('type').isIn(['single', 'double', 'suite', 'deluxe']).withMessage('Invalid room type'),
  body('price').isFloat({ min: 0 }).withMessage('Valid price is required'),
  body('capacity').isInt({ min: 1 }).withMessage('Valid capacity is required'),
];

module.exports = { roomRules };
