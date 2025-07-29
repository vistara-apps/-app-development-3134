import React from 'react';
import { Link } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAuth } from '../contexts/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            Vintage Recipe Vault
          </Link>
          
          <nav className="nav">
            <Link to="/recipes" className="nav-link">Recipes</Link>
            
            {user ? (
              <>
                <Link to="/profile" className="nav-link">
                  {user.name}
                  {user.subscription_status === 'premium' && (
                    <span className="premium-badge">Premium</span>
                  )}
                </Link>
                <button 
                  onClick={logout}
                  className="vintage-button secondary"
                  style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link">Login</Link>
                <Link to="/register" className="vintage-button" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                  Register
                </Link>
              </>
            )}
            
            <ConnectButton />
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;