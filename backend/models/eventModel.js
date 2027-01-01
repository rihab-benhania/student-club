const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Le titre est obligatoire'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    date: {
      type: Date,
      required: [true, 'La date est obligatoire'],
    },
    location: {
      type: String,
      required: [true, 'Le lieu est obligatoire'],
      trim: true,
    },
    // Relation Many-to-Many : un événement a plusieurs participants
    // et un utilisateur peut participer à plusieurs événements
    participants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Event', eventSchema);
