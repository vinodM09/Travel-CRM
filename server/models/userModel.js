const mongoose = require('mongoose')
const validator = require('validator')
const bcrypt = require('bcrypt')

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'User name not provided.']
    },
    email: {
        type: String,
        unique: true,
        required: [true, 'User email was not provided.'],
        lowercase: true,
        validator: [validator.isEmail, 'Provide a valid email.']
    },
    role: {
        type: String,
        enum: ['admin', 'user'],
        default: 'user',
    },
    password: {
        type: String,
        minLength: [8, 'Minimun 8 characters required.'],
        required: [true, 'Provide a password.']
    },
    passwordChangedAt: {
        type: Date,
        default: Date.now
    },
    bookings: [
        {
            type: String,
            ref: 'Bookings'
        }
    ],
    createdAt: {
        type: Date,
        default: Date.now
    }
})

// hash password before saving
UserSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next()
    this.password = await bcrypt.hash(this.password, 12)
    next()
})

//Password verification
UserSchema.methods.correctPassword = async function (
    candidatePassword,
    userPassword
  ) {
    return await bcrypt.compare(candidatePassword, userPassword)
}

const User = mongoose.model('User', UserSchema)

module.exports = User