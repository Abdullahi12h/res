const express = require('express');
const router = express.Router();
const { loginUser, registerUser, staffLogin } = require('../controllers/authController');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/staff-login', staffLogin);

module.exports = router;
