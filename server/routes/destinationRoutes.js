const express = require('express')
const router = express.Router()
const destinationController = require('../controllers/destinationController')
const authenticateToken = require('../middlewares/authenticateToken')
const restrictTo = require('../middlewares/restrictTo')
const { upload } = require('../config/cloudinary')


// Public routes
router.get('/', destinationController.getAllDestinations)
router.get('/:id', destinationController.getDestinationById)

// Admin only routes
router.use(authenticateToken)
router.use(restrictTo('admin'))

router.post('/',
    upload.fields([
        { name: 'thumbnail', maxCount: 1 },
        { name: 'images', maxCount: 10 }
    ]),
    destinationController.createDestination
)

router.patch('/:id',
    upload.fields([
        { name: 'thumbnail', maxCount: 1 },
        { name: 'images', maxCount: 10 }
    ]),
    destinationController.updateDestination
)

router.delete('/:id', destinationController.deleteDestination)
router.get('/admin/stats', destinationController.getDestinationStats)

module.exports = router
