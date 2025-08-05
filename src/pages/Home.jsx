import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="container">
      <section style={{ textAlign: 'center', padding: '4rem 0', minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <h1 className="vintage-title">Vintage Recipe Vault</h1>
        <p className="vintage-subtitle">Rediscover lost culinary treasures through authenticated, illustrated vintage recipes</p>
        
        <div className="vintage-card fade-in" style={{ maxWidth: '800px', margin: '2rem auto', textAlign: 'left' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>Welcome to a Culinary Journey Through Time</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginBottom: '2rem' }}>
            <div>
              <h3 style={{ color: '#8b6914', marginBottom: '1rem' }}>📚 Rare Recipe Collection</h3>
              <p>Access a comprehensive database of hard-to-find historical recipes spanning different cuisines and eras, all carefully curated and authenticated by experts.</p>
            </div>
            
            <div>
              <h3 style={{ color: '#8b6914', marginBottom: '1rem' }}>✨ Expert Authentication</h3>
              <p>Every recipe is verified by our panel of culinary historians to ensure authenticity and accuracy to their historical origins.</p>
            </div>
            
            <div>
              <h3 style={{ color: '#8b6914', marginBottom: '1rem' }}>🎨 Beautiful Illustrations</h3>
              <p>Each recipe features hand-drawn illustrations that capture the vintage aesthetic and help you visualize the finished dishes.</p>
            </div>
            
            <div>
              <h3 style={{ color: '#8b6914', marginBottom: '1rem' }}>📱 Nostalgic Experience</h3>
              <p>Our vintage-styled interface provides an authentic and immersive experience that transports you back in time.</p>
            </div>
          </div>
          
          <div style={{ textAlign: 'center' }}>
            {user ? (
              <Link to="/recipes" className="vintage-button">
                Explore Recipes
              </Link>
            ) : (
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/register" className="vintage-button">
                  Start Your Journey
                </Link>
                <Link to="/login" className="vintage-button secondary">
                  Welcome Back
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="vintage-card fade-in" style={{ maxWidth: '600px', margin: '2rem auto', backgroundColor: 'rgba(139, 105, 20, 0.1)', animationDelay: '0.3s' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '1rem' }}>Premium Features</h3>
          <p style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            Unlock exclusive content with our premium subscription for just $9.99/month
          </p>
          
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(139, 105, 20, 0.2)' }}>
              ✅ Access to rare medieval and colonial recipes
            </li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(139, 105, 20, 0.2)' }}>
              ✅ High-resolution recipe illustrations
            </li>
            <li style={{ padding: '0.5rem 0', borderBottom: '1px solid rgba(139, 105, 20, 0.2)' }}>
              ✅ Historical context and cooking tips
            </li>
            <li style={{ padding: '0.5rem 0' }}>
              ✅ Early access to new recipe collections
            </li>
          </ul>
          
          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <Link to="/subscription" className="vintage-button">
              Upgrade to Premium
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
