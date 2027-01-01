import React from 'react';

// Affiche un message de succès ou d'erreur
// type = 'success' ou 'error'
export default function Message({ type = 'error', text }) {
  // Rien à afficher si le texte est vide
  if (!text) return null;

  return <p className={`message message-${type}`}>{text}</p>;
}
