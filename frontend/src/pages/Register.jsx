import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';
import Message from '../components/Message';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Même règle que le backend : 6 caractères minimum
    if (password.length < 6) {
      setErreur('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    try {
      setLoading(true);
      setErreur('');

      // POST /api/users/register : le backend crée toujours un compte "student"
      const res = await api.post('/users/register', { name, email, password });

      // Le backend renvoie aussi un token : l'étudiant est connecté directement
      dispatch(loginSuccess({
        token: res.data.token,
        user: {
          id: res.data._id,
          name: res.data.name,
          email: res.data.email,
          role: res.data.role
        }
      }));

      navigate('/dashboard');
    } catch (err) {
      setErreur(err.response?.data?.message || "Erreur lors de l'inscription.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-box">
      <h2 className="page-title">Rejoindre le club</h2>

      <Message type="error" text={erreur} />

      <form className="form" onSubmit={handleSubmit}>
        <label>Nom complet</label>
        <input
          type="text"
          placeholder="Ex: Sami Ben Ali"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Adresse Email</label>
        <input
          type="email"
          placeholder="sami@polytecsousse.tn"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Mot de passe</label>
        <input
          type="password"
          placeholder="6 caractères minimum"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Création...' : "S'inscrire"}
        </button>
      </form>

      <p className="auth-link">
        Déjà inscrit ? <Link to="/login">Se connecter</Link>
      </p>
    </div>
  );
}
