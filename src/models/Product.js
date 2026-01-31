const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    image: {
        type: String,
        default: 'https://images.unsplash.com/photo-1558618047-3c8c76ca6e94?w=400'
    },
    stock: {
        type: Number,
        default: 10
    },
    rating: {
        type: Number,
        default: 4.5
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Product', productSchema);


const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Product Model
const ProductSchema
