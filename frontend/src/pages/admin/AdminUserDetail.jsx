import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../../services/api';
import Message from '../../components/Message';

export default function AdminUserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const currentUser = useSelector((state) => state.auth.user);

  const [user, setUser] = useState(null);
  // Champs du formulaire de modification
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('student');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    async function fetchUser() {
      try {
        setLoading(true);
        // GET /api/users/:id
        const res = await api.get(`/users/${id}`);
        setUser(res.data);
        // On pré-remplit le formulaire avec les données actuelles
        setName(res.data.name);
        setEmail(res.data.email);
        setRole(res.data.role);
      } catch (err) {
        setError(err.response?.data?.message || 'Utilisateur introuvable.');
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, [id]);

  // PUT /api/users/:id (nom et email)
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put(`/users/${id}`, { name, email });
      // On garde les anciens champs (createdAt...) et on remplace ceux qui ont changé
      setUser({ ...user, ...res.data });
      setError('');
      setSuccess('Membre modifié avec succès');
    } catch (err) {
      setSuccess('');
      setError(err.response?.data?.message || 'Erreur lors de la modification.');
    }
  };

  // PUT /api/users/:id/role
  const handleRoleChange = async () => {
    try {
      const res = await api.put(`/users/${id}/role`, { role });
      setUser({ ...user, ...res.data.user });
      setError('');
      setSuccess(res.data.message);
    } catch (err) {
      setSuccess('');
      setError(err.response?.data?.message || 'Erreur lors du changement de rôle.');
    }
  };

  // DELETE /api/users/:id
  const handleDelete = async () => {
    if (!window.confirm(`Supprimer ${user.name} ? Son adhésion et ses avis seront aussi supprimés.`)) return;
    try {
      await api.delete(`/users/${id}`);
      navigate('/admin/users');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la suppression.');
    }
  };

  if (loading) return <p className="loading">Chargement...</p>;
  if (!user) return <Message type="error" text={error} />;

  // L'admin ne peut pas se supprimer lui-même depuis l'interface
  const isMe = user._id === currentUser.id;

  return (
    <div className="detail">
      <Link to="/admin/users" className="back-link">← Retour aux membres</Link>
      <h2 className="page-title">Détails du membre</h2>

      <Message type="success" text={success} />
      <Message type="error" text={error} />

      <div className="detail-grid">
        <div className="page-box">
          <div className="profile-row"><span>Nom</span><strong>{user.name}</strong></div>
          <div className="profile-row"><span>Email</span><strong>{user.email}</strong></div>
          <div className="profile-row"><span>Rôle</span><strong className="badge">{user.role}</strong></div>
          <div className="profile-row">
            <span>Inscrit le</span>
            <strong>{new Date(user.createdAt).toLocaleDateString('fr-FR')}</strong>
          </div>

          <h3 className="section-title">Changer le rôle</h3>
          <div className="form-actions">
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="student">student</option>
              <option value="admin">admin</option>
            </select>
            <button type="button" className="btn-secondary" onClick={handleRoleChange}>Appliquer</button>
          </div>

          {!isMe && (
            <button type="button" className="btn-danger delete-user" onClick={handleDelete}>
              Supprimer ce membre
            </button>
          )}
        </div>

        <form className="form page-box" onSubmit={handleUpdate}>
          <h3 className="form-title">Modifier le membre</h3>
          <label>Nom</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <button type="submit" className="btn-primary">Enregistrer</button>
        </form>
      </div>
    </div>
  );
}
