// server/models/Product.js
const mongoose = require('mongoose');

// Product ka blueprint
const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    brand: { type: String, required: true },
    category: { type: String, required: true }, // Jaise: Men, Women, Footwear
    price: { type: Number, required: true },
    discount: { type: Number, default: 0 },
    image: { type: String, required: true }, // Image ka URL aayega yahan
    rating: { type: Number, default: 0 },
    stock: { type: Number, required: true, default: 10 }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
