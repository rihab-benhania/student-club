import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { updateProfile } from '../redux/authSlice';
import Message from '../components/Message';

export default function Profile() {
  const dispatch = useDispatch();

  const [profile, setProfile] = useState(null);
  // Champs du formulaire de modification (formulaire contrôlé)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    async function fetchProfile() {
      try {
        setLoading(true);
        // GET /api/users/profile : le backend renvoie req.user (sans mot de passe)
        const res = await api.get('/users/profile');
        setProfile(res.data);
        // On pré-remplit le formulaire avec les données actuelles
        setName(res.data.name);
        setEmail(res.data.email);
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de charger le profil.');
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, []);

  // PUT /api/users/profile : modifier son nom et son email
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/users/profile', { name, email });
      setProfile(res.data);

      // On met aussi à jour Redux pour que la Navbar affiche le nouveau nom
      dispatch(updateProfile({ name: res.data.name, email: res.data.email }));

      setError('');
      setSuccess('Profil modifié avec succès');
    } catch (err) {
      setSuccess('');
      setError(err.response?.data?.message || 'Erreur lors de la modification du profil.');
    }
  };

  if (loading) return <p className="loading">Chargement du profil...</p>;
  if (!profile) return <Message type="error" text={error} />;

  return (
    <div>
      <h2 className="page-title">Mon profil</h2>

      <Message type="success" text={success} />
      <Message type="error" text={error} />

      <div className="detail-grid">
        <div className="page-box">
          <div className="profile-row"><span>Nom</span><strong>{profile.name}</strong></div>
          <div className="profile-row"><span>Email</span><strong>{profile.email}</strong></div>
          <div className="profile-row">
            <span>Rôle</span>
            <strong className="badge">{profile.role === 'admin' ? 'Administrateur' : 'Étudiant'}</strong>
          </div>
          <div className="profile-row">
            <span>Inscrit le</span>
            <strong>{new Date(profile.createdAt).toLocaleDateString('fr-FR')}</strong>
          </div>
        </div>

        <form className="form page-box" onSubmit={handleSubmit}>
          <h3 className="form-title">Modifier mon profil</h3>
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
