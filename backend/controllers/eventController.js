const Event = require('../models/eventModel');
const Workshop = require('../models/workshopModel');
const Review = require('../models/reviewModel');

// GET /api/events (Tous les événements avec leurs participants)
const getAllEvents = async (req, res) => {
  try {
    // populate remplace les ids des participants par leur nom et email
    const events = await Event.find().populate('participants', 'name email');
    res.status(200).json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/events/my-events (Événements de l'utilisateur connecté)
const getMyEvents = async (req, res) => {
  try {
    // On cherche les événements dont le tableau participants contient l'id du user
    const events = await Event.find({ participants: req.user._id }).populate('participants', 'name email');
    res.status(200).json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/events/:id (Un événement par son ID)
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('participants', 'name email');

    if (!event) {
      return res.status(404).json({ message: 'Événement introuvable' });
    }

    res.status(200).json(event);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// POST /api/events (Admin : créer un événement)
const createEvent = async (req, res) => {
  try {
    const { title, description, date, location } = req.body;

    if (!title || !date || !location) {
      return res.status(400).json({ message: 'Titre, date et lieu sont obligatoires' });
    }

    const newEvent = await Event.create({
      title,
      description,
      date,
      location
    });

    res.status(201).json(newEvent);
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/events/:id (Admin : modifier un événement)
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Événement introuvable' });
    }

    event.title = req.body.title || event.title;
    event.description = req.body.description || event.description;
    event.date = req.body.date || event.date;
    event.location = req.body.location || event.location;

    const updatedEvent = await event.save();
    const populated = await updatedEvent.populate('participants', 'name email');

    res.status(200).json(populated);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant ou date invalide' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/events/:id (Admin : supprimer un événement)
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Événement introuvable' });
    }

    await Event.findByIdAndDelete(req.params.id);

    // On supprime aussi les ateliers et les avis liés à cet événement
    await Workshop.deleteMany({ event: req.params.id });
    await Review.deleteMany({ event: req.params.id });

    res.status(200).json({
      message: 'Événement supprimé avec succès',
      id: req.params.id
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// POST /api/events/:id/register (S'inscrire à un événement)
const registerToEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Événement introuvable' });
    }

    // Vérifier si l'utilisateur est déjà dans la liste des participants
    const alreadyRegistered = event.participants.some(
      (participantId) => participantId.toString() === req.user._id.toString()
    );

    if (alreadyRegistered) {
      return res.status(400).json({ message: 'Vous êtes déjà inscrit à cet événement' });
    }

    // Ajouter l'id de l'utilisateur dans le tableau participants
    event.participants.push(req.user._id);
    await event.save();

    const populated = await event.populate('participants', 'name email');
    res.status(200).json({
      message: 'Inscription réussie',
      event: populated
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/events/:id/register (Se désinscrire d'un événement)
const unregisterFromEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: 'Événement introuvable' });
    }

    const isRegistered = event.participants.some(
      (participantId) => participantId.toString() === req.user._id.toString()
    );

    if (!isRegistered) {
      return res.status(400).json({ message: "Vous n'êtes pas inscrit à cet événement" });
    }

    // Garder tous les participants sauf l'utilisateur connecté
    event.participants = event.participants.filter(
      (participantId) => participantId.toString() !== req.user._id.toString()
    );
    await event.save();

    const populated = await event.populate('participants', 'name email');
    res.status(200).json({
      message: 'Désinscription réussie',
      event: populated
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllEvents,
  getMyEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  registerToEvent,
  unregisterFromEvent
};
