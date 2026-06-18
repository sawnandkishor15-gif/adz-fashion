// server/models/Order.js
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user: {
            type: mongoose.Schema.Types.ObjectId,
                    required: true,
                            ref: 'User' // Order kis user ne kiya hai uski ID
                                },
                                    items: [
                                            {
                                                        _id: { type: String, required: true },
                                                                    title: { type: String, required: true },
                                                                                price: { type: Number, required: true },
                                                                                            image: { type: String, required: true },
                                                                                                        size: { type: String, required: true },
                                                                                                                    qty: { type: Number, required: true }
                                                                                                                            }
                                                                                                                                ],
                                                                                                                                    shippingAddress: { type: String, required: true },
                                                                                                                                        phone: { type: String, required: true },
                                                                                                                                            paymentMethod: { type: String, required: true },
                                                                                                                                                totalAmount: { type: Number, required: true },
                                                                                                                                                    status: { type: String, default: 'Processing' }
                                                                                                                                                    }, {
                                                                                                                                                        timestamps: true // Order date aur time ke liye
                                                                                                                                                        });

                                                                                                                                                        module.exports = mongoose.model('Order', orderSchema);
                                                                                                                                                        