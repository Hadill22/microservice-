const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const favoriteRoutes = require('./routes/favorites.routes');

const app = express();

// Middlewares globaux
app.use(cors());
app.use(express.json());

// Connexion MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err));

// Routes
app.use('/favorites', favoriteRoutes);

module.exports = app;
