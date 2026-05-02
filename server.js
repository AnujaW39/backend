const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());

// CORS Configuration
app.use(cors({
    origin: "*", 
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

// MongoDB Connection
const mongoURI = process.env.MONGO_URI;

mongoose.connect(mongoURI)
    .then(() => {
        console.log("-----------------------------------------");
        console.log("✅ MongoDB Database ekata connect una!");
        console.log("-----------------------------------------");
    })
    .catch((err) => {
        console.log("❌ Database connection error ekak thiyenawa:");
        console.error(err.message);
    });

// Basic Route
app.get('/', (req, res) => {
    res.send("Server is running successfully!");
});

// Routes සම්බන්ධ කිරීම
const productRoutes = require('./routes/productRoutes');
app.use('/api/products', productRoutes); // මෙතනින් '/api/products' path එක ස්ථිර කරනවා

// Port සැකසීම
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server started on port ${PORT}`);
});