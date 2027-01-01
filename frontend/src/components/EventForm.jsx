import React, { useState } from 'react';

// Formulaire réutilisable : création ET modification d'un événement
// initialEvent : l'événement à modifier (ou rien pour une création)
export default function EventForm({ initialEvent, onSubmit, onCancel }) {
  // Formulaire contrôlé : chaque champ est lié à un état
  const [title, setTitle] = useState(initialEvent?.title || '');
  const [description, setDescription] = useState(initialEvent?.description || '');
  // Le champ <input type="date"> attend le format AAAA-MM-JJ
  const [date, setDate] = useState(initialEvent ? initialEvent.date.slice(0, 10) : '');
  const [location, setLocation] = useState(initialEvent?.location || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    // On envoie les champs attendus par le backend (eventModel)
    onSubmit({ title, description, date, location });
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3 className="form-title">{initialEvent ? "Modifier l'événement" : 'Nouvel événement'}</h3>

      <label>Titre *</label>
      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />

      <label>Description</label>
      <textarea rows="3" value={description} onChange={(e) => setDescription(e.target.value)} />

      <div className="form-row">
        <div>
          <label>Date *</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
        </div>
        <div>
          <label>Lieu *</label>
          <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} required />
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {initialEvent ? 'Enregistrer' : 'Ajouter'}
        </button>
        {onCancel && (
          <button type="button" className="btn-secondary" onClick={onCancel}>Annuler</button>
        )}
      </div>
    </form>
  );
}
