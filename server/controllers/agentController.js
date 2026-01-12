const Agent = require('../models/agentModel')
const Booking = require('../models/bookingModel')

// Get all agents (admin only)
exports.getAllAgents = async (req, res) => {
    try {
        const { status, specialization } = req.query

        let filter = {}
        if (status) filter.status = status
        if (specialization) filter.specialization = specialization

        const agents = await Agent.find(filter)
            .populate('activeBookings')
            .populate('assignedCustomers', 'name email')
            .sort('-createdAt')

        res.status(200).json({
            status: 'success',
            results: agents.length,
            data: agents
        })
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        })
    }
}

// Get single agent by ID (admin only)
exports.getAgentById = async (req, res) => {
    try {
        const agent = await Agent.findById(req.params.id)
            .populate('activeBookings')
            .populate('assignedCustomers', 'name email phone')

        if (!agent) {
            return res.status(404).json({
                status: 'error',
                message: 'Agent not found'
            })
        }

        res.status(200).json({
            status: 'success',
            data: agent
        })
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        })
    }
}

// Create new agent (admin only)
exports.createAgent = async (req, res) => {
    try {
        const agentData = { ...req.body }

        // Handle avatar upload if provided
        if (req.file) {
            agentData.avatar = req.file.path
        }

        const agent = await Agent.create(agentData)

        res.status(201).json({
            status: 'success',
            data: agent
        })
    } catch (error) {
        res.status(400).json({
            status: 'error',
            message: error.message
        })
    }
}

// Update agent (admin only)
exports.updateAgent = async (req, res) => {
    try {
        const updateData = { ...req.body }

        // Handle avatar upload if provided
        if (req.file) {
            updateData.avatar = req.file.path
        }

        const agent = await Agent.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        )

        if (!agent) {
            return res.status(404).json({
                status: 'error',
                message: 'Agent not found'
            })
        }

        res.status(200).json({
            status: 'success',
            data: agent
        })
    } catch (error) {
        res.status(400).json({
            status: 'error',
            message: error.message
        })
    }
}

// Delete agent (admin only)
exports.deleteAgent = async (req, res) => {
    try {
        const agent = await Agent.findByIdAndDelete(req.params.id)

        if (!agent) {
            return res.status(404).json({
                status: 'error',
                message: 'Agent not found'
            })
        }

        res.status(204).json({
            status: 'success',
            data: null
        })
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        })
    }
}

// Assign agent to booking (admin only)
exports.assignAgentToBooking = async (req, res) => {
    try {
        const { bookingId, agentId } = req.body

        // Find the booking
        const booking = await Booking.findById(bookingId)
        if (!booking) {
            return res.status(404).json({
                status: 'error',
                message: 'Booking not found'
            })
        }

        // Find the agent
        const agent = await Agent.findById(agentId)
        if (!agent) {
            return res.status(404).json({
                status: 'error',
                message: 'Agent not found'
            })
        }

        // Update booking with assigned agent
        booking.assignedAgent = agentId
        await booking.save()

        // Add booking to agent's active bookings if not already there
        if (!agent.activeBookings.includes(bookingId)) {
            agent.activeBookings.push(bookingId)
        }

        // Add customer to agent's assigned customers if not already there
        if (!agent.assignedCustomers.includes(booking.userId)) {
            agent.assignedCustomers.push(booking.userId)
        }

        // Update performance metrics
        agent.performance.totalBookings += 1

        await agent.save()

        const updatedBooking = await Booking.findById(bookingId)
            .populate('assignedAgent')
            .populate('userId', 'name email')

        res.status(200).json({
            status: 'success',
            data: updatedBooking
        })
    } catch (error) {
        res.status(400).json({
            status: 'error',
            message: error.message
        })
    }
}

// Get agent performance stats (admin only)
exports.getAgentStats = async (req, res) => {
    try {
        const stats = await Agent.aggregate([
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 },
                    avgBookings: { $avg: '$performance.totalBookings' },
                    avgRating: { $avg: '$performance.customerRating' }
                }
            }
        ])

        res.status(200).json({
            status: 'success',
            data: stats
        })
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        })
    }
}

// Get available agents (fewer active bookings) for assignment
exports.getAvailableAgents = async (req, res) => {
    try {
        const agents = await Agent.find({ status: 'active' })
            .select('name email phone specialization activeBookings performance')
            .sort({ 'activeBookings': 1 }) // Sort by least active bookings first
            .limit(10)

        res.status(200).json({
            status: 'success',
            data: agents
        })
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        })
    }
}
