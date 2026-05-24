const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const auth = require('../middleware/auth');
const { isAdmin } = require('../middleware/role');

router.get('/', auth, isAdmin, userController.listUsers);
router.put('/:id/role', auth, isAdmin, userController.updateRole);

module.exports = router;