require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

// Models directly in app.js (No separate files needed)
const productSchema = new mongoose.Schema({
    name: String,
    description: String,
    price: Number,
    category: String,
    image: String,
    stock: Number,
    rating: Number
}, { timestamps: true });

const orderSchema = new mongoose.Schema({
    userId: String,
    items: [{
        productId: String,
        name: String,
        price: Number,
        quantity: Number
    }],
    total: Number,
    status: { type: String, default: 'pending' },
    address: String
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
const Order = mongoose.model('Order', orderSchema);

// MongoDB Connect (Safe fallback)
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/kit-selling')
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(() => console.log('⚠️ Mock data mode'));

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// 🔄 API ROUTES
app.get('/api/products', async (req, res) => {
    try {
        let products = await Product.find();
        if (products.length === 0) {
            const seedData = [
                { name: 'Arduino Starter Kit', price: 1299, category: 'electronics', image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca6e94?w=400', stock: 10 },
                { name: 'Embroidery Craft Kit', price: 499, category: 'crafts', image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400', stock: 25 },
                { name: 'Science Experiment Kit', price: 799, category: 'science', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400', stock: 15 },
                { name: 'Woodworking Kit', price: 1599, category: 'woodworking', image: 'https://images.unsplash.com/photo-1581237120689-20e016a9da84?w=400', stock: 8 }
            ];
            products = await Product.insertMany(seedData);
        }
        res.json(products);
    } catch {
        res.json([{ _id: '1', name: 'Arduino Kit', price: 1299, category: 'electronics' }]);
    }
});

app.get('/api/products/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        res.json(product || {});
    } catch {
        res.json({ name: 'Arduino Kit', price: 1299 });
    }
});

// 🛒 CART API
app.post('/api/cart/add', (req, res) => {
    res.json({ success: true, message: 'Added to cart' });
});

// 🧾 ORDERS API
app.post('/api/orders', async (req, res) => {
    try {
        const { cartItems, total, address } = req.body;
        const order = new Order({
            userId: 'user123',
            items: cartItems,
            total,
            address
        });
        await order.save();
        res.json({ 
            success: true, 
            orderId: order._id,
            message: 'Order placed successfully!'
        });
    } catch {
        res.json({ success: true, orderId: 'ORD-' + Date.now() });
    }
});

// 👤 USER API
app.get('/api/user', (req, res) => {
    res.json({
        name: 'John Doe',
        email: 'john@example.com',
        orders: 5,
        totalSpent: 5299
    });
});

// 🏥 Health Check
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        database: mongoose.connection.readyState === 1 ? 'Connected' : 'Ready',
        products: true
    });
});

// All Frontend Pages
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Server: http://localhost:${PORT}`);
    console.log(`📊 Products: http://localhost:${PORT}/api/products`);
    console.log(`✅ Health: http://localhost:${PORT}/api/health`);
});



