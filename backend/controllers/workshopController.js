const Workshop = require('../models/workshopModel');
const Event = require('../models/eventModel');

// GET /api/workshops
// GET /api/workshops?event=ID_EVENEMENT (filtre optionnel par événement)
const getAllWorkshops = async (req, res) => {
  try {
    const filter = {};
    if (req.query.event) {
      filter.event = req.query.event;
    }

    const workshops = await Workshop.find(filter).populate('event', 'title date location');
    res.status(200).json(workshops);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// GET /api/workshops/:id
const getWorkshopById = async (req, res) => {
  try {
    const workshop = await Workshop.findById(req.params.id).populate('event', 'title date location');

    if (!workshop) {
      return res.status(404).json({ message: 'Atelier introuvable' });
    }

    res.status(200).json(workshop);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// POST /api/workshops (Admin : créer un atelier lié à un événement)
const createWorkshop = async (req, res) => {
  try {
    const { title, description, event } = req.body;

    if (!title || !event) {
      return res.status(400).json({ message: "Le titre et l'événement sont obligatoires" });
    }

    // Vérifier que l'événement existe
    const eventExists = await Event.findById(event);
    if (!eventExists) {
      return res.status(404).json({ message: 'Événement introuvable' });
    }

    const newWorkshop = await Workshop.create({
      title,
      description,
      event
    });

    const populated = await newWorkshop.populate('event', 'title date location');
    res.status(201).json(populated);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

// PUT /api/workshops/:id (Admin : modifier un atelier)
const updateWorkshop = async (req, res) => {
  try {
    const workshop = await Workshop.findById(req.params.id);

    if (!workshop) {
      return res.status(404).json({ message: 'Atelier introuvable' });
    }

    // Si on change d'événement, vérifier qu'il existe
    if (req.body.event) {
      const eventExists = await Event.findById(req.body.event);
      if (!eventExists) {
        return res.status(404).json({ message: 'Événement introuvable' });
      }
    }

    workshop.title = req.body.title || workshop.title;
    workshop.description = req.body.description || workshop.description;
    workshop.event = req.body.event || workshop.event;

    const updated = await workshop.save();
    const populated = await updated.populate('event', 'title date location');

    res.status(200).json(populated);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    if (err.name === 'ValidationError') {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

// DELETE /api/workshops/:id (Admin : supprimer un atelier)
const deleteWorkshop = async (req, res) => {
  try {
    const workshop = await Workshop.findById(req.params.id);

    if (!workshop) {
      return res.status(404).json({ message: 'Atelier introuvable' });
    }

    await Workshop.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: 'Atelier supprimé avec succès',
      id: req.params.id
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllWorkshops,
  getWorkshopById,
  createWorkshop,
  updateWorkshop,
  deleteWorkshop
};
