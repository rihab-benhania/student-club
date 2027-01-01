const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// 1. Protection des routes : vérifie que le token JWT est valide
const protect = async (req, res, next) => {
  let token;

  // Le token doit être envoyé dans le header : Authorization: Bearer <token>
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer ')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // On récupère l'utilisateur sans son mot de passe
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({ message: 'Non autorisé, utilisateur introuvable' });
      }

      return next();
    } catch (err) {
      if (err.name === 'TokenExpiredError') {
        return res.status(401).json({
          message: 'Votre session a expiré, veuillez vous reconnecter'
        });
      }

      return res.status(401).json({
        message: 'Non autorisé, token invalide'
      });
    }
  }

  return res.status(401).json({ message: 'Non autorisé, aucun token fourni' });
};

// 2. Gestion des rôles : accès réservé à l'admin
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }

  return res.status(403).json({ message: "Accès refusé : réservé à l'administrateur" });
};

module.exports = { protect, adminOnly };
