import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NotFound() {
  // Récupère la fonction navigate fournie par React Router
  const navigate = useNavigate();

  return (
    <div className="not-found">
      <h1 className="not-found-code">404</h1>
      <h2 className="page-title">Page non trouvée</h2>
      <p className="text">L&apos;adresse demandée n&apos;existe pas ou a été déplacée.</p>

      <div className="form-actions center">
        {/*  Recule d'une entrée dans l'historique du navigateur en SPA */}
        <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>
          &larr; Page précédente
        </button>
        <Link to="/" className="btn-primary">Retour à l&apos;accueil</Link>
      </div>
    </div>
  );
}
