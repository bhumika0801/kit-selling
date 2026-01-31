const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/kit-selling');
        console.log('✅ MongoDB Connected');
    } catch (error) {
        console.log('❌ MongoDB Error');
        process.exit(1);
    }
};

module.exports = connectDB;
