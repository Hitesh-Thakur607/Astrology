const mongoose = require('mongoose');
const getZodiacSign = require('../utils/zodiac');

const clientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true
    },
    phone: {
      type: String,
      trim: true,
      default: ''
    },
    dob: {
      type: Date,
      default: null
    },
    zodiacSign: {
      type: String,
      default: ''
    },
    notes: {
      type: String,
      default: ''
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { versionKey: false }
);

clientSchema.pre('save', function setZodiacSign(next) {
  this.zodiacSign = getZodiacSign(this.dob);
  next();
});

module.exports = mongoose.model('Client', clientSchema);