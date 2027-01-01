const express = require('express');
const router = express.Router();

const {
  getAllEvents,
  getMyEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  registerToEvent,
  unregisterFromEvent
} = require('../controllers/eventController');

const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Routes privées (tout utilisateur connecté)
router.get('/', protect, getAllEvents);
router.get('/my-events', protect, getMyEvents); // avant /:id
router.get('/:id', protect, getEventById);

// Inscription et désinscription à un événement
router.post('/:id/register', protect, registerToEvent);
router.delete('/:id/register', protect, unregisterFromEvent);

// Routes admin
router.post('/', protect, adminOnly, createEvent);
router.put('/:id', protect, adminOnly, updateEvent);
router.delete('/:id', protect, adminOnly, deleteEvent);

module.exports = router;
