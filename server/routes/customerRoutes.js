const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' })

router.post('/', customerController.createCustomer);
router.get('/', customerController.getCustomers);
router.get('/:id', customerController.getCustomerById);
router.put('/:id', customerController.updateCustomer);
router.patch('/:id/status', customerController.updateCustomerStatus);
router.delete('/:id', customerController.deleteCustomer);

module.exports = router;