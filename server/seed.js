// server/seed.js
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');

// .env file se database connection string load karein
dotenv.config();

// Realistic data banane ke liye arrays
const brands = ['Zara', 'H&M', 'Nike', 'AJIO', 'Myntra', 'Puma', 'Levi\'s', 'Gucci'];
const categories = ['Men', 'Women', 'Footwear', 'Accessories', 'Watches'];
const adjectives = ['Classic', 'Modern', 'Slim Fit', 'Oversized', 'Vintage', 'Premium', 'Casual', 'Elegant', 'Sporty'];
const items = ['T-Shirt', 'Denim Jeans', 'Leather Jacket', 'Sneakers', 'Chronograph Watch', 'Backpack', 'Sweater', 'Chinos', 'Maxi Dress', 'Running Shoes'];

// Unsplash ki high-quality fashion images
const images = [
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80", // Women Fashion
    "https://images.unsplash.com/photo-1596755094514-f87e32f85e23?auto=format&fit=crop&w=800&q=80", // Men Shirt
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80", // Shoes
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80", // Watch
    "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80"  // Bag
];

// 50 Products Generate Karne Ka Function
const generateProducts = () => {
    const products = [];
    for (let i = 1; i <= 55; i++) { // Hum 55 products generate kar rahe hain
        const randomAdjective = adjectives[Math.floor(Math.random() * adjectives.length)];
        const randomItem = items[Math.floor(Math.random() * items.length)];
        const randomBrand = brands[Math.floor(Math.random() * brands.length)];
        
        products.push({
            title: `${randomBrand} ${randomAdjective} ${randomItem}`,
            brand: randomBrand,
            category: categories[Math.floor(Math.random() * categories.length)],
            price: Math.floor(Math.random() * 4500) + 499, // 499 se 4999 tak ka random price
            discount: Math.floor(Math.random() * 40), // 0 se 40% tak ka random discount
            image: images[Math.floor(Math.random() * images.length)],
            rating: (Math.random() * 2 + 3).toFixed(1), // 3.0 se 5.0 tak ki rating
            stock: Math.floor(Math.random() * 50) + 5
        });
    }
    return products;
};

// Database connect karke data insert karne ka main function
const importData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Database Connected! Data upload ho raha hai... ⏳');

        // (Optional) Purana data clear karein taaki duplicate na ho
        await Product.deleteMany(); 

        // Naya data insert karein
        const sampleProducts = generateProducts();
        await Product.insertMany(sampleProducts);

        console.log('🎉 50+ Dummy Products Successfully Uploaded!');
        process.exit(); // Script ko close kar dega
    } catch (error) {
        console.error('Error data upload karne mein: 🔴', error);
        process.exit(1);
    }
};

importData();
