import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import EventForm from '../../components/EventForm';
import Message from '../../components/Message';

export default function AdminEvents() {
  const [events, setEvents] = useState([]);
  // L'événement en cours de modification (null = mode création)
  const [editingEvent, setEditingEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    async function fetchEvents() {
      try {
        setLoading(true);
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

  const showSuccess = (text) => {
    setError('');
    setSuccess(text);
  };

  const showError = (err) => {
    setSuccess('');
    setError(err.response?.data?.message || 'Une erreur est survenue.');
  };

  // POST /api/events ou PUT /api/events/:id selon le mode
  const handleSubmit = async (eventData) => {
    try {
      if (editingEvent) {
        const res = await api.put(`/events/${editingEvent._id}`, eventData);
        setEvents(events.map((event) => (event._id === editingEvent._id ? res.data : event)));
        setEditingEvent(null);
        showSuccess('Événement modifié avec succès');
      } else {
        const res = await api.post('/events', eventData);
        setEvents([...events, res.data]);
        showSuccess('Événement ajouté avec succès');
      }
    } catch (err) {
      showError(err);
    }
  };

  // DELETE /api/events/:id
  const handleDelete = async (event) => {
    if (!window.confirm(`Supprimer "${event.title}" ? Ses ateliers et ses avis seront aussi supprimés.`)) return;
    try {
      await api.delete(`/events/${event._id}`);
      setEvents(events.filter((item) => item._id !== event._id));
      showSuccess('Événement supprimé avec succès');
    } catch (err) {
      showError(err);
    }
  };

  if (loading) return <p className="loading">Chargement...</p>;

  return (
    <div>
      <h2 className="page-title">Gestion des événements ({events.length})</h2>

      <Message type="success" text={success} />
      <Message type="error" text={error} />

      {/* key : force React à recréer le formulaire quand on change d'événement */}
      <EventForm
        key={editingEvent ? editingEvent._id : 'new'}
        initialEvent={editingEvent}
        onSubmit={handleSubmit}
        onCancel={editingEvent ? () => setEditingEvent(null) : null}
      />

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Date</th>
              <th>Lieu</th>
              <th>Participants</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((event) => (
              <tr key={event._id}>
                <td>{event.title}</td>
                <td>{new Date(event.date).toLocaleDateString('fr-FR')}</td>
                <td>{event.location}</td>
                <td>{event.participants.length}</td>
                <td>
                  <div className="table-actions">
                    <Link to={`/events/${event._id}`} className="btn-small">Voir</Link>
                    <button type="button" className="btn-small" onClick={() => setEditingEvent(event)}>Modifier</button>
                    <button type="button" className="btn-small btn-danger" onClick={() => handleDelete(event)}>Supprimer</button>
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
