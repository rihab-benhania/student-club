import React, { useState } from 'react';

// Formulaire réutilisable : ajouter ou modifier un avis
export default function ReviewForm({ initialReview, onSubmit, onCancel }) {
  const [rating, setRating] = useState(initialReview?.rating || 5);
  const [comment, setComment] = useState(initialReview?.comment || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Number() : la valeur d'un <select> est toujours une chaîne
    onSubmit({ rating: Number(rating), comment });
  };

  return (
    <form className="form form-small" onSubmit={handleSubmit}>
      <label>Note</label>
      <select value={rating} onChange={(e) => setRating(e.target.value)}>
        <option value="5">5 - Excellent</option>
        <option value="4">4 - Très bien</option>
        <option value="3">3 - Bien</option>
        <option value="2">2 - Moyen</option>
        <option value="1">1 - Décevant</option>
      </select>

      <label>Commentaire</label>
      <textarea
        rows="3"
        maxLength="500"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Partage ton expérience..."
      />

      <div className="form-actions">
        <button type="submit" className="btn-primary">
          {initialReview ? 'Enregistrer' : 'Publier mon avis'}
        </button>
        {onCancel && (
          <button type="button" className="btn-secondary" onClick={onCancel}>Annuler</button>
        )}
      </div>
    </form>
  );
}
