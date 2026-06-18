// server/controllers/orderController.js
const Order = require('../models/Order');

// 1. Naya Order Create Karna (Checkout Page se)
const addOrderItems = async (req, res) => {
    try {
            const { items, shippingAddress, phone, paymentMethod, totalAmount } = req.body;

                    if (items && items.length === 0) {
                                return res.status(400).json({ message: 'No order items found' });
                                        }

                                                // Database mein naya order save karo
                                                        const order = new Order({
                                                                    user: req.user._id, // Yeh ID humare 'protect' middleware ne di hai
                                                                                items,
                                                                                            shippingAddress,
                                                                                                        phone,
                                                                                                                    paymentMethod,
                                                                                                                                totalAmount
                                                                                                                                        });

                                                                                                                                                const createdOrder = await order.save();
                                                                                                                                                        res.status(201).json(createdOrder);

                                                                                                                                                            } catch (error) {
                                                                                                                                                                    console.error("Order Creation Error:", error);
                                                                                                                                                                            res.status(500).json({ message: 'Order could not be placed', error: error.message });
                                                                                                                                                                                }
                                                                                                                                                                                };

                                                                                                                                                                                // 2. Logged In User Ke Saare Orders Laana (My Orders Page ke liye)
                                                                                                                                                                                const getMyOrders = async (req, res) => {
                                                                                                                                                                                    try {
                                                                                                                                                                                            // Sirf usi user ke orders dhoondho jo logged in hai, aur sabse naye order ko pehle dikhao
                                                                                                                                                                                                    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
                                                                                                                                                                                                            res.json(orders);
                                                                                                                                                                                                                } catch (error) {
                                                                                                                                                                                                                        console.error("Fetch Orders Error:", error);
                                                                                                                                                                                                                                res.status(500).json({ message: 'Failed to fetch orders' });
                                                                                                                                                                                                                                    }
                                                                                                                                                                                                                                    };

                                                                                                                                                                                                                                    module.exports = { addOrderItems, getMyOrders };
                                                                                                                                                                                                                                    