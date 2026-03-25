import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { user } = useAuth();

  return (
    <div className="home-page">
      <div className="home-hero">
        <h1 className="home-title">ReelRater</h1>
        <p className="home-subtitle">
          Track the movies you love. Rate them your way.
        </p>
        {user ? (
          <Link to="/dashboard" className="btn-primary">
            Go to My List
          </Link>
        ) : (
          <div className="home-cta">
            <Link to="/signup" className="btn-primary">
              Get Started
            </Link>
            <Link to="/login" className="btn-secondary">
              Log In
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
