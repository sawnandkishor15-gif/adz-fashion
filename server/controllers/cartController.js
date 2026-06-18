// server/controllers/cartController.js
const Cart = require('../models/Cart');

// User ka cart fetch karna
exports.getCart = async (req, res) => {
    try {
        // .populate() products ki puri details (image, price) laane me madad karta hai
        const cart = await Cart.findOne({ user: req.user.id }).populate('products.productId');
        res.status(200).json(cart || { products: [] });
    } catch (error) {
        res.status(500).json({ message: "Cart load nahi ho paya", error });
    }
};

// Cart mein item add karna
exports.addToCart = async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        let cart = await Cart.findOne({ user: req.user.id });

        if (cart) {
            // Agar cart pehle se hai, toh check karein item already hai ya nahi
            const itemIndex = cart.products.findIndex(p => p.productId == productId);
            if (itemIndex > -1) {
                cart.products[itemIndex].quantity += quantity || 1; // Quantity badha dein
            } else {
                cart.products.push({ productId, quantity: quantity || 1 }); // Naya item add karein
            }
        } else {
            // Agar user ka first time hai, toh naya cart banayein
            cart = new Cart({
                user: req.user.id,
                products: [{ productId, quantity: quantity || 1 }]
            });
        }
        await cart.save();
        res.status(200).json({ message: "Item added to Cart! 🛒", cart });
    } catch (error) {
        res.status(500).json({ message: "Cart mein add karne mein error", error });
    }
};
