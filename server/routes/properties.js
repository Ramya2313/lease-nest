const express = require('express');
const router = express.Router();

// Import both functions cleanly from the controller
const { 
  getAllProperties, 
  getPropertyById 
} = require('../controllers/propertyController');

// Map the endpoints to the callback functions
router.get('/', getAllProperties);     // Line 8
router.get('/:id', getPropertyById);   // Line 9

module.exports = router;