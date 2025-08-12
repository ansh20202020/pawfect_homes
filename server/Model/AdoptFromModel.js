// models/AdoptionRequest.js
const mongoose = require('mongoose');

const AdoptionRequestSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  petId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Pet',
    required: true
  }
}, {
  timestamps: true
});

const AdoptionRequest = mongoose.model('AdoptionRequest', AdoptionRequestSchema);

module.exports = AdoptionRequest;