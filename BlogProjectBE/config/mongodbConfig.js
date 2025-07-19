require('dotenv').config({ path: '.env.development.local' })
const mongoose = require('mongoose')

const DB_URL = process.env.MONGODB_URI
const NODE_ENV = process.env.NODE_ENV

if(!DB_URL) {
    console.log(DB_URL)
    throw new Error("Please define the MONGODB_URL environment variable inside .env.<development/production>.local");
}

// connect to mongodb
const connectToDatabase = async () => {
    try {
        console.log('connecting to database.....')
        await mongoose.connect(DB_URL)
        console.log(`MongoDB connected successfully in ${NODE_ENV} mode`);
    } catch (error) {
        console.log("Error connecting to MongoDB:", error.message);
        process.exit(1);
    }
}

module.exports = connectToDatabase