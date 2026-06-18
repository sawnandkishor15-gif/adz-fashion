// server/routes/cartRoutes.js
const express = require('express');
const router = express.Router();
const { getCart, addToCart } = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware'); // Security guard import kiya

// In routes par sirf logged-in user ja sakta hai (protect lagaya hai)
router.get('/', protect, getCart);
router.post('/', protect, addToCart);

module.exports = router;
