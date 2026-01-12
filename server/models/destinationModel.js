const mongoose = require('mongoose')

const DestinationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Provide a destination name.'],
        unique: true
    },
    description: {
        type: String,
        required: [true, 'Provide description.']
    },
    images: [{
        type: String
    }],
    thumbnail: {
        type: String
    },
    price: {
        type: Number,
        required: [true, 'Provide price.']
    },
    duration: {
        type: String,
        required: [true, 'Provide duration.']
    },
    location: {
        type: String,
        required: [true, 'Provide location.']
    },
    highlights: [{
        type: String
    }],
    included: [{
        type: String
    }],
    notIncluded: [{
        type: String
    }],
    itinerary: [{
        day: Number,
        title: String,
        description: String,
        activities: [String]
    }],
    bestTimeToVisit: {
        type: String
    },
    difficultyLevel: {
        type: String,
        enum: ['easy', 'moderate', 'difficult'],
        default: 'moderate'
    },
    maxGroupSize: {
        type: Number,
        default: 10
    },
    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'active'
    },
    rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },
    totalBookings: {
        type: Number,
        default: 0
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

const Destination = mongoose.model('Destination', DestinationSchema)

module.exports = Destination
