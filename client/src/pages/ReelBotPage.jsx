import { useState } from 'react';
import { useQuery } from '@apollo/client';
import { useAuth } from '../context/AuthContext';
import { GET_MOVIES } from '../graphql/queries';
import {ReelBotService} from '../services/ReelBotService';
import styles from './ReelBotPage.module.css';
const service = new ReelBotService();

export default function ReelBotPage() {
  const { user } = useAuth();
  const { data, loading } = useQuery(GET_MOVIES, {
    variables: { userId: user?.id },
    skip: !user,
  });
  const [suggestion, setSuggestion] = useState(null);
  const [error, setError] = useState('');
  const [fetching, setFetching] = useState(false);


  const handleGetSuggestion = async () => {
    setFetching(true);
    try {
      console.log('Movies data:', data.getMovies);
      const suggestion = await service.getSuggestion(data?.getMovies);
      setSuggestion(suggestion);
    } catch (error) {
      setError(error.message);
    } finally {
      setFetching(false);
    }
  };

  return (
    <div className={styles['reelbot-page']}>
        <h1 className={styles['reelbot-title']}>
        🎬 ReelBot Movie Suggestion
        </h1>
        <div className={styles['reelbot-box']}>
        {error && (
            <p className={styles['error-message']}>
            {error}
            </p>
        )}
        {suggestion ? (
            <div className={styles['suggestion-box']}>
            <h2 style={{ fontSize: '1.2rem', marginBottom: 8 }}>ReelBot Suggests:</h2>
            <p style={{ fontWeight: 500 }}>{suggestion}</p>
            </div>
        ) : (
            <p style={{ color: '#888', fontStyle: 'italic' }}>
            Click below to get a movie suggestion based on your ratings!
            </p>
        )}
        </div>
        <button
        className={styles['reelbot-btn']}
        onClick={handleGetSuggestion}
        disabled={fetching || loading}
        >
        {fetching ? 'Thinking...' : 'Get Movie Suggestion'}
        </button>
    </div>
    );
}
