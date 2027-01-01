import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import Message from '../../components/Message';

export default function AdminMemberships() {
  const [memberships, setMemberships] = useState([]);
  const [users, setUsers] = useState([]);
  // Champs du formulaire (contrôlé)
  const [membershipNumber, setMembershipNumber] = useState('');
  const [joinDate, setJoinDate] = useState('');
  const [userId, setUserId] = useState('');
  // Adhésion en cours de modification (null = création)
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const membershipsRes = await api.get('/memberships');
        const usersRes = await api.get('/users');
        setMemberships(membershipsRes.data);
        setUsers(usersRes.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de charger les adhésions.');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // Membres qui n'ont pas encore d'adhésion (un membre = une seule adhésion)
  const usersWithoutMembership = users.filter(
    (user) => !memberships.some((membership) => membership.user?._id === user._id)
  );

  const resetForm = () => {
    setMembershipNumber('');
    setJoinDate('');
    setUserId('');
    setEditingId(null);
  };

  const startEdit = (membership) => {
    setEditingId(membership._id);
    setMembershipNumber(membership.membershipNumber);
    setJoinDate(membership.joinDate.slice(0, 10));
  };

  // POST /api/memberships ou PUT /api/memberships/:id
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        const res = await api.put(`/memberships/${editingId}`, { membershipNumber, joinDate });
        setMemberships(memberships.map((m) => (m._id === editingId ? res.data : m)));
        setSuccess('Adhésion modifiée avec succès');
      } else {
        // joinDate vide : le backend met la date du jour (default: Date.now)
        const data = { membershipNumber, user: userId };
        if (joinDate) data.joinDate = joinDate;
        const res = await api.post('/memberships', data);
        setMemberships([...memberships, res.data]);
        setSuccess('Adhésion créée avec succès');
      }
      setError('');
      resetForm();
    } catch (err) {
      setSuccess('');
      setError(err.response?.data?.message || 'Une erreur est survenue.');
    }
  };

  // DELETE /api/memberships/:id
  const handleDelete = async (membership) => {
    if (!window.confirm(`Supprimer l'adhésion ${membership.membershipNumber} ?`)) return;
    try {
      await api.delete(`/memberships/${membership._id}`);
      setMemberships(memberships.filter((m) => m._id !== membership._id));
      setError('');
      setSuccess('Adhésion supprimée avec succès');
    } catch (err) {
      setSuccess('');
      setError(err.response?.data?.message || 'Erreur lors de la suppression.');
    }
  };

  if (loading) return <p className="loading">Chargement...</p>;

  return (
    <div>
      <h2 className="page-title">Gestion des adhésions ({memberships.length})</h2>

      <Message type="success" text={success} />
      <Message type="error" text={error} />

      <form className="form" onSubmit={handleSubmit}>
        <h3 className="form-title">{editingId ? "Modifier l'adhésion" : 'Nouvelle adhésion'}</h3>

        <div className="form-row">
          <div>
            <label>Numéro d'adhésion *</label>
            <input
              type="text"
              placeholder="Ex: CLUB-001"
              value={membershipNumber}
              onChange={(e) => setMembershipNumber(e.target.value)}
              required
            />
          </div>
          <div>
            <label>Date d'adhésion</label>
            <input type="date" value={joinDate} onChange={(e) => setJoinDate(e.target.value)} />
          </div>
        </div>

        {/* Le membre ne se choisit qu'à la création (le backend ne le modifie pas) */}
        {!editingId && (
          <>
            <label>Membre *</label>
            <select value={userId} onChange={(e) => setUserId(e.target.value)} required>
              <option value="">-- Choisir un membre --</option>
              {usersWithoutMembership.map((user) => (
                <option key={user._id} value={user._id}>{user.name} ({user.email})</option>
              ))}
            </select>
          </>
        )}

        <div className="form-actions">
          <button type="submit" className="btn-primary">{editingId ? 'Enregistrer' : 'Créer'}</button>
          {editingId && (
            <button type="button" className="btn-secondary" onClick={resetForm}>Annuler</button>
          )}
        </div>
      </form>

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Numéro</th>
              <th>Membre</th>
              <th>Email</th>
              <th>Date d'adhésion</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {memberships.map((membership) => (
              <tr key={membership._id}>
                <td><strong>{membership.membershipNumber}</strong></td>
                {/* membership.user est rempli grâce à populate() */}
                <td>{membership.user?.name}</td>
                <td>{membership.user?.email}</td>
                <td>{new Date(membership.joinDate).toLocaleDateString('fr-FR')}</td>
                <td>
                  <div className="table-actions">
                    <button type="button" className="btn-small" onClick={() => startEdit(membership)}>Modifier</button>
                    <button type="button" className="btn-small btn-danger" onClick={() => handleDelete(membership)}>Supprimer</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
