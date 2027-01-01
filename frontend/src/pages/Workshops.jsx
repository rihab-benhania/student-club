import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';
import WorkshopCard from '../components/WorkshopCard';
import Message from '../components/Message';

export default function Workshops() {
  const user = useSelector((state) => state.auth.user);

  const [workshops, setWorkshops] = useState([]);
  const [events, setEvents] = useState([]);
  // Id de l'événement choisi dans le filtre ('' = tous)
  const [selectedEvent, setSelectedEvent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 1. Charger les événements une seule fois (pour le menu déroulant)
  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await api.get('/events');
        setEvents(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de charger les événements.');
      }
    }

    fetchEvents();
  }, []);

  // 2. Recharger les ateliers à chaque changement du filtre
  useEffect(() => {
    async function fetchWorkshops() {
      try {
        setLoading(true);
        // Le backend accepte le filtre ?event=ID
        const url = selectedEvent ? `/workshops?event=${selectedEvent}` : '/workshops';
        const res = await api.get(url);
        setWorkshops(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de charger les ateliers.');
      } finally {
        setLoading(false);
      }
    }

    fetchWorkshops();
  }, [selectedEvent]);

  return (
    <div>
      <div className="page-header">
        <h2 className="page-title">Ateliers ({workshops.length})</h2>
        {user.role === 'admin' && (
          <Link to="/admin/workshops" className="btn-primary">Gérer les ateliers</Link>
        )}
      </div>

      <Message type="error" text={error} />

      <select
        className="search-input"
        value={selectedEvent}
        onChange={(e) => setSelectedEvent(e.target.value)}
      >
        <option value="">Tous les événements</option>
        {events.map((event) => (
          <option key={event._id} value={event._id}>{event.title}</option>
        ))}
      </select>

      {loading ? (
        <p className="loading">Chargement des ateliers...</p>
      ) : workshops.length === 0 ? (
        <p className="empty">Aucun atelier trouvé.</p>
      ) : (
        <div className="card-grid">
          {workshops.map((workshop) => (
            <WorkshopCard key={workshop._id} workshop={workshop} />
          ))}
        </div>
      )}
    </div>
  );
}
