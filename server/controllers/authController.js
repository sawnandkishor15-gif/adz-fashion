// server/controllers/authController.js
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// 1. REGISTER API
exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check karein agar email pehle se exist karti hai
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists with this email" });
        }

        // Password ko hash (encrypt) karein
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Naya user banayein aur save karein
        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });
        await newUser.save();

        res.status(201).json({ message: "User Registered Successfully! 🎉" });
    } catch (error) {
        res.status(500).json({ message: "Server error during registration", error });
    }
};

// 2. LOGIN API
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check karein user database mein hai ya nahi
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found!" });
        }

        // Password match karein (Jo user ne dala hai aur jo database mein hashed hai)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials (Wrong Password)" });
        }

        // Agar sab sahi hai, toh JWT Token banayein
        const token = jwt.sign(
            { id: user._id, role: user.role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '7d' } // Token 7 din tak valid rahega
        );

        // User ka data aur token frontend ko bhejein
        res.status(200).json({
            message: "Login Successful! 🟢",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: "Server error during login", error });
    }
};
