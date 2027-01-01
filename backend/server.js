const dotenv = require('dotenv');
dotenv.config(); // Chargement des variables d'environnement (.env) en tout premier !

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const connectDB = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const membershipRoutes = require('./routes/membershipRoutes');
const eventRoutes = require('./routes/eventRoutes');
const workshopRoutes = require('./routes/workshopRoutes');
const reviewRoutes = require('./routes/reviewRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuration CORS : liste des sites autorisés à appeler l'API
// En local : http://localhost:5173 ; en production on ajoute l'URL Vercel dans CORS_ORIGINS
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim());

app.use(cors({
  origin: (origin, callback) => {
    // !origin : requête sans navigateur (Postman, Render...)
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    callback(new Error('Origine bloquée par CORS_ORIGINS'));
  }
}));

// Middleware pour lire le corps des requêtes en JSON
app.use(express.json());

// Route de test pour vérifier que l'API fonctionne
app.get('/', (req, res) => {
  res.status(200).json({ message: 'API Student Club en ligne' });
});

// Sonde de santé : Render (et nous) vérifions que l'API et MongoDB fonctionnent
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    uptimeSeconds: Math.floor(process.uptime())
  });
});

// Les routes de l'application
app.use('/api/users', userRoutes);
app.use('/api/memberships', membershipRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/workshops', workshopRoutes);
app.use('/api/reviews', reviewRoutes);

(async () => {
  try {
    await connectDB(process.env.MONGODB_URI);

    app.listen(PORT, () => {
      console.log(`Serveur MERN en écoute sur http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Erreur critique de démarrage du serveur :', err.message);
    process.exit(1);
  }
})();