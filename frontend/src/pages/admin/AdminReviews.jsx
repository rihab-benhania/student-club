import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Message from '../../components/Message';

export default function AdminReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    async function fetchReviews() {
      try {
        setLoading(true);
        // GET /api/reviews : user et event sont remplis grâce à populate()
        const res = await api.get('/reviews');
        setReviews(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de charger les avis.');
      } finally {
        setLoading(false);
      }
    }

    fetchReviews();
  }, []);

  // DELETE /api/reviews/:id (le backend autorise l'admin)
  const handleDelete = async (review) => {
    if (!window.confirm('Supprimer cet avis ?')) return;
    try {
      await api.delete(`/reviews/${review._id}`);
      setReviews(reviews.filter((r) => r._id !== review._id));
      setError('');
      setSuccess('Avis supprimé avec succès');
    } catch (err) {
      setSuccess('');
      setError(err.response?.data?.message || 'Erreur lors de la suppression.');
    }
  };

  if (loading) return <p className="loading">Chargement des avis...</p>;

  return (
    <div>
      <h2 className="page-title">Avis des membres ({reviews.length})</h2>

      <Message type="success" text={success} />
      <Message type="error" text={error} />

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Membre</th>
              <th>Événement</th>
              <th>Note</th>
              <th>Commentaire</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviews.map((review) => (
              <tr key={review._id}>
                <td>{review.user?.name}</td>
                <td>
                  {review.event && <Link to={`/events/${review.event._id}`}>{review.event.title}</Link>}
                </td>
                <td className="stars">{'★'.repeat(review.rating)}</td>
                <td>{review.comment}</td>
                <td>
                  <button type="button" className="btn-small btn-danger" onClick={() => handleDelete(review)}>Supprimer</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
