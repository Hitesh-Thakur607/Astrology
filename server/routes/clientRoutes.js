const express = require('express');

const {
  getClients,
  createClient,
  getClientById,
  updateClient,
  deleteClient
} = require('../controllers/clientController');
const validateRequest = require('../middleware/validateRequest');
const {
  createClientValidation,
  updateClientValidation,
  clientIdValidation
} = require('../validators/clientValidators');

const router = express.Router();

router.get('/', getClients);
router.post('/', createClientValidation, validateRequest, createClient);
router.get('/:id', clientIdValidation, validateRequest, getClientById);
router.put('/:id', clientIdValidation, updateClientValidation, validateRequest, updateClient);
router.delete('/:id', clientIdValidation, validateRequest, deleteClient);

module.exports = router;