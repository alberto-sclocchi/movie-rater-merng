import './App.css';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import NavBar from './components/NavBar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';
import MovieDetailPage from './pages/MovieDetailPage';
import ReelBotPage from './pages/ReelBotPage';

function App() {
  return (
    <AuthProvider>
      <div className="app">
        <NavBar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/movie/:id" element={<MovieDetailPage />} />
            <Route path="/reelbot" element={<ReelBotPage />} />
          </Routes>
        </main>
      </div>
    </AuthProvider>
  );
}

export default App;
