const { body, param } = require('express-validator');

const dateValidator = body('dob').optional({ nullable: true, checkFalsy: true }).isISO8601().withMessage('Date of birth must be a valid date');

const createClientValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').trim().isEmail().withMessage('A valid email is required').normalizeEmail(),
  body('phone').optional({ nullable: true, checkFalsy: true }).trim(),
  dateValidator,
  body('notes').optional({ nullable: true, checkFalsy: true }).trim()
];

const updateClientValidation = [
  body('name').optional({ nullable: true, checkFalsy: true }).trim().notEmpty().withMessage('Name cannot be empty'),
  body('email').optional({ nullable: true, checkFalsy: true }).trim().isEmail().withMessage('A valid email is required').normalizeEmail(),
  body('phone').optional({ nullable: true, checkFalsy: true }).trim(),
  dateValidator,
  body('notes').optional({ nullable: true, checkFalsy: true }).trim()
];

const clientIdValidation = [
  param('id').isMongoId().withMessage('Invalid client id')
];

module.exports = {
  createClientValidation,
  updateClientValidation,
  clientIdValidation
};