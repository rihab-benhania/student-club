const express = require('express');
const router = express.Router();

const {
  getAllReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview
} = require('../controllers/reviewController');

const { protect } = require('../middlewares/authMiddleware');

// Toutes les routes des avis nécessitent un token JWT
router.get('/', protect, getAllReviews);
router.get('/:id', protect, getReviewById);
router.post('/', protect, createReview);

// Modifier ou supprimer : auteur ou admin (vérifié dans le controller)
router.put('/:id', protect, updateReview);
router.delete('/:id', protect, deleteReview);

module.exports = router;
