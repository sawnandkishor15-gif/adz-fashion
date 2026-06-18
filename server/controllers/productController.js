const Product = require('../models/Product'); // Database Model ko import kiya

// 1. GET API: Database se saare products laane ke liye
const getProducts = async (req, res) => {
    try {
            const products = await Product.find();
                    res.status(200).json(products);
                        } catch (error) {
                                res.status(500).json({ message: "Products fetch karne mein error", error });
                                    }
                                    };

                                    // 2. GET API: Single Product laane ke liye (ID ke through)
                                    const getProductById = async (req, res) => {
                                        try {
                                                const product = await Product.findById(req.params.id);
                                                        
                                                                if (product) {
                                                                            res.json(product);
                                                                                    } else {
                                                                                                res.status(404).json({ message: 'Product not found' });
                                                                                                        }
                                                                                                            } catch (error) {
                                                                                                                    console.error("Single product error:", error);
                                                                                                                            res.status(500).json({ message: 'Server Error' });
                                                                                                                                }
                                                                                                                                };

                                                                                                                                // Dono functions ko ek sath, ek hi tarike se export kar diya
                                                                                                                                module.exports = {
                                                                                                                                    getProducts,
                                                                                                                                        getProductById
                                                                                                                                        };
                                                                                                                                        