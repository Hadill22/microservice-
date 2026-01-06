const express = require('express');
const router = express.Router();
const Favorite = require('../models/Favorite');
const auth = require('../middleware/auth');

// ➕ Ajouter un favori
router.post('/', auth, async (req, res) => {
  try {
    const favorite = new Favorite({
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      userId: req.user.userId
    });

    await favorite.save();
    res.status(201).json(favorite);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 📄 Lister les favoris du user connecté
router.get('/', auth, async (req, res) => {
  try {
    const favorites = await Favorite.find({
      userId: req.user.userId
    });
    res.json(favorites);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ❌ Supprimer un favori
router.delete('/:id', auth, async (req, res) => {
  try {
    const favorite = await Favorite.findOne({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!favorite) {
      return res.status(404).json({ message: 'Favori introuvable' });
    }

    await favorite.deleteOne();
    res.json({ message: 'Favori supprimé' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
