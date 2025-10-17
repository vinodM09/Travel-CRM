const mongoose = require('mongoose')

const PackageSchema = new mongoose.Schema({
    thumbnail: {
        type: String,
    },
    title: {
        type: String,
        required: [true, 'Provide a title.']
    },
    description: {
        type: String,
        required: [true, 'Provide description.']
    },
    price: {
        type: String,
        required: [true, 'Provide price.'],
    },
    duration: {
        type: String,
        required: [true, 'Provide duration.']
    },
    location: {
        type: String,
        required: [true, 'Provide location.']
    },
    status: {
        type: String,
        enum: ['upcoming', 'completed'],
        default: 'upcoming'
    },
    travelDate: {
        type: Date,
        required: [true, 'Provide date.']
    },
    createdBy: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
  })

  const Package = mongoose.model('Package', PackageSchema)
  
  module.exports = Package