const Consultation = require('../models/Consultation');
const Client = require('../models/Client');
const catchAsync = require('../utils/catchAsync');
const { AppError } = require('../middleware/errorHandler');

const getConsultations = catchAsync(async (req, res, next) => {
  const consultations = await Consultation.find()
    .populate('clientId', 'name email zodiacSign')
    .sort({ date: -1 });

  res.json({
    success: true,
    data: consultations
  });
});

const createConsultation = catchAsync(async (req, res, next) => {
  const { clientId, date, type, summary, followUpDate } = req.body;
  const client = await Client.findById(clientId);

  if (!client) {
    throw new AppError('Client not found', 404);
  }

  const consultation = await Consultation.create({
    clientId,
    date,
    type,
    summary,
    followUpDate
  });

  const populatedConsultation = await Consultation.findById(consultation._id).populate('clientId', 'name email zodiacSign');

  res.status(201).json({
    success: true,
    data: populatedConsultation
  });
});

const getConsultationById = catchAsync(async (req, res, next) => {
  const consultation = await Consultation.findById(req.params.id).populate('clientId', 'name email zodiacSign');

  if (!consultation) {
    throw new AppError('Consultation not found', 404);
  }

  res.json({
    success: true,
    data: consultation
  });
});

const updateConsultation = catchAsync(async (req, res, next) => {
  const consultation = await Consultation.findById(req.params.id);

  if (!consultation) {
    throw new AppError('Consultation not found', 404);
  }

  const { clientId, date, type, summary, followUpDate } = req.body;

  if (typeof clientId !== 'undefined') {
    const client = await Client.findById(clientId);

    if (!client) {
      throw new AppError('Client not found', 404);
    }

    consultation.clientId = clientId;
  }

  if (typeof date !== 'undefined') consultation.date = date;
  if (typeof type !== 'undefined') consultation.type = type;
  if (typeof summary !== 'undefined') consultation.summary = summary;
  if (typeof followUpDate !== 'undefined') consultation.followUpDate = followUpDate;

  await consultation.save();

  const populatedConsultation = await Consultation.findById(consultation._id).populate('clientId', 'name email zodiacSign');

  res.json({
    success: true,
    data: populatedConsultation
  });
});

const deleteConsultation = catchAsync(async (req, res, next) => {
  const consultation = await Consultation.findById(req.params.id);

  if (!consultation) {
    throw new AppError('Consultation not found', 404);
  }

  await Consultation.deleteOne({ _id: consultation._id });

  res.json({
    success: true,
    message: 'Consultation deleted successfully'
  });
});

const getConsultationsByClient = catchAsync(async (req, res, next) => {
  const consultations = await Consultation.find({ clientId: req.params.clientId })
    .populate('clientId', 'name email zodiacSign')
    .sort({ date: -1 });

  res.json({
    success: true,
    data: consultations
  });
});

module.exports = {
  getConsultations,
  createConsultation,
  getConsultationById,
  updateConsultation,
  deleteConsultation,
  getConsultationsByClient
};