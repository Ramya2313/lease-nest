const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { login, register } = require('../controllers/authController');

router.post('/login', login); // If 'login' is undefined, Express crashes here
router.post('/register', authController.register);
router.post('/login', authController.login);

// Correct export style:
module.exports = {
    login,
    register
};

module.exports = router;