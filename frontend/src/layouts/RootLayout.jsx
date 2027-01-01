import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function RootLayout() {
  return (
    <div className="layout">
      {/* Ecrit une seule fois ici pour toutes les routes enfants */}
      <Navbar />
      <main className="container main-content">
        {/* React Router injecte ici la page qui correspond à l'URL */}
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
