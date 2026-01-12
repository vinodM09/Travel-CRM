const mongoose = require('mongoose')

const AgentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Provide agent name.']
    },
    email: {
        type: String,
        required: [true, 'Provide agent email.'],
        unique: true,
        lowercase: true
    },
    phone: {
        type: String,
        required: [true, 'Provide phone number.']
    },
    specialization: [{
        type: String
    }],
    languages: [{
        type: String
    }],
    experience: {
        type: Number, // years
        default: 0
    },
    activeBookings: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Booking'
    }],
    assignedCustomers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    status: {
        type: String,
        enum: ['active', 'inactive', 'on-leave'],
        default: 'active'
    },
    performance: {
        totalBookings: {
            type: Number,
            default: 0
        },
        completedBookings: {
            type: Number,
            default: 0
        },
        customerRating: {
            type: Number,
            default: 0,
            min: 0,
            max: 5
        },
        responseTime: {
            type: Number, // in hours
            default: 0
        }
    },
    avatar: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})

const Agent = mongoose.model('Agent', AgentSchema)

module.exports = Agent
