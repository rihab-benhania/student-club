const express = require('express');
const router = express.Router();

// Importation des contrôleurs utilisateurs
const {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  getAllUsers,
  getUserById,
  updateUser,
  updateUserRole,
  deleteUser
} = require('../controllers/userController');

// Importation des middlewares de sécurité
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Routes publiques (Authentification)
router.post('/register', registerUser);
router.post('/login', loginUser);

// Routes privées (token JWT obligatoire)
router.get('/profile', protect, getUserProfile);
// Placée avant /:id, sinon Express croirait que "profile" est un id
router.put('/profile', protect, updateUserProfile);

// Routes admin (token JWT + rôle admin)
router.get('/', protect, adminOnly, getAllUsers);
router.get('/:id', protect, adminOnly, getUserById);
router.put('/:id', protect, adminOnly, updateUser);
router.put('/:id/role', protect, adminOnly, updateUserRole);
router.delete('/:id', protect, adminOnly, deleteUser);

module.exports = router;
