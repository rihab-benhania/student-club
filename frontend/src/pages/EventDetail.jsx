import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';
import Message from '../components/Message';
import ReviewForm from '../components/ReviewForm';

export default function EventDetail() {
  // Récupère l'ID dynamique depuis l'URL (/events/:id)
  const { id } = useParams();
  const user = useSelector((state) => state.auth.user);

  const [event, setEvent] = useState(null);
  const [workshops, setWorkshops] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  // Id de l'avis en cours de modification (null = aucun)
  const [editingReviewId, setEditingReviewId] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError('');
        // L'événement, ses ateliers et ses avis
        const eventRes = await api.get(`/events/${id}`);
        const workshopsRes = await api.get(`/workshops?event=${id}`);
        const reviewsRes = await api.get(`/reviews?event=${id}`);
        setEvent(eventRes.data);
        setWorkshops(workshopsRes.data);
        setReviews(reviewsRes.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Impossible de charger cet événement.');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [id]);

  // Affiche un message de succès et efface l'erreur
  const showSuccess = (text) => {
    setError('');
    setSuccess(text);
  };

  const showError = (err) => {
    setSuccess('');
    setError(err.response?.data?.message || 'Une erreur est survenue.');
  };

  // POST /api/events/:id/register
  const handleRegister = async () => {
    try {
      const res = await api.post(`/events/${id}/register`);
      // Le backend renvoie { message, event } avec les participants à jour
      setEvent(res.data.event);
      showSuccess(res.data.message);
    } catch (err) {
      showError(err);
    }
  };

  // DELETE /api/events/:id/register
  const handleUnregister = async () => {
    try {
      const res = await api.delete(`/events/${id}/register`);
      setEvent(res.data.event);
      showSuccess(res.data.message);
    } catch (err) {
      showError(err);
    }
  };

  // POST /api/reviews
  const handleAddReview = async (reviewData) => {
    try {
      const res = await api.post('/reviews', { ...reviewData, event: id });
      setReviews([...reviews, res.data]);
      showSuccess('Merci pour ton avis !');
    } catch (err) {
      showError(err);
    }
  };

  // PUT /api/reviews/:id
  const handleUpdateReview = async (reviewData) => {
    try {
      const res = await api.put(`/reviews/${editingReviewId}`, reviewData);
      // On remplace l'ancien avis par le nouveau dans la liste
      setReviews(reviews.map((review) => (review._id === editingReviewId ? res.data : review)));
      setEditingReviewId(null);
      showSuccess('Avis modifié avec succès');
    } catch (err) {
      showError(err);
    }
  };

  // DELETE /api/reviews/:id
  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Supprimer cet avis ?')) return;
    try {
      await api.delete(`/reviews/${reviewId}`);
      setReviews(reviews.filter((review) => review._id !== reviewId));
      showSuccess('Avis supprimé avec succès');
    } catch (err) {
      showError(err);
    }
  };

  if (loading) return <p className="loading">Chargement...</p>;
  if (!event) return <Message type="error" text={error || 'Événement introuvable.'} />;

  // Est-ce que l'utilisateur connecté participe à cet événement ?
  const isRegistered = event.participants.some((participant) => participant._id === user.id);
  // Son propre avis (s'il existe)
  const myReview = reviews.find((review) => review.user?._id === user.id);

  return (
    <div className="detail">
      <Link to="/events" className="back-link">← Retour aux événements</Link>

      <div className="detail-header">
        <h2>{event.title}</h2>
        <p>📅 {new Date(event.date).toLocaleDateString('fr-FR')} · 📍 {event.location}</p>
      </div>

      <Message type="success" text={success} />
      <Message type="error" text={error} />

      <div className="detail-grid">
        <div className="page-box">
          <h3 className="section-title">Description</h3>
          <p className="text">{event.description || 'Pas de description'}</p>

          {/* Bouton différent selon l'inscription */}
          <div className="form-actions">
            {isRegistered ? (
              <button type="button" className="btn-secondary" onClick={handleUnregister}>
                Se désinscrire
              </button>
            ) : (
              <button type="button" className="btn-primary" onClick={handleRegister}>
                S'inscrire à l'événement
              </button>
            )}
          </div>

          <h3 className="section-title">Ateliers ({workshops.length})</h3>
          {workshops.length === 0 ? (
            <p className="empty">Aucun atelier pour cet événement.</p>
          ) : (
            <ul className="list">
              {workshops.map((workshop) => (
                <li key={workshop._id}>
                  <strong>{workshop.title}</strong> {workshop.description && `: ${workshop.description}`}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Relation Many-to-Many : la liste des participants (populate) */}
        <div className="page-box">
          <h3 className="section-title">Participants ({event.participants.length})</h3>
          {event.participants.length === 0 ? (
            <p className="empty">Aucun participant pour le moment.</p>
          ) : (
            <ul className="participant-list">
              {event.participants.map((participant) => (
                <li key={participant._id}>👤 {participant.name}</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="page-box">
        <h3 className="section-title">Avis des membres ({reviews.length})</h3>

        {/* Le backend accepte un avis seulement si on participe, et un seul par événement */}
        {isRegistered && !myReview && <ReviewForm onSubmit={handleAddReview} />}
        {!isRegistered && (
          <p className="hint">Inscris-toi à l'événement pour pouvoir donner ton avis.</p>
        )}

        {reviews.map((review) => (
          <div key={review._id} className="review">
            {editingReviewId === review._id ? (
              <ReviewForm
                initialReview={review}
                onSubmit={handleUpdateReview}
                onCancel={() => setEditingReviewId(null)}
              />
            ) : (
              <>
                <div className="review-header">
                  <strong>{review.user?.name}</strong>
                  <span className="stars">{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span>
                </div>
                <p className="text">{review.comment}</p>

                {/* L'auteur peut modifier ; l'auteur ou l'admin peut supprimer */}
                <div className="review-actions">
                  {review.user?._id === user.id && (
                    <button type="button" className="btn-small" onClick={() => setEditingReviewId(review._id)}>
                      Modifier
                    </button>
                  )}
                  {(review.user?._id === user.id || user.role === 'admin') && (
                    <button type="button" className="btn-small btn-danger" onClick={() => handleDeleteReview(review._id)}>
                      Supprimer
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
