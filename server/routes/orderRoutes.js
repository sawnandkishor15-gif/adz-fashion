// server/routes/orderRoutes.js
const express = require('express');
const router = express.Router();
const { addOrderItems, getMyOrders } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

// Jab user Checkout karega (POST Request) -> Security guard (protect) check karega -> Fir Order Save hoga
router.post('/', protect, addOrderItems);

// Jab user My Orders page khomega (GET Request)
router.get('/myorders', protect, getMyOrders);

module.exports = router;
