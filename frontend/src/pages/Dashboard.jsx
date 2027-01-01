import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';
import Message from '../components/Message';

export default function Dashboard() {
  const user = useSelector((state) => state.auth.user);

  // Les chiffres affichés dans les cartes
  const [stats, setStats] = useState({});
  const [membership, setMembership] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Statistiques de l'étudiant
    async function loadStudentStats() {
      const allEvents = await api.get('/events');
      const myEvents = await api.get('/events/my-events');
      setStats({ events: allEvents.data.length, myEvents: myEvents.data.length });

      // Le backend renvoie 404 si l'étudiant n'a pas encore d'adhésion
      try {
        const res = await api.get('/memberships/my-membership');
        setMembership(res.data);
      } catch {
        setMembership(null);
      }
    }

    // Statistiques de l'administrateur
    async function loadAdminStats() {
      const users = await api.get('/users');
      const events = await api.get('/events');
      const workshops = await api.get('/workshops');
      const memberships = await api.get('/memberships');
      const reviews = await api.get('/reviews');
      setStats({
        users: users.data.length,
        events: events.data.length,
        workshops: workshops.data.length,
        memberships: memberships.data.length,
        reviews: reviews.data.length
      });
    }

    async function loadStats() {
      try {
        setLoading(true);
        if (user.role === 'admin') {
          await loadAdminStats();
        } else {
          await loadStudentStats();
        }
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de charger le tableau de bord.');
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, [user.role]);

  if (loading) return <p className="loading">Chargement du tableau de bord...</p>;

  return (
    <div>
      <div className="dashboard-header">
        <h2>Bonjour {user.name} 👋</h2>
        <p>{user.role === 'admin' ? 'Espace administrateur' : 'Espace étudiant'}</p>
      </div>

      <Message type="error" text={error} />

      {/* Affichage conditionnel selon le rôle */}
      {user.role === 'admin' ? (
        <div className="stats-grid">
          <Link to="/admin/users" className="stat-card">
            <span className="stat-number">{stats.users}</span>
            <span className="stat-label">Membres</span>
          </Link>
          <Link to="/admin/events" className="stat-card">
            <span className="stat-number">{stats.events}</span>
            <span className="stat-label">Événements</span>
          </Link>
          <Link to="/admin/workshops" className="stat-card">
            <span className="stat-number">{stats.workshops}</span>
            <span className="stat-label">Ateliers</span>
          </Link>
          <Link to="/admin/memberships" className="stat-card">
            <span className="stat-number">{stats.memberships}</span>
            <span className="stat-label">Adhésions</span>
          </Link>
          <Link to="/admin/reviews" className="stat-card">
            <span className="stat-number">{stats.reviews}</span>
            <span className="stat-label">Avis</span>
          </Link>
        </div>
      ) : (
        <div className="stats-grid">
          <Link to="/events" className="stat-card">
            <span className="stat-number">{stats.events}</span>
            <span className="stat-label">Événements du club</span>
          </Link>
          <Link to="/my-events" className="stat-card">
            <span className="stat-number">{stats.myEvents}</span>
            <span className="stat-label">Mes inscriptions</span>
          </Link>
          <Link to="/my-membership" className="stat-card">
            <span className="stat-number">{membership ? '✔' : '✖'}</span>
            <span className="stat-label">
              {membership ? `Adhésion ${membership.membershipNumber}` : "Pas encore d'adhésion"}
            </span>
          </Link>
        </div>
      )}
    </div>
  );
}
