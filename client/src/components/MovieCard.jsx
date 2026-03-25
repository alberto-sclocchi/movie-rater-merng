import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation } from '@apollo/client';
import { REMOVE_MOVIE, UPDATE_RATING } from '../graphql/mutations';
import { GET_MOVIES } from '../graphql/queries';
import { useAuth } from '../context/AuthContext';

export default function MovieCard({ movie, index }) {
  const { user } = useAuth();
  const [editingRating, setEditingRating] = useState(false);
  const [ratingInput, setRatingInput] = useState(movie.rating || 0);

  const [removeMovie] = useMutation(REMOVE_MOVIE, {
    refetchQueries: [{ query: GET_MOVIES, variables: { userId: user?.id } }],
  });

  const [updateRating] = useMutation(UPDATE_RATING);

  function handleRatingSubmit(e) {
    e.preventDefault();
    updateRating({ variables: { id: movie.id, rating: parseFloat(ratingInput) } });
    setEditingRating(false);
  }

  const badgeColor =
    index === 0 ? 'gold'
    : index === 1 ? 'silver'
    : index === 2 ? '#cd7f32'
    : 'rgb(220, 38, 38)';

  return (
    <div className="movie-card">
      <div className="movie-card-header">
        <span className="rank-badge" style={{ backgroundColor: badgeColor }}>
          {index + 1}
        </span>
        <div className="movie-card-actions">
          <Link to={`/movie/${movie.id}`} className="btn-info">i</Link>
          <button
            className="btn-remove"
            onClick={() => removeMovie({ variables: { id: movie.id } })}
          >
            −
          </button>
        </div>
      </div>

      {movie.verticalPoster && (
        <img src={movie.verticalPoster} alt={`${movie.title} poster`} className="movie-card-poster" />
      )}

      <h3 className="movie-card-title">
        {movie.title} {movie.releaseYear ? `(${movie.releaseYear})` : ''}
      </h3>

      <div className="movie-card-rating" onClick={() => setEditingRating(true)}>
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
          <span>{movie.rating ?? 0} / 10</span>
        )}
      </div>
    </div>
  );
}
