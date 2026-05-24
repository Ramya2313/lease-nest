const express = require('express');
const router = express.Router();
const rentalController = require('../controllers/rentalController');
const auth = require('../middleware/auth');

router.post('/', auth, rentalController.createRequest);
router.put('/:id/status', auth, rentalController.updateRequestStatus);

module.exports = router;