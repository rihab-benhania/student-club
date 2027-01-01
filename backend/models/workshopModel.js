const mongoose = require('mongoose');

const workshopSchema = new mongoose.Schema(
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
    // Relation 1:N : un événement peut avoir plusieurs ateliers
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, "L'événement est obligatoire"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Workshop', workshopSchema);
