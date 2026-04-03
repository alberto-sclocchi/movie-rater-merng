import { useQuery } from '@apollo/client';
import { useNavigate } from 'react-router-dom';
import { use, useEffect } from 'react';
import { GET_MOVIES } from '../graphql/queries';
import { useAuth } from '../context/AuthContext';
import SearchBar from '../components/SearchBar';
import MovieCard from '../components/MovieCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { useState } from 'react';

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);

  const { data, loading, error } = useQuery(GET_MOVIES, {
    variables: { userId: user?.id },
    skip: !user,
  });

  useEffect(() => {
    if (!user) navigate('/login');
  }, [user, navigate]);

  useEffect(() => {
    if (data) {
      setMovies(data.getMovies);
    }
  }, [data]);

  useEffect(() => {
    if (data) {
      const sorted = [...data.getMovies].sort((a, b) => b.rating - a.rating);
      setMovies(sorted);
    }
  }, [data]);


  if (loading) return <LoadingSpinner />;
  if (error) return <p className="error-message">Error loading movies.</p>;

  return (
    <div className="dashboard">
      <SearchBar />
      <div className="movie-grid">
        {movies.length === 0 ? (
          <div className="empty-state">
            <p>No movies added yet.</p>
            <p>Search above to add your first film.</p>
          </div>
        ) : (
          movies.map((movie, i) => (
            <MovieCard key={movie.id} movie={movie} index={i} />
          ))
        )}
      </div>
    </div>
  );
}
