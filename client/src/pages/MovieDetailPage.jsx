import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_MOVIE } from '../graphql/queries';
import { ADD_REVIEW, UPDATE_RATING } from '../graphql/mutations';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

export default function MovieDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const [reviewForm, setReviewForm] = useState({ body: '', rating: '' });
  const [editingRating, setEditingRating] = useState(false);
  const [ratingInput, setRatingInput] = useState('');

  const { data, loading, error } = useQuery(GET_MOVIE, { variables: { id } });

  const [addReview] = useMutation(ADD_REVIEW, {
    refetchQueries: [{ query: GET_MOVIE, variables: { id } }],
  });

  const [updateRating] = useMutation(UPDATE_RATING, {
    refetchQueries: [{ query: GET_MOVIE, variables: { id } }],
  });

  if (loading) return <LoadingSpinner />;
  if (error || !data?.getMovie) return <p className="error-message">Movie not found.</p>;

  const movie = data.getMovie;

  function handleReviewSubmit(e) {
    e.preventDefault();
    if (!reviewForm.body.trim() || !reviewForm.rating) return;
    addReview({
      variables: {
        movieId: id,
        body: reviewForm.body,
        rating: parseFloat(reviewForm.rating),
      },
    });
    setReviewForm({ body: '', rating: '' });
  }

  function handleRatingSubmit(e) {
    e.preventDefault();
    updateRating({ variables: { id, rating: parseFloat(ratingInput) } });
    setEditingRating(false);
  }

  return (
    <div className="detail-page">
      <Link to="/dashboard" className="btn-back">← Back</Link>

      <div className="detail-card">
        <div className="detail-main">
          {movie.verticalPoster && (
            <img src={movie.verticalPoster} alt={`${movie.title} poster`} className="detail-poster" />
          )}

          <div className="detail-info">
            <h1 className="detail-title">
              {movie.title} {movie.releaseYear ? `(${movie.releaseYear})` : ''}
            </h1>

            <div
              className="detail-rating"
              onClick={() => { setEditingRating(true); setRatingInput(movie.rating ?? 0); }}
            >
              {editingRating ? (
                <form onSubmit={handleRatingSubmit}>
                  <input
                    type="number"
                    min={0}
                    max={10}
                    step={0.1}
                    value={ratingInput}
                    onChange={(e) => setRatingInput(e.target.value)}
                    autoFocus
                    onBlur={handleRatingSubmit}
                    className="rating-input"
                  />
                </form>
              ) : (
                <span>My Rating: {movie.rating ?? 0} / 10</span>
              )}
            </div>

            {movie.overview && <p className="detail-overview">{movie.overview}</p>}

            <div className="detail-lists">
              {movie.cast?.length > 0 && (
                <div>
                  <h3>Cast</h3>
                  <ul>
                    {movie.cast.map((name, i) => <li key={i}>{name}</li>)}
                  </ul>
                </div>
              )}
              {movie.directors?.length > 0 && (
                <div>
                  <h3>Directors</h3>
                  <ul>
                    {movie.directors.map((name, i) => <li key={i}>{name}</li>)}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="reviews-section">
          <h2>Reviews</h2>

          {user && (
            <form onSubmit={handleReviewSubmit} className="review-form">
              <textarea
                placeholder="Write your review..."
                value={reviewForm.body}
                onChange={(e) => setReviewForm({ ...reviewForm, body: e.target.value })}
                required
              />
              <div className="review-form-footer">
                <input
                  type="number"
                  min={0}
                  max={10}
                  step={0.1}
                  placeholder="Rating (0–10)"
                  value={reviewForm.rating}
                  onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
                  required
                />
                <button type="submit" className="btn-primary">Post Review</button>
              </div>
            </form>
          )}

          <div className="review-list">
            {movie.reviews?.length === 0 ? (
              <p className="empty-state">No reviews yet. Be the first!</p>
            ) : (
              movie.reviews?.map((review) => (
                <div key={review.id} className="review-card">
                  <div className="review-header">
                    <span className="review-username">@{review.user.username}</span>
                    <span className="review-rating">{review.rating} / 10</span>
                  </div>
                  <p className="review-body">{review.body}</p>
                  <span className="review-date">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
