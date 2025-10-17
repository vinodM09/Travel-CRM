const express = require('express')
const router = express.Router()
const userController = require('../controllers/authController')
const authenticateToken = require('../middlewares/authenticateToken')
const multer = require('multer');
const upload = multer({ dest: 'uploads/' })

router.post('/signup', userController.signup)
router.post('/login', userController.login)
router.get('/logout', userController.logout)

router.post('/forgot-password', userController.forgotPassword)
router.post('/reset-password', userController.resetPassword)
router.patch('/update-password', authenticateToken, userController.updatePassword)

router.get('/me', authenticateToken, userController.getMe)
// router.patch('/:id', authenticateToken, upload.single('avatar'), userController.updateUser)

router.get('/bookings/me', authenticateToken, userController.getBookings)

module.exports = router