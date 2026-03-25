import { useState, useRef } from 'react';
import { useMutation } from '@apollo/client';
import { ADD_MOVIE } from '../graphql/mutations';
import { GET_MOVIES } from '../graphql/queries';
import { useAuth } from '../context/AuthContext';

const TMDB_API_KEY = process.env.REACT_APP_TMDB_API_KEY;

export default function SearchBar() {
  const { user } = useAuth();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const debounceRef = useRef(null);

  const [addMovie] = useMutation(ADD_MOVIE, {
    refetchQueries: [{ query: GET_MOVIES, variables: { userId: user?.id } }],
  });

  function handleSearch(e) {
    const val = e.target.value;
    setQuery(val);
    clearTimeout(debounceRef.current);

    if (!val.trim()) {
      setResults([]);
      setOpen(false);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      try {
        const res = await fetch(
          `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(val)}`
        );
        const data = await res.json();
        setResults(data.results?.slice(0, 8) || []);
        setOpen(true);
      } catch {
        setResults([]);
      }
    }, 400);
  }

  function handleAdd(film) {
    addMovie({
      variables: {
        movieId: String(film.id),
        title: film.title,
        releaseYear: film.release_date ? parseInt(film.release_date.split('-')[0]) : null,
        overview: film.overview,
        verticalPoster: film.poster_path
          ? `https://image.tmdb.org/t/p/w500${film.poster_path}`
          : null,
      },
    });
    setOpen(false);
    setQuery('');
    setResults([]);
  }

  return (
    <div className="search-section">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for a movie..."
          value={query}
          onChange={handleSearch}
          onFocus={() => results.length && setOpen(true)}
        />
      </div>

      {open && results.length > 0 && (
        <div className="search-results">
          {results.map((film) => (
            <div key={film.id} className="search-result-item">
              {film.poster_path && (
                <img
                  src={`https://image.tmdb.org/t/p/w92${film.poster_path}`}
                  alt={film.title}
                />
              )}
              <div className="search-result-info">
                <span className="search-result-title">{film.title}</span>
                {film.release_date && (
                  <span className="search-result-year">
                    {film.release_date.split('-')[0]}
                  </span>
                )}
              </div>
              <button className="btn-add" onClick={() => handleAdd(film)}>
                +
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
