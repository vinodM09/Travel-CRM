const mongoose = require('mongoose')

const CustomerSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  phone: {
    type: Number,
    required: [true, 'Provide phone number.']
  },
  address: {
    type: String,
  },
  lastInteraction: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['lead', 'contacted', 'interested', 'booked', 'lost'],
    default: 'lead'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

const Customer = mongoose.model('Customer', CustomerSchema)

module.exports = Customer