const express = require('express')
const router = express.Router()
const bookingController = require('../controllers/bookingController')
const authenticateToken = require('../middlewares/authenticateToken')
const restrictTo = require('../middlewares/restrictTo')

// All booking routes require authentication
router.use(authenticateToken)

// User routes - accessible to all authenticated users
router.post('/', bookingController.createBooking)
router.get('/my-bookings', bookingController.getUserBookings)
router.get('/:id', bookingController.getBookingById)
router.patch('/:id/cancel', bookingController.cancelBooking)

// Admin only routes
router.get('/', restrictTo('admin'), bookingController.getAllBookings)
router.get('/admin/stats', restrictTo('admin'), bookingController.getBookingStats)
router.patch('/:id/status', restrictTo('admin'), bookingController.updateBookingStatus)
router.patch('/:id/payment', restrictTo('admin'), bookingController.updatePaymentStatus)

module.exports = router
