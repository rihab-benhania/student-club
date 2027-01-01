import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';
import Message from '../components/Message';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErreur('');

    try {
      setLoading(true);
      // 1. Appel vers la route backend POST /api/users/login
      const res = await api.post('/users/login', { email, password });

      // 2. Le backend répond { _id, name, email, role, token }
      // On envoie ces données au Store Redux (qui sauvegarde aussi dans localStorage)
      dispatch(loginSuccess({
        token: res.data.token,
        user: {
          id: res.data._id,
          name: res.data.name,
          email: res.data.email,
          role: res.data.role
        }
      }));

      // 3. Redirection vers la page protégée
      navigate('/dashboard');
    } catch (err) {
      setErreur(err.response?.data?.message || 'Email ou mot de passe incorrect');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-box">
      <h2 className="page-title">Se connecter</h2>

      <Message type="error" text={erreur} />

      <form className="form" onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          type="email"
          placeholder="Ton email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label>Mot de passe</label>
        <input
          type="password"
          placeholder="Ton mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Connexion...' : 'Connexion'}
        </button>
      </form>

      <p className="auth-link">
        Pas encore de compte ? <Link to="/register">Créer un compte</Link>
      </p>
    </div>
  );
}
