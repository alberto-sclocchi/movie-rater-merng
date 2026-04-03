import { useState, useRef, useMemo } from 'react';
import { useMutation } from '@apollo/client';
import { ADD_MOVIE } from '../graphql/mutations';
import { GET_MOVIES } from '../graphql/queries';
import { useAuth } from '../context/AuthContext';
import MoviesSearchService from '../services/MoviesSearchService';

export default function SearchBar() {
  const { user } = useAuth();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const debounceRef = useRef(null);
  const searchService = useMemo(() => new MoviesSearchService(), []);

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
      const data = await searchService.searchMovies({ title: val });
      setResults(Array.isArray(data) ? data.slice(0, 8) : []);
      setOpen(true);
    }, 800);
  }

  function handleAdd(film) {
    addMovie({
      variables: {
        movieId: film.id,
        title: film.title,
        releaseYear: film.releaseYear ?? null,
        overview: film.overview ?? null,
        verticalPoster: film.imageSet?.verticalPoster?.w360 ?? null,
        cast: film.cast ?? [],
        directors: film.directors ?? [],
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
              {film.imageSet?.verticalPoster?.w360 && (
                <img
                  src={film.imageSet.verticalPoster.w360}
                  alt={film.title}
                />
              )}
              <div className="search-result-info">
                <span className="search-result-title">{film.title}</span>
                {film.releaseYear && (
                  <span className="search-result-year">{film.releaseYear}</span>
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
