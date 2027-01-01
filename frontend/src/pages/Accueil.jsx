import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Accueil() {
  const user = useSelector((state) => state.auth.user);

  return (
    <div>
      {/* Section d'accueil avec le dégradé bordeaux / rose */}
      <section className="hero">
        <h1>Bienvenue au Student Club</h1>
        <p>
          Le club étudiant de l'École Polytechnique de Sousse : découvre nos événements,
          inscris-toi aux ateliers et partage ton avis avec les autres membres.
        </p>

        {/* Affichage conditionnel : les boutons changent si on est connecté */}
        <div className="hero-actions">
          {user ? (
            <Link to="/dashboard" className="btn-primary btn-light">Mon tableau de bord →</Link>
          ) : (
            <>
              <Link to="/register" className="btn-primary btn-light">Rejoindre le club →</Link>
              <Link to="/login" className="btn-outline">Se connecter</Link>
            </>
          )}
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <span className="feature-icon">📅</span>
          <h3>Événements</h3>
          <p>Hackathons, conférences, sorties : consulte le programme et inscris-toi en un clic.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🛠️</span>
          <h3>Ateliers</h3>
          <p>Chaque événement propose des ateliers pratiques pour apprendre ensemble.</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">⭐</span>
          <h3>Avis</h3>
          <p>Après un événement, donne une note et un commentaire pour aider le club.</p>
        </div>
      </section>
    </div>
  );
}
