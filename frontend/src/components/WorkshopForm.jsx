import React, { useState } from 'react';

// Formulaire réutilisable : création ET modification d'un atelier
// events : la liste des événements pour le menu déroulant
export default function WorkshopForm({ initialWorkshop, events, onSubmit, onCancel }) {
  const [title, setTitle] = useState(initialWorkshop?.title || '');
  const [description, setDescription] = useState(initialWorkshop?.description || '');
  // workshop.event est un objet (populate), on garde seulement son _id
  const [eventId, setEventId] = useState(initialWorkshop?.event?._id || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Le backend attend le champ "event" avec l'id de l'événement
    onSubmit({ title, description, event: eventId });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3 className="form-title">{initialWorkshop ? "Modifier l'atelier" : 'Nouvel atelier'}</h3>

      <label>Titre *</label>
      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />

      <label>Description</label>
      <textarea rows="3" value={description} onChange={(e) => setDescription(e.target.value)} />

      <label>Événement *</label>
      <select value={eventId} onChange={(e) => setEventId(e.target.value)} required>
        <option value="">-- Choisir un événement --</option>
        {events.map((event) => (
          <option key={event._id} value={event._id}>{event.title}</option>
        ))}
      </select>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {initialWorkshop ? 'Enregistrer' : 'Ajouter'}
        </button>
        {onCancel && (
          <button type="button" className="btn-secondary" onClick={onCancel}>Annuler</button>
        )}
      </div>
    </form>
  );
}
