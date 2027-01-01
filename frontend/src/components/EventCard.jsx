import React from 'react';
import { Link } from 'react-router-dom';

// Carte réutilisable pour afficher un événement (pages Events et MyEvents)
// children : boutons supplémentaires (ex : se désinscrire)
export default function EventCard({ event, isRegistered, children }) {
  return (
    <div className="card">
      <div>
        <div className="card-top">
          <span className="badge">{new Date(event.date).toLocaleDateString('fr-FR')}</span>
          {isRegistered && <span className="badge badge-success">Inscrit</span>}
        </div>
        <h3 className="card-title">{event.title}</h3>
        <p className="card-text">{event.description || 'Pas de description'}</p>
        <p className="card-info">📍 {event.location}</p>
        <p className="card-info">👥 {event.participants.length} participant(s)</p>
      </div>

      <div className="card-actions">
        <Link to={`/events/${event._id}`} className="btn-secondary">Voir le détail →</Link>
        {children}
      </div>
    </div>
  );
}
