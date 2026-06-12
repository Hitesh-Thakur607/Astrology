const express = require('express');

const {
  getConsultations,
  createConsultation,
  getConsultationById,
  updateConsultation,
  deleteConsultation,
  getConsultationsByClient
} = require('../controllers/consultationController');
const validateRequest = require('../middleware/validateRequest');
const {
  createConsultationValidation,
  updateConsultationValidation,
  consultationIdValidation,
  clientConsultationValidation
} = require('../validators/consultationValidators');

const router = express.Router();

router.get('/', getConsultations);
router.post('/', createConsultationValidation, validateRequest, createConsultation);
router.get('/client/:clientId', clientConsultationValidation, validateRequest, getConsultationsByClient);
router.get('/:id', consultationIdValidation, validateRequest, getConsultationById);
router.put('/:id', consultationIdValidation, updateConsultationValidation, validateRequest, updateConsultation);
router.delete('/:id', consultationIdValidation, validateRequest, deleteConsultation);

module.exports = router;