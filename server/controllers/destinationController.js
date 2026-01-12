const Destination = require('../models/destinationModel')
const { uploadToCloudinary } = require('../config/cloudinary')

// Get all destinations (public)
exports.getAllDestinations = async (req, res) => {
    try {
        const { status, location, difficulty, minPrice, maxPrice, search } = req.query

        let filter = {}

        // Only show active destinations to public
        if (status) {
            filter.status = status
        } else {
            filter.status = 'active'
        }

        if (location) filter.location = { $regex: location, $options: 'i' }
        if (difficulty) filter.difficultyLevel = difficulty
        if (search) {
            filter.$or = [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } }
            ]
        }

        if (minPrice || maxPrice) {
            filter.price = {}
            if (minPrice) filter.price.$gte = Number(minPrice)
            if (maxPrice) filter.price.$lte = Number(maxPrice)
        }

        const destinations = await Destination.find(filter)
            .populate('createdBy', 'name email')
            .sort('-createdAt')

        res.status(200).json({
            status: 'success',
            results: destinations.length,
            data: destinations
        })
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        })
    }
}

// Get single destination by ID (public)
exports.getDestinationById = async (req, res) => {
    try {
        const destination = await Destination.findById(req.params.id)
            .populate('createdBy', 'name email')

        if (!destination) {
            return res.status(404).json({
                status: 'error',
                message: 'Destination not found'
            })
        }

        res.status(200).json({
            status: 'success',
            data: destination
        })
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        })
    }
}

// Create new destination (admin only)
exports.createDestination = async (req, res) => {
    try {
        const destinationData = {
            ...req.body,
            createdBy: req.user._id
        }

        // Handle images if uploaded
        if (req.files) {
            // Upload thumbnail to Cloudinary
            if (req.files.thumbnail && req.files.thumbnail[0]) {
                const thumbnailUrl = await uploadToCloudinary(req.files.thumbnail[0].buffer)
                destinationData.thumbnail = thumbnailUrl
            }

            // Upload multiple images to Cloudinary
            if (req.files.images && req.files.images.length > 0) {
                const imageUploadPromises = req.files.images.map(file =>
                    uploadToCloudinary(file.buffer)
                )
                const imageUrls = await Promise.all(imageUploadPromises)
                destinationData.images = imageUrls
            }
        }

        const destination = await Destination.create(destinationData)

        res.status(201).json({
            status: 'success',
            data: destination
        })
    } catch (error) {
        res.status(400).json({
            status: 'error',
            message: error.message
        })
    }
}

// Update destination (admin only)
exports.updateDestination = async (req, res) => {
    try {
        const updateData = { ...req.body }

        // Handle new images if uploaded
        if (req.files) {
            // Upload thumbnail to Cloudinary
            if (req.files.thumbnail && req.files.thumbnail[0]) {
                const thumbnailUrl = await uploadToCloudinary(req.files.thumbnail[0].buffer)
                updateData.thumbnail = thumbnailUrl
            }

            // Upload multiple images to Cloudinary
            if (req.files.images && req.files.images.length > 0) {
                const imageUploadPromises = req.files.images.map(file =>
                    uploadToCloudinary(file.buffer)
                )
                const imageUrls = await Promise.all(imageUploadPromises)
                updateData.images = imageUrls
            }
        }

        const destination = await Destination.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        )

        if (!destination) {
            return res.status(404).json({
                status: 'error',
                message: 'Destination not found'
            })
        }

        res.status(200).json({
            status: 'success',
            data: destination
        })
    } catch (error) {
        res.status(400).json({
            status: 'error',
            message: error.message
        })
    }
}

// Delete destination (admin only)
exports.deleteDestination = async (req, res) => {
    try {
        const destination = await Destination.findByIdAndDelete(req.params.id)

        if (!destination) {
            return res.status(404).json({
                status: 'error',
                message: 'Destination not found'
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

// Get destination statistics (admin only)
exports.getDestinationStats = async (req, res) => {
    try {
        const stats = await Destination.aggregate([
            {
                $group: {
                    _id: '$status',
                    count: { $sum: 1 },
                    avgPrice: { $avg: '$price' },
                    totalBookings: { $sum: '$totalBookings' }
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
