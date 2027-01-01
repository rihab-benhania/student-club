import React from 'react';
import { Link } from 'react-router-dom';

// Carte réutilisable pour afficher un atelier
export default function WorkshopCard({ workshop }) {
  return (
    <div className="card">
      <div>
        <span className="badge">Atelier</span>
        <h3 className="card-title">{workshop.title}</h3>
        <p className="card-text">{workshop.description || 'Pas de description'}</p>
      </div>

      {/* workshop.event est un objet complet grâce à populate() dans le backend */}
      {workshop.event ? (
        <p className="card-info">
          Événement :{' '}
          <Link to={`/events/${workshop.event._id}`}>{workshop.event.title}</Link>
        </p>
      ) : (
        <p className="card-info">Événement supprimé</p>
      )}
    </div>
  );
}
