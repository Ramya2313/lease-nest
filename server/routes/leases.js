const express = require('express');
const router = express.Router();
const leaseController = require('../controllers/leaseController');
const auth = require('../middleware/auth');
const { isOwner } = require('../middleware/role');

router.post('/', auth, isOwner, leaseController.createLease);
router.get('/:id', auth, leaseController.getLease);

module.exports = router;