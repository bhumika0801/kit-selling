// Line 1: Product model import karo (database table)
const Product = require('../models/Product');

// Line 3: SAB PRODUCTS dikhane ka function
const getProducts = async (req, res) => {
    try {
        const products = await Product.find();  // Database se saare products lo
        res.json(products);  // JSON format mein browser ko bhejo
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

// Line 10: EK PRODUCT dikhane ka function  
const getProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Product not found' });
    }
};

// Line 17: PRODUCT ADD karne ka function (admin use karega)
const addProduct = async (req, res) => {
    try {
        const newProduct = new Product(req.body);
        await newProduct.save();
        res.json({ message: 'Product added successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Error adding product' });
    }
};

// Line 26: YE 3 FUNCTIONS EXPORT karo (dusre files use kar sake)
module.exports = {
    getProducts,
    getProduct, 
    addProduct
};
