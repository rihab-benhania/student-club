const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    rating: {
      type: Number,
      required: [true, 'La note est obligatoire'],
      min: [1, 'La note minimale est 1'],
      max: [5, 'La note maximale est 5'],
    },
    comment: {
      type: String,
      trim: true,
      maxlength: [500, 'Le commentaire ne peut pas dépasser 500 caractères'],
    },
    // Le membre qui a écrit l'avis
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    // L'événement concerné par l'avis
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, "L'événement est obligatoire"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Review', reviewSchema);
