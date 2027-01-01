import React, { useState, useEffect } from 'react';
import api from '../services/api';
import Message from '../components/Message';

export default function MyMembership() {
  const [membership, setMembership] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchMembership() {
      try {
        setLoading(true);
        // GET /api/memberships/my-membership
        const res = await api.get('/memberships/my-membership');
        setMembership(res.data);
      } catch (err) {
        // 404 = pas encore d'adhésion (ce n'est pas une vraie erreur)
        if (err.response?.status === 404) {
          setMembership(null);
        } else {
          setError(err.response?.data?.message || "Impossible de charger l'adhésion.");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchMembership();
  }, []);

  if (loading) return <p className="loading">Chargement...</p>;

  return (
    <div>
      <h2 className="page-title">Mon adhésion</h2>
      <Message type="error" text={error} />

      {membership ? (
        <div className="member-card">
          <p className="member-card-club">🎓 Student Club</p>
          <p className="member-card-number">{membership.membershipNumber}</p>
          {/* membership.user est rempli grâce à populate() */}
          <p className="member-card-name">{membership.user.name}</p>
          <p>{membership.user.email}</p>
          <p>Membre depuis le {new Date(membership.joinDate).toLocaleDateString('fr-FR')}</p>
        </div>
      ) : (
        !error && (
          <div className="page-box">
            <p className="text">
              Tu n'as pas encore de carte d'adhésion. Contacte un administrateur du club pour l'obtenir.
            </p>
          </div>
        )
      )}
    </div>
  );
}
