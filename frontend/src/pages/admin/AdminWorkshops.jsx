import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import WorkshopForm from '../../components/WorkshopForm';
import Message from '../../components/Message';

export default function AdminWorkshops() {
  const [workshops, setWorkshops] = useState([]);
  const [events, setEvents] = useState([]);
  const [editingWorkshop, setEditingWorkshop] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        // Les ateliers + les événements (pour le menu déroulant du formulaire)
        const workshopsRes = await api.get('/workshops');
        const eventsRes = await api.get('/events');
        setWorkshops(workshopsRes.data);
        setEvents(eventsRes.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de charger les ateliers.');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const showSuccess = (text) => {
    setError('');
    setSuccess(text);
  };

  const showError = (err) => {
    setSuccess('');
    setError(err.response?.data?.message || 'Une erreur est survenue.');
  };

  // POST /api/workshops ou PUT /api/workshops/:id
  const handleSubmit = async (workshopData) => {
    try {
      if (editingWorkshop) {
        const res = await api.put(`/workshops/${editingWorkshop._id}`, workshopData);
        setWorkshops(workshops.map((w) => (w._id === editingWorkshop._id ? res.data : w)));
        setEditingWorkshop(null);
        showSuccess('Atelier modifié avec succès');
      } else {
        const res = await api.post('/workshops', workshopData);
        setWorkshops([...workshops, res.data]);
        showSuccess('Atelier ajouté avec succès');
      }
    } catch (err) {
      showError(err);
    }
  };

  // DELETE /api/workshops/:id
  const handleDelete = async (workshop) => {
    if (!window.confirm(`Supprimer l'atelier "${workshop.title}" ?`)) return;
    try {
      await api.delete(`/workshops/${workshop._id}`);
      setWorkshops(workshops.filter((w) => w._id !== workshop._id));
      showSuccess('Atelier supprimé avec succès');
    } catch (err) {
      showError(err);
    }
  };

  if (loading) return <p className="loading">Chargement...</p>;

  return (
    <div>
      <h2 className="page-title">Gestion des ateliers ({workshops.length})</h2>

      <Message type="success" text={success} />
      <Message type="error" text={error} />

      {events.length === 0 ? (
        <p className="hint">Crée d'abord un événement pour pouvoir ajouter un atelier.</p>
      ) : (
        <WorkshopForm
          key={editingWorkshop ? editingWorkshop._id : 'new'}
          initialWorkshop={editingWorkshop}
          events={events}
          onSubmit={handleSubmit}
          onCancel={editingWorkshop ? () => setEditingWorkshop(null) : null}
        />
      )}

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Description</th>
              <th>Événement</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {workshops.map((workshop) => (
              <tr key={workshop._id}>
                <td>{workshop.title}</td>
                <td>{workshop.description}</td>
                {/* workshop.event est rempli grâce à populate() */}
                <td>{workshop.event?.title}</td>
                <td>
                  <div className="table-actions">
                    <button type="button" className="btn-small" onClick={() => setEditingWorkshop(workshop)}>Modifier</button>
                    <button type="button" className="btn-small btn-danger" onClick={() => handleDelete(workshop)}>Supprimer</button>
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
