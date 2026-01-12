const Booking = require('../models/bookingModel')
const Destination = require('../models/destinationModel')
const Package = require('../models/packageModel')
const Agent = require('../models/agentModel')

// Create new booking (authenticated users)
exports.createBooking = async (req, res) => {
    try {
        const bookingData = {
            ...req.body,
            userId: req.user._id,
            createdFrom: 'web'
        }

        // Verify destination or package exists
        if (bookingData.destinationId) {
            const destination = await Destination.findById(bookingData.destinationId)
            if (!destination) {
                return res.status(404).json({
                    status: 'error',
                    message: 'Destination not found'
                })
            }
            // Update destination booking count
            destination.totalBookings += 1
            await destination.save()
        }

        if (bookingData.packageId) {
            const pkg = await Package.findById(bookingData.packageId)
            if (!pkg) {
                return res.status(404).json({
                    status: 'error',
                    message: 'Package not found'
                })
            }
        }

        const booking = await Booking.create(bookingData)

        const populatedBooking = await Booking.findById(booking._id)
            .populate('userId', 'name email')
            .populate('destinationId')
            .populate('packageId')
            .populate('assignedAgent')

        res.status(201).json({
            status: 'success',
            data: populatedBooking
        })
    } catch (error) {
        res.status(400).json({
            status: 'error',
            message: error.message
        })
    }
}

// Get user's own bookings
exports.getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.user._id })
            .populate('destinationId')
            .populate('packageId')
            .populate('assignedAgent', 'name email phone')
            .sort('-bookingDate')

        res.status(200).json({
            status: 'success',
            results: bookings.length,
            data: bookings
        })
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        })
    }
}

// Get all bookings (admin only)
exports.getAllBookings = async (req, res) => {
    try {
        const { status, paymentStatus, createdFrom, agentId } = req.query

        let filter = {}
        if (status) filter.status = status
        if (paymentStatus) filter.paymentStatus = paymentStatus
        if (createdFrom) filter.createdFrom = createdFrom
        if (agentId) filter.assignedAgent = agentId

        const bookings = await Booking.find(filter)
            .populate('userId', 'name email phone')
            .populate('destinationId')
            .populate('packageId')
            .populate('assignedAgent', 'name email phone')
            .sort('-bookingDate')

        res.status(200).json({
            status: 'success',
            results: bookings.length,
            data: bookings
        })
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        })
    }
}

// Get single booking by ID
exports.getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)
            .populate('userId', 'name email phone')
            .populate('destinationId')
            .populate('packageId')
            .populate('assignedAgent')

        if (!booking) {
            return res.status(404).json({
                status: 'error',
                message: 'Booking not found'
            })
        }

        // Check if user is authorized (owner or admin)
        if (booking.userId._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({
                status: 'error',
                message: 'You are not authorized to view this booking'
            })
        }

        res.status(200).json({
            status: 'success',
            data: booking
        })
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        })
    }
}

// Update booking status (admin only)
exports.updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body

        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        ).populate('userId', 'name email')
            .populate('destinationId')
            .populate('assignedAgent')

        if (!booking) {
            return res.status(404).json({
                status: 'error',
                message: 'Booking not found'
            })
        }

        // If booking is completed, update agent performance
        if (status === 'completed' && booking.assignedAgent) {
            const agent = await Agent.findById(booking.assignedAgent)
            if (agent) {
                agent.performance.completedBookings += 1
                // Remove from active bookings
                agent.activeBookings = agent.activeBookings.filter(
                    b => b.toString() !== booking._id.toString()
                )
                await agent.save()
            }
        }

        res.status(200).json({
            status: 'success',
            data: booking
        })
    } catch (error) {
        res.status(400).json({
            status: 'error',
            message: error.message
        })
    }
}

// Update payment status (admin only)
exports.updatePaymentStatus = async (req, res) => {
    try {
        const { paymentStatus } = req.body

        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { paymentStatus },
            { new: true, runValidators: true }
        ).populate('userId', 'name email')
            .populate('destinationId')
            .populate('assignedAgent')

        if (!booking) {
            return res.status(404).json({
                status: 'error',
                message: 'Booking not found'
            })
        }

        res.status(200).json({
            status: 'success',
            data: booking
        })
    } catch (error) {
        res.status(400).json({
            status: 'error',
            message: error.message
        })
    }
}

// Cancel booking (user or admin)
exports.cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id)

        if (!booking) {
            return res.status(404).json({
                status: 'error',
                message: 'Booking not found'
            })
        }

        // Check authorization
        if (booking.userId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            return res.status(403).json({
                status: 'error',
                message: 'You are not authorized to cancel this booking'
            })
        }

        booking.status = 'cancelled'
        await booking.save()

        // Remove from agent's active bookings if assigned
        if (booking.assignedAgent) {
            const agent = await Agent.findById(booking.assignedAgent)
            if (agent) {
                agent.activeBookings = agent.activeBookings.filter(
                    b => b.toString() !== booking._id.toString()
                )
                await agent.save()
            }
        }

        const updatedBooking = await Booking.findById(booking._id)
            .populate('userId', 'name email')
            .populate('destinationId')
            .populate('assignedAgent')

        res.status(200).json({
            status: 'success',
            data: updatedBooking
        })
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        })
    }
}

// Get booking statistics (admin only)
exports.getBookingStats = async (req, res) => {
    try {
        const stats = await Booking.aggregate([
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 },
                    totalRevenue: { $sum: '$bookedPrice' },
                    avgTravelers: { $avg: '$numberOfTravelers' }
                }
            }
        ])

        const paymentStats = await Booking.aggregate([
            {
                $group: {
                    _id: '$paymentStatus',
                    count: { $sum: 1 },
                    totalAmount: { $sum: '$bookedPrice' }
                }
            }
        ])

        res.status(200).json({
            status: 'success',
            data: {
                bookingStats: stats,
                paymentStats: paymentStats
            }
        })
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        })
    }
}
