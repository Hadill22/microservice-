const express = require('express');
const router = express.Router();
const Category = require('../models/Category');

// ➕ Ajouter une catégorie
router.post('/', async (req, res) => {
  try {
    const category = new Category({
      name: req.body.name
    });

    await category.save();
    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 📄 Lister les catégories
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
