// server/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

// Routes
router.post('/register', register); // Naya account banane ke liye
router.post('/login', login);       // Login karne ke liye

module.exports = router;
