const express = require('express');
const router = express.Router();

const {
  getAllMemberships,
  getMyMembership,
  getMembershipById,
  createMembership,
  updateMembership,
  deleteMembership
} = require('../controllers/membershipController');

const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Route privée : l'utilisateur connecté consulte sa propre adhésion
// (placée avant /:id pour ne pas être confondue avec un id)
router.get('/my-membership', protect, getMyMembership);

// Routes admin
router.get('/', protect, adminOnly, getAllMemberships);
router.get('/:id', protect, adminOnly, getMembershipById);
router.post('/', protect, adminOnly, createMembership);
router.put('/:id', protect, adminOnly, updateMembership);
router.delete('/:id', protect, adminOnly, deleteMembership);

module.exports = router;
