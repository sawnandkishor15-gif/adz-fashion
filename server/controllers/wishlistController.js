// server/controllers/wishlistController.js
const Wishlist = require('../models/Wishlist');

// User ki wishlist fetch karna
exports.getWishlist = async (req, res) => {
    try {
        const wishlist = await Wishlist.findOne({ user: req.user.id }).populate('products');
        res.status(200).json(wishlist || { products: [] });
    } catch (error) {
        res.status(500).json({ message: "Wishlist load nahi ho payi", error });
    }
};

// Wishlist mein item Add ya Remove karna
exports.toggleWishlist = async (req, res) => {
    try {
        const { productId } = req.body;
        let wishlist = await Wishlist.findOne({ user: req.user.id });

        if (!wishlist) {
            // Nayi wishlist banayein
            wishlist = new Wishlist({ user: req.user.id, products: [productId] });
        } else {
            // Check karein agar product pehle se hai
            const index = wishlist.products.indexOf(productId);
            if (index > -1) {
                wishlist.products.splice(index, 1); // Agar hai, toh hata dein (Remove)
            } else {
                wishlist.products.push(productId); // Agar nahi hai, toh daal dein (Add)
            }
        }
        await wishlist.save();
        res.status(200).json({ message: "Wishlist updated! ❤️", wishlist });
    } catch (error) {
        res.status(500).json({ message: "Wishlist update karne mein error", error });
    }
};
