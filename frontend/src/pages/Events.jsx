import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';
import EventCard from '../components/EventCard';
import Message from '../components/Message';

export default function Events() {
  const user = useSelector((state) => state.auth.user);

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  // Texte de recherche (formulaire contrôlé)
  const [search, setSearch] = useState('');

  useEffect(() => {
    async function fetchEvents() {
      try {
        setLoading(true);
        // GET /api/events : les participants sont remplis grâce à populate()
        const res = await api.get('/events');
        setEvents(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de charger les événements.');
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  // Filtrage en mémoire selon le titre recherché
  const filteredEvents = events.filter((event) =>
    event.title.toLowerCase().includes(search.toLowerCase())
  );

  // Vérifie si l'utilisateur connecté est dans la liste des participants
  const isRegistered = (event) =>
    event.participants.some((participant) => participant._id === user.id);

  if (loading) return <p className="loading">Chargement des événements...</p>;

  return (
    <div>
      <div className="page-header">
        <h2 className="page-title">Événements du club ({filteredEvents.length})</h2>
        {/* Bouton visible uniquement pour l'admin */}
        {user.role === 'admin' && (
          <Link to="/admin/events" className="btn-primary">Gérer les événements</Link>
        )}
      </div>

      <Message type="error" text={error} />

      <input
        type="text"
        className="search-input"
        placeholder="Rechercher un événement..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredEvents.length === 0 ? (
        <p className="empty">Aucun événement trouvé.</p>
      ) : (
        <div className="card-grid">
          {filteredEvents.map((event) => (
            <EventCard key={event._id} event={event} isRegistered={isRegistered(event)} />
          ))}
        </div>
      )}
    </div>
  );
}
