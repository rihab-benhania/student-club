import React from 'react';

export default function APropos() {
  return (
    <div className="page-box">
      <h2 className="page-title">À propos du Student Club</h2>
      <p className="text">
        Le <strong>Student Club</strong> rassemble les étudiants autour de projets, d'événements
        et d'ateliers. Cette application permet de gérer la vie du club en ligne.
      </p>

      <h3 className="section-title">Ce que tu peux faire</h3>
      <ul className="list">
        <li>Consulter les événements du club et leurs participants.</li>
        <li>T'inscrire ou te désinscrire d'un événement.</li>
        <li>Découvrir les ateliers proposés pendant les événements.</li>
        <li>Consulter ta carte d'adhésion.</li>
        <li>Donner ton avis sur les événements auxquels tu as participé.</li>
      </ul>

      <h3 className="section-title">Deux rôles</h3>
      <ul className="list">
        <li><strong>Étudiant</strong> : consulte, s'inscrit et donne des avis.</li>
        <li><strong>Administrateur</strong> : gère les membres, les adhésions, les événements et les ateliers.</li>
      </ul>

      <h3 className="section-title">Technologies</h3>
      <p className="text">
        Application MERN : <strong>MongoDB</strong>, <strong>Express</strong>,
        <strong> React</strong> (Vite, React Router, Redux Toolkit, Axios) et <strong>Node.js</strong>,
        sécurisée par <strong>JWT</strong>.
      </p>
    </div>
  );
}
