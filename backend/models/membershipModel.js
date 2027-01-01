const mongoose = require('mongoose');

const membershipSchema = new mongoose.Schema(
  {
    membershipNumber: {
      type: String,
      required: [true, "Le numéro d'adhésion est obligatoire"],
      unique: true,
      trim: true,
    },
    joinDate: {
      type: Date,
      default: Date.now, // Date du jour si elle n'est pas envoyée
    },
    // Relation 1:1 : une adhésion appartient à un seul membre
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, "Le membre (user) est obligatoire"],
      unique: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Membership', membershipSchema);
