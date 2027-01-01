const express = require('express');
const router = express.Router();

const {
  getAllWorkshops,
  getWorkshopById,
  createWorkshop,
  updateWorkshop,
  deleteWorkshop
} = require('../controllers/workshopController');

const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Routes privées (tout utilisateur connecté)
router.get('/', protect, getAllWorkshops);
router.get('/:id', protect, getWorkshopById);

// Routes admin
router.post('/', protect, adminOnly, createWorkshop);
router.put('/:id', protect, adminOnly, updateWorkshop);
router.delete('/:id', protect, adminOnly, deleteWorkshop);

module.exports = router;
