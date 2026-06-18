const express = require('express');
const router = express.Router();

// Apna original Order model require karein (Path verify kar lein)
const Order = require('../models/Order'); 
const User = require('../models/User');

// ==========================================
// ADMIN ROUTES (/api/admin)
// ==========================================

// 1. GET ALL ORDERS (Newest first)
router.get('/orders', async (req, res) => {
    try {
            // Find all orders in database, sorted by latest
                    const orders = await Order.find({}).sort({ createdAt: -1 }); 
                            res.status(200).json(orders);
                                } catch (error) {
                                        console.error("Admin Get Orders Error:", error);
                                                res.status(500).json({ message: 'Failed to fetch orders', error: error.message });
                                                    }
                                                    });

                                                    // 2. UPDATE ORDER STATUS
                                                    router.put('/orders/:id/status', async (req, res) => {
                                                        try {
                                                                const { status } = req.body;
                                                                        
                                                                                // Find order by its ID
                                                                                        const order = await Order.findById(req.params.id);

                                                                                                if (!order) {
                                                                                                            return res.status(404).json({ message: 'Order not found' });
                                                                                                                    }

                                                                                                                            // Update status and save
                                                                                                                                    order.status = status;
                                                                                                                                            const updatedOrder = await order.save();
                                                                                                                                                    
                                                                                                                                                            res.status(200).json({ 
                                                                                                                                                                        message: 'Order status updated successfully', 
                                                                                                                                                                                    order: updatedOrder 
                                                                                                                                                                                            });
                                                                                                                                                                                                } catch (error) {
                                                                                                                                                                                                        console.error("Admin Update Status Error:", error);
                                                                                                                                                                                                                res.status(500).json({ message: 'Failed to update order status', error: error.message });
                                                                                                                                                                                                                    }
                                                                                                                                                                                                                    });

                                                                                                                                                                                                                    // 3. GET ALL CUSTOMERS
                                                                                                                                                                                                                    router.get('/users', async (req, res) => {
                                                                                                                                                                                                                        try {
                                                                                                                                                                                                                                // Password field ko chhor kar baaki saari details layenge
                                                                                                                                                                                                                                        const users = await User.find({}).select('-password').sort({ createdAt: -1 });
                                                                                                                                                                                                                                                res.status(200).json(users);
                                                                                                                                                                                                                                                    } catch (error) {
                                                                                                                                                                                                                                                            console.error("Admin Get Users Error:", error);
                                                                                                                                                                                                                                                                    res.status(500).json({ message: 'Failed to fetch users' });
                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                    module.exports = router;