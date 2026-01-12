const express = require('express')
const router = express.Router()
const agentController = require('../controllers/agentController')
const authenticateToken = require('../middlewares/authenticateToken')
const restrictTo = require('../middlewares/restrictTo')
const multer = require('multer')
const path = require('path')

// Configure multer for avatar uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/agents')
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
        cb(null, 'avatar-' + uniqueSuffix + path.extname(file.originalname))
    }
})

const upload = multer({
    storage: storage,
    limits: { fileSize: 2 * 1024 * 1024 }, // 2MB limit
    fileFilter: function (req, file, cb) {
        const allowedTypes = /jpeg|jpg|png|webp/
        const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase())
        const mimetype = allowedTypes.test(file.mimetype)

        if (mimetype && extname) {
            return cb(null, true)
        } else {
            cb(new Error('Only image files are allowed'))
        }
    }
})

// All agent routes require authentication and admin role
router.use(authenticateToken)
router.use(restrictTo('admin'))

router.get('/', agentController.getAllAgents)
router.get('/available', agentController.getAvailableAgents)
router.get('/stats', agentController.getAgentStats)
router.get('/:id', agentController.getAgentById)
router.post('/', upload.single('avatar'), agentController.createAgent)
router.patch('/:id', upload.single('avatar'), agentController.updateAgent)
router.delete('/:id', agentController.deleteAgent)
router.post('/assign', agentController.assignAgentToBooking)

module.exports = router
