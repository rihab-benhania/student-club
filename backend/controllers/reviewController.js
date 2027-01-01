const Review = require('../models/reviewModel');
const Event = require('../models/eventModel');

// GET /api/reviews
// GET /api/reviews?event=ID_EVENEMENT (filtre optionnel par événement)
const getAllReviews = async (req, res) => {
  try {
    const filter = {};
    if (req.query.event) {
      filter.event = req.query.event;
    }

    // Deux populate : l'auteur de l'avis et l'événement concerné
    const reviews = await Review.find(filter)
      .populate('user', 'name email')
      .populate('event', 'title date');

    res.status(200).json(reviews);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// GET /api/reviews/:id
const getReviewById = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id)
      .populate('user', 'name email')
      .populate('event', 'title date');

    if (!review) {
      return res.status(404).json({ message: 'Avis introuvable' });
    }

    res.status(200).json(review);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// POST /api/reviews (Donner un avis sur un événement)
const createReview = async (req, res) => {
  try {
    const { rating, comment, event } = req.body;

    if (!rating || !event) {
      return res.status(400).json({ message: "La note et l'événement sont obligatoires" });
    }

    const eventFound = await Event.findById(event);
    if (!eventFound) {
      return res.status(404).json({ message: 'Événement introuvable' });
    }

    // Seuls les participants de l'événement peuvent donner un avis
    const isParticipant = eventFound.participants.some(
      (participantId) => participantId.toString() === req.user._id.toString()
    );
    if (!isParticipant) {
      return res.status(403).json({ message: 'Vous devez participer à cet événement pour donner un avis' });
    }

    // Un seul avis par membre et par événement
    const alreadyReviewed = await Review.findOne({ user: req.user._id, event });
    if (alreadyReviewed) {
      return res.status(409).json({ message: 'Vous avez déjà donné un avis sur cet événement' });
    }

    const newReview = await Review.create({
      rating,
      comment,
      event,
      user: req.user._id // L'auteur est extrait du token JWT
    });

    await newReview.populate('user', 'name email');
    await newReview.populate('event', 'title date');

    res.status(201).json(newReview);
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

// PUT /api/reviews/:id (Auteur de l'avis ou admin)
const updateReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Avis introuvable' });
    }

    // Vérification des droits : auteur ou admin
    if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        message: "Action interdite : vous n'êtes pas l'auteur de cet avis"
      });
    }

    review.rating = req.body.rating || review.rating;
    review.comment = req.body.comment || review.comment;

    const updated = await review.save();
    await updated.populate('user', 'name email');
    await updated.populate('event', 'title date');

    res.status(200).json(updated);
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

// DELETE /api/reviews/:id (Auteur de l'avis ou admin)
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'Avis introuvable' });
    }

    if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        message: "Action interdite : vous n'êtes pas l'auteur de cet avis"
      });
    }

    await Review.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: 'Avis supprimé avec succès',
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
  getAllReviews,
  getReviewById,
  createReview,
  updateReview,
  deleteReview
};
