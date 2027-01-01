import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';

// Petite fonction pour la classe du lien actif
const linkClass = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

export default function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Menu ouvert ou fermé sur téléphone
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    setMenuOpen(false);
    navigate('/login');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          🎓 Student Club
        </Link>

        <button
          type="button"
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <nav className={menuOpen ? 'navbar-links open' : 'navbar-links'} onClick={closeMenu}>
          {/* Visiteur non connecté */}
          {!user && (
            <>
              {/* L'attribut "end" sur "/" evite qu'Accueil reste actif sur les autres pages */}
              <NavLink to="/" end className={linkClass}>Accueil</NavLink>
              <NavLink to="/a-propos" className={linkClass}>Le club</NavLink>
              <NavLink to="/login" className={linkClass}>Connexion</NavLink>
              <NavLink to="/register" className={linkClass}>Inscription</NavLink>
            </>
          )}

          {/* Étudiant connecté */}
          {user && user.role === 'student' && (
            <>
              <NavLink to="/dashboard" className={linkClass}>Tableau de bord</NavLink>
              <NavLink to="/events" end className={linkClass}>Événements</NavLink>
              <NavLink to="/my-events" className={linkClass}>Mes événements</NavLink>
              <NavLink to="/workshops" className={linkClass}>Ateliers</NavLink>
              <NavLink to="/my-membership" className={linkClass}>Mon adhésion</NavLink>
            </>
          )}

          {/* Administrateur connecté */}
          {user && user.role === 'admin' && (
            <>
              <NavLink to="/dashboard" className={linkClass}>Tableau de bord</NavLink>
              <NavLink to="/admin/users" className={linkClass}>Membres</NavLink>
              <NavLink to="/admin/events" className={linkClass}>Événements</NavLink>
              <NavLink to="/admin/workshops" className={linkClass}>Ateliers</NavLink>
              <NavLink to="/admin/memberships" className={linkClass}>Adhésions</NavLink>
              <NavLink to="/admin/reviews" className={linkClass}>Avis</NavLink>
            </>
          )}

          {/* Partie commune à tous les utilisateurs connectés */}
          {user && (
            <>
              <NavLink to="/profile" className={linkClass}>👤 {user.name}</NavLink>
              <button type="button" className="btn-logout" onClick={handleLogout}>
                Déconnexion
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
