import React from 'react';
import { Navigate, Link } from 'react-router-dom';
import { Heart, Crown } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { mockRecipes } from '../data/recipes';

const Profile = () => {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const favoriteRecipes = mockRecipes.filter(recipe => user.favorites.includes(recipe.id));

  return (
    <div className="container">
      <div style={{ padding: '2rem 0' }}>
        <div className="vintage-card fade-in" style={{ maxWidth: '800px', margin: '0 auto 2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #8b6914 0%, #daa520 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '2rem',
              fontWeight: 'bold'
            }}>
              {user.name.charAt(0).toUpperCase()}
            </div>
            
            <div>
              <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
                {user.name}
                {user.subscription_status === 'premium' && (
                  <Crown 
                    size={24} 
                    color="#daa520" 
                    fill="#daa520"
                    style={{ marginLeft: '0.5rem', display: 'inline' }}
                  />
                )}
              </h1>
              <p style={{ color: '#666' }}>{user.email}</p>
              <p style={{ 
                fontSize: '1.1rem',
                fontWeight: '600',
                color: user.subscription_status === 'premium' ? '#8b6914' : '#666'
              }}>
                {user.subscription_status === 'premium' ? 'Premium Member' : 'Free Member'}
              </p>
            </div>
          </div>

          {user.subscription_status === 'free' && (
            <div style={{
              background: 'linear-gradient(135deg, rgba(139, 105, 20, 0.1) 0%, rgba(218, 165, 32, 0.1) 100%)',
              border: '2px solid rgba(139, 105, 20, 0.3)',
              borderRadius: '8px',
              padding: '1.5rem',
              marginBottom: '2rem',
              textAlign: 'center'
            }}>
              <h3 style={{ marginBottom: '1rem' }}>Unlock Premium Features</h3>
              <p style={{ marginBottom: '1.5rem' }}>
                Get access to exclusive historical recipes, high-resolution illustrations, and expert cooking tips.
              </p>
              <Link to="/subscription" className="vintage-button">
                Upgrade to Premium - $9.99/month
              </Link>
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', textAlign: 'center' }}>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#8b6914' }}>
                {favoriteRecipes.length}
              </div>
              <div style={{ color: '#666' }}>Favorite Recipes</div>
            </div>
            
            <div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#8b6914' }}>
                {mockRecipes.length}
              </div>
              <div style={{ color: '#666' }}>Total Recipes</div>
            </div>
            
            <div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#8b6914' }}>
                {user.subscription_status === 'premium' ? mockRecipes.length : mockRecipes.filter(r => !r.isPremium).length}
              </div>
              <div style={{ color: '#666' }}>Available to You</div>
            </div>
          </div>
        </div>

        {favoriteRecipes.length > 0 && (
          <div className="vintage-card fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
              <Heart size={24} color="#e74c3c" fill="#e74c3c" />
              Your Favorite Recipes
            </h2>
            
            <div style={{ display: 'grid', gap: '1rem' }}>
              {favoriteRecipes.map(recipe => (
                <Link 
                  key={recipe.id}
                  to={`/recipe/${recipe.id}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '1rem',
                    border: '1px solid #d4c4a0',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    color: 'inherit',
                    transition: 'all 0.3s ease',
                    background: 'rgba(255, 255, 255, 0.5)'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateX(5px)';
                    e.target.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateX(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  <img 
                    src={recipe.illustration} 
                    alt={recipe.name}
                    style={{ 
                      width: '60px', 
                      height: '60px', 
                      objectFit: 'cover', 
                      borderRadius: '8px' 
                    }}
                  />
                  <div>
                    <h4 style={{ marginBottom: '0.3rem' }}>{recipe.name}</h4>
                    <p style={{ color: '#666', fontSize: '0.9rem' }}>{recipe.era}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {favoriteRecipes.length === 0 && (
          <div className="vintage-card fade-in" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <Heart size={48} color="#ccc" style={{ marginBottom: '1rem' }} />
            <h3 style={{ marginBottom: '1rem' }}>No Favorite Recipes Yet</h3>
            <p style={{ color: '#666', marginBottom: '2rem' }}>
              Start exploring our collection and add recipes to your favorites!
            </p>
            <Link to="/recipes" className="vintage-button">
              Browse Recipes
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;