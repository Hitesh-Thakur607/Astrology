const Client = require('../models/Client');
const Consultation = require('../models/Consultation');
const catchAsync = require('../utils/catchAsync');
const getZodiacSign = require('../utils/zodiac');
const { AppError } = require('../middleware/errorHandler');

const getClients = catchAsync(async (req, res, next) => {
  const clients = await Client.find().sort({ createdAt: -1 });

  res.json({
    success: true,
    data: clients
  });
});

const createClient = catchAsync(async (req, res, next) => {
  const { name, email, phone, dob, notes } = req.body;
  const client = await Client.create({
    name,
    email,
    phone,
    dob,
    notes
  });

  res.status(201).json({
    success: true,
    data: client
  });
});

const getClientById = catchAsync(async (req, res, next) => {
  const client = await Client.findById(req.params.id);

  if (!client) {
    throw new AppError('Client not found', 404);
  }

  res.json({
    success: true,
    data: client
  });
});

const updateClient = catchAsync(async (req, res, next) => {
  const client = await Client.findById(req.params.id);

  if (!client) {
    throw new AppError('Client not found', 404);
  }

  const { name, email, phone, dob, notes } = req.body;

  if (typeof name !== 'undefined') client.name = name;
  if (typeof email !== 'undefined') client.email = email;
  if (typeof phone !== 'undefined') client.phone = phone;
  if (typeof dob !== 'undefined') client.dob = dob;
  if (typeof notes !== 'undefined') client.notes = notes;

  client.zodiacSign = getZodiacSign(client.dob);

  await client.save();

  res.json({
    success: true,
    data: client
  });
});

const deleteClient = catchAsync(async (req, res, next) => {
  const client = await Client.findById(req.params.id);

  if (!client) {
    throw new AppError('Client not found', 404);
  }

  await Consultation.deleteMany({ clientId: client._id });
  await Client.deleteOne({ _id: client._id });

  res.json({
    success: true,
    message: 'Client deleted successfully'
  });
});

module.exports = {
  getClients,
  createClient,
  getClientById,
  updateClient,
  deleteClient
};