const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose.connect('mongodb://localhost:27017/studentdb');
    console.log("Database connected");
};

module.exports = connectDB;