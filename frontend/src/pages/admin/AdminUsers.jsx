import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Message from '../../components/Message';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);
        // GET /api/users (route admin : protect + adminOnly)
        const res = await api.get('/users');
        setUsers(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de charger les membres.');
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) return <p className="loading">Chargement des membres...</p>;

  return (
    <div>
      <h2 className="page-title">Gestion des membres ({users.length})</h2>
      <Message type="error" text={error} />

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Email</th>
              <th>Rôle</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <span className={user.role === 'admin' ? 'badge badge-admin' : 'badge'}>{user.role}</span>
                </td>
                <td>
                  <Link to={`/admin/users/${user._id}`} className="btn-small">Détails</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
