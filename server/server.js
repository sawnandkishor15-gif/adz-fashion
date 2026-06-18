// server/server.js
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors()); 
app.use(express.json());

// --- NAYA CODE YAHAN ADD KIYA HAI ---
// Routes Import Karein
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');
const cartRoutes = require('./routes/cartRoutes');
const wishlistRoutes = require('./routes/wishlistRoutes');
const orderRoutes = require('./routes/orderRoutes');


// API Endpoints Define Karein
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/wishlist', wishlistRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', require('./routes/adminRoutes'));



// ------------------------------------

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected Successfully! 🟢'))
        .catch((error) => console.log('MongoDB Connection Failed 🔴', error));

        // Basic route
        app.get('/', (req, res) => {
            res.send('ADZ Fashion Backend is Running Successfully! 🚀');
            });

            const PORT = process.env.PORT || 5000;
            app.listen(PORT, () => {
                console.log(`Server is running on port ${PORT}`);
                });
