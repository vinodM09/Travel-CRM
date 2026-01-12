const mongoose = require('mongoose')

const BookingSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    packageId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Package'
    },
    destinationId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Destination'
    },
    assignedAgent: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Agent'
    },
    bookingDate: {
        type: Date,
        default: Date.now
    },
    travelDate: {
        type: Date
    },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'cancelled', 'completed'],
        default: 'pending'
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'partial', 'completed'],
        default: 'pending'
    },
    bookedPrice: {
        type: Number,
    },
    numberOfTravelers: {
        type: Number,
        default: 1,
        min: 1
    },
    specialRequests: {
        type: String
    },
    createdFrom: {
        type: String,
        enum: ['web', 'crm'],
        default: 'web'
    }
})

const Booking = mongoose.model('Booking', BookingSchema)

module.exports = Booking