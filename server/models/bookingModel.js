const mongoose = require('mongoose')

const BookingSchema = new mongoose.Schema({
    userId: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    packageId: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Package' 
    },
    bookingDate: { 
        type: Date, 
        default: Date.now
    },
    status: { 
        type: String,
        enum: ['pending', 'confirmed', 'cancelled'],
        default: 'pending'
    },
    bookedPrice: {
        type: String,
    }
})

const Booking = mongoose.model('Booking', BookingSchema)

module.exports = Booking