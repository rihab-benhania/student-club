import React from 'react';
import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Pages publiques
import Accueil from './pages/Accueil';
import APropos from './pages/APropos';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';

// Pages pour tout utilisateur connecté
import Dashboard from './pages/Dashboard';
import Events from './pages/Events';
import EventDetail from './pages/EventDetail';
import MyEvents from './pages/MyEvents';
import Workshops from './pages/Workshops';
import MyMembership from './pages/MyMembership';
import Profile from './pages/Profile';

// Pages réservées à l'administrateur
import AdminUsers from './pages/admin/AdminUsers';
import AdminUserDetail from './pages/admin/AdminUserDetail';
import AdminEvents from './pages/admin/AdminEvents';
import AdminWorkshops from './pages/admin/AdminWorkshops';
import AdminMemberships from './pages/admin/AdminMemberships';
import AdminReviews from './pages/admin/AdminReviews';

export default function App() {
  return (
    <Routes>
      {/* Sans cette route parente, il faudrait copier-coller <Navbar /> dans chaque page ! */}
      <Route path="/" element={<RootLayout />}>
        {/* Routes publiques */}
        <Route index element={<Accueil />} />
        <Route path="a-propos" element={<APropos />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />

        {/* Routes protégées : il faut être connecté */}
        <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="events" element={<ProtectedRoute><Events /></ProtectedRoute>} />
        <Route path="events/:id" element={<ProtectedRoute><EventDetail /></ProtectedRoute>} />
        <Route path="my-events" element={<ProtectedRoute><MyEvents /></ProtectedRoute>} />
        <Route path="workshops" element={<ProtectedRoute><Workshops /></ProtectedRoute>} />
        <Route path="my-membership" element={<ProtectedRoute><MyMembership /></ProtectedRoute>} />
        <Route path="profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

        {/* Routes admin : il faut être connecté ET avoir le rôle admin */}
        <Route path="admin/users" element={<ProtectedRoute adminOnly><AdminUsers /></ProtectedRoute>} />
        <Route path="admin/users/:id" element={<ProtectedRoute adminOnly><AdminUserDetail /></ProtectedRoute>} />
        <Route path="admin/events" element={<ProtectedRoute adminOnly><AdminEvents /></ProtectedRoute>} />
        <Route path="admin/workshops" element={<ProtectedRoute adminOnly><AdminWorkshops /></ProtectedRoute>} />
        <Route path="admin/memberships" element={<ProtectedRoute adminOnly><AdminMemberships /></ProtectedRoute>} />
        <Route path="admin/reviews" element={<ProtectedRoute adminOnly><AdminReviews /></ProtectedRoute>} />

        {/* Toute autre URL : page 404 */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
