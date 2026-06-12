const { body, param } = require('express-validator');

const createConsultationValidation = [
  body('clientId').isMongoId().withMessage('A valid client id is required'),
  body('date').isISO8601().withMessage('A valid consultation date is required'),
  body('type').isIn(['natal', 'transit', 'synastry', 'solar return']).withMessage('Type must be natal, transit, synastry, or solar return'),
  body('summary').optional({ nullable: true, checkFalsy: true }).trim(),
  body('followUpDate').optional({ nullable: true, checkFalsy: true }).isISO8601().withMessage('Follow-up date must be valid')
];

const updateConsultationValidation = [
  body('clientId').optional({ nullable: true, checkFalsy: true }).isMongoId().withMessage('A valid client id is required'),
  body('date').optional({ nullable: true, checkFalsy: true }).isISO8601().withMessage('A valid consultation date is required'),
  body('type').optional({ nullable: true, checkFalsy: true }).isIn(['natal', 'transit', 'synastry', 'solar return']).withMessage('Type must be natal, transit, synastry, or solar return'),
  body('summary').optional({ nullable: true, checkFalsy: true }).trim(),
  body('followUpDate').optional({ nullable: true, checkFalsy: true }).isISO8601().withMessage('Follow-up date must be valid')
];

const consultationIdValidation = [
  param('id').isMongoId().withMessage('Invalid consultation id')
];

const clientConsultationValidation = [
  param('clientId').isMongoId().withMessage('Invalid client id')
];

module.exports = {
  createConsultationValidation,
  updateConsultationValidation,
  consultationIdValidation,
  clientConsultationValidation
};