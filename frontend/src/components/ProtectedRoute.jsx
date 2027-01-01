import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// adminOnly = true : la page est réservée à l'administrateur
export default function ProtectedRoute({ children, adminOnly = false }) {
  const user = useSelector((state) => state.auth.user);

  // Pas connecté : retour à la page de connexion
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Connecté mais pas admin : retour au tableau de bord
  if (adminOnly && user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
