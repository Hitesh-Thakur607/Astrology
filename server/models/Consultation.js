const mongoose = require('mongoose');

const consultationSchema = new mongoose.Schema(
  {
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Client',
      required: [true, 'Client is required']
    },
    date: {
      type: Date,
      required: [true, 'Consultation date is required']
    },
    type: {
      type: String,
      required: [true, 'Consultation type is required'],
      enum: ['natal', 'transit', 'synastry', 'solar return']
    },
    summary: {
      type: String,
      default: ''
    },
    followUpDate: {
      type: Date,
      default: null
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { versionKey: false }
);

module.exports = mongoose.model('Consultation', consultationSchema);