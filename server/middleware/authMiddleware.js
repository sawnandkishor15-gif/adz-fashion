// server/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
    let token;

        // Check karein ki kya request ke header mein token (Bearer) aaya hai
            if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
                    try {
                                // "Bearer token123" se sirf "token123" nikalna
                                            token = req.headers.authorization.split(' ')[1];

                                                        // Token ko decode karke user ki ID nikalna
                                                                    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallbacksecret');

                                                                                // User ka data (bina password ke) request mein save kar dena taaki aage controllers use kar sakein
                                                                                            req.user = await User.findById(decoded.id).select('-password');

                                                                                                        next(); // Sab theek hai, ab Controller ke paas jao
                                                                                                                } catch (error) {
                                                                                                                            console.error("Token Verification Failed:", error);
                                                                                                                                        res.status(401).json({ message: 'Not authorized, token failed' });
                                                                                                                                                }
                                                                                                                                                    }

                                                                                                                                                        if (!token) {
                                                                                                                                                                res.status(401).json({ message: 'Not authorized, no token' });
                                                                                                                                                                    }
                                                                                                                                                                    };

                                                                                                                                                                    module.exports = { protect };
                                                                                                                                                                    