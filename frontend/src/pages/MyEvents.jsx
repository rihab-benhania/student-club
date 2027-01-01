import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import EventCard from '../components/EventCard';
import Message from '../components/Message';

export default function MyEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    async function fetchMyEvents() {
      try {
        setLoading(true);
        // GET /api/events/my-events : le backend utilise l'id du token JWT
        const res = await api.get('/events/my-events');
        setEvents(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de charger tes événements.');
      } finally {
        setLoading(false);
      }
    }

    fetchMyEvents();
  }, []);

  const handleUnregister = async (eventId) => {
    try {
      const res = await api.delete(`/events/${eventId}/register`);
      // On retire l'événement de la liste affichée
      setEvents(events.filter((event) => event._id !== eventId));
      setError('');
      setSuccess(res.data.message);
    } catch (err) {
      setSuccess('');
      setError(err.response?.data?.message || 'Erreur lors de la désinscription.');
    }
  };

  if (loading) return <p className="loading">Chargement...</p>;

  return (
    <div>
      <h2 className="page-title">Mes événements ({events.length})</h2>

      <Message type="success" text={success} />
      <Message type="error" text={error} />

      {events.length === 0 ? (
        <p className="empty">
          Tu n'es inscrit à aucun événement. <Link to="/events">Voir les événements →</Link>
        </p>
      ) : (
        <div className="card-grid">
          {events.map((event) => (
            <EventCard key={event._id} event={event} isRegistered={true}>
              <button type="button" className="btn-small btn-danger" onClick={() => handleUnregister(event._id)}>
                Se désinscrire
              </button>
            </EventCard>
          ))}
        </div>
      )}
    </div>
  );
}
