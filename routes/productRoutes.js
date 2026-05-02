const router = require('express').Router();
const Product = require('../models/Product'); // 'Product.js' ලෙස models හි ඇති බව තහවුරු කරගන්න

// 1. සියලුම භාණ්ඩ ලබා ගැනීම
router.get('/all', async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: "දත්ත ලබාගැනීමේ දෝෂයක්: " + err.message });
    }
});

// 2. අලුතින් භාණ්ඩයක් ඇතුළත් කිරීම
router.post('/add', async (req, res) => {
    try {
        const newProduct = new Product({
            name: req.body.name,
            description: req.body.description,
            price: Number(req.body.price),
            category: req.body.category,
            image: req.body.image
        });
        await newProduct.save();
        res.status(201).json("Product Added Successfully!");
    } catch (err) {
        res.status(400).json({ message: "ඇතුළත් කිරීමේ දෝෂයක්: " + err.message });
    }
});

// 3. භාණ්ඩයක් මකා දැමීම (Delete)
router.delete('/:id', async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);
        if (!deletedProduct) return res.status(404).json("භාණ්ඩය හමු නොවීය");
        res.json("Product Deleted Successfully!");
    } catch (err) {
        res.status(500).json({ message: "මකා දැමීමේ දෝෂයක්: " + err.message });
    }
});

module.exports = router;