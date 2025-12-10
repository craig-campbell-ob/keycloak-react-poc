import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const { isAuthenticated, user, login, logout } = useAuth();

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <Link to="/">Keycloak React POC</Link>
        </div>
        
        <nav className="nav">
          <Link to="/" className="nav-link">Home</Link>
          {isAuthenticated && (
            <Link to="/profile" className="nav-link">Profile</Link>
          )}
        </nav>

        <div className="auth-section">
          {isAuthenticated ? (
            <div className="user-info">
              <span className="welcome">Welcome, {user?.preferred_username || user?.name}</span>
              <button onClick={logout} className="logout-btn">
                Logout
              </button>
            </div>
          ) : (
            <button onClick={login} className="login-btn">
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
