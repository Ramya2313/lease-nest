const express = require('express');
const router = express.Router();

// Import both functions from the payment controller
const { 
  processPayment, 
  getPaymentHistory 
} = require('../controllers/paymentController');

// Map endpoints
router.post('/', processPayment);        // Line 6 - Processes a payment
router.get('/history', getPaymentHistory); // Fetches history

module.exports = router;