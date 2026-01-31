// Line 1: Express router import
const express = require('express');
const router = express.Router();

// Line 4: Controller functions import
const { 
    getProducts, 
    getProduct, 
    addProduct 
} = require('../controllers/productController');

// Line 10: ROUTES define karo (URL endpoints)

// GET /api/products → Saare products
router.get('/', getProducts);

// GET /api/products/:id → Ek product  
router.get('/:id', getProduct);

// POST /api/products → Naya product add
router.post('/', addProduct);

module.exports = router;
