const Membership = require('../models/membershipModel');
const User = require('../models/userModel');

// GET /api/memberships (Admin : toutes les adhésions)
const getAllMemberships = async (req, res) => {
  try {
    // populate remplace l'id du user par ses informations
    const memberships = await Membership.find().populate('user', 'name email role');
    res.status(200).json(memberships);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/memberships/my-membership (Adhésion de l'utilisateur connecté)
const getMyMembership = async (req, res) => {
  try {
    const membership = await Membership.findOne({ user: req.user._id }).populate('user', 'name email role');

    if (!membership) {
      return res.status(404).json({ message: "Vous n'avez pas encore d'adhésion" });
    }

    res.status(200).json(membership);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/memberships/:id (Admin : détail d'une adhésion)
const getMembershipById = async (req, res) => {
  try {
    const membership = await Membership.findById(req.params.id).populate('user', 'name email role');

    if (!membership) {
      return res.status(404).json({ message: 'Adhésion introuvable' });
    }

    res.status(200).json(membership);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Identifiant invalide' });
    }
    res.status(500).json({ message: err.message });
  }
};

// POST /api/memberships (Admin : créer une adhésion pour un membre)
const createMembership = async (req, res) => {
  try {
    const { membershipNumber, joinDate, user } = req.body;

    if (!membershipNumber || !user) {
      return res.status(400).json({ message: "Le numéro d'adhésion et le membre (user) sont obligatoires" });
    }

    // Vérifier que le membre existe
    const userExists = await User.findById(user);
    if (!userExists) {
      return res.status(404).json({ message: 'Utilisateur introuvable' });
    }

    // Un membre ne peut avoir qu'une seule adhésion
    const alreadyMember = await Membership.findOne({ user });
    if (alreadyMember) {
      return res.status(409).json({ message: 'Ce membre a déjà une adhésion' });
    }

    const numberExists = await Membership.findOne({ membershipNumber });
    if (numberExists) {
      return res.status(409).json({ message: "Ce numéro d'adhésion existe déjà" });
    }

    const newMembership = await Membership.create({
      membershipNumber,
      joinDate,
      user
    });

    const populated = await newMembership.populate('user', 'name email role');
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

// PUT /api/memberships/:id (Admin : modifier une adhésion)
const updateMembership = async (req, res) => {
  try {
    const membership = await Membership.findById(req.params.id);

    if (!membership) {
      return res.status(404).json({ message: 'Adhésion introuvable' });
    }

    // Vérifier que le nouveau numéro n'est pas déjà utilisé
    if (req.body.membershipNumber) {
      const numberExists = await Membership.findOne({ membershipNumber: req.body.membershipNumber });
      if (numberExists && numberExists._id.toString() !== membership._id.toString()) {
        return res.status(409).json({ message: "Ce numéro d'adhésion existe déjà" });
      }
    }

    membership.membershipNumber = req.body.membershipNumber || membership.membershipNumber;
    membership.joinDate = req.body.joinDate || membership.joinDate;

    const updated = await membership.save();
    const populated = await updated.populate('user', 'name email role');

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

// DELETE /api/memberships/:id (Admin : supprimer une adhésion)
const deleteMembership = async (req, res) => {
  try {
    const membership = await Membership.findById(req.params.id);

    if (!membership) {
      return res.status(404).json({ message: 'Adhésion introuvable' });
    }

    await Membership.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: 'Adhésion supprimée avec succès',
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
  getAllMemberships,
  getMyMembership,
  getMembershipById,
  createMembership,
  updateMembership,
  deleteMembership
};
