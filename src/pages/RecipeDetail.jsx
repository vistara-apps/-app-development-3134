import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Heart, Lock, Star } from 'lucide-react';
import { mockRecipes } from '../data/recipes';
import { useAuth } from '../contexts/AuthContext';
import { usePaymentContext } from '../hooks/usePaymentContext';

const RecipeDetail = () => {
  const { id } = useParams();
  const { user, addToFavorites, removeFromFavorites } = useAuth();
  const { createSession } = usePaymentContext();
  const [paymentLoading, setPaimentLoading] = useState(false);
  const [hasAccess, setHasAccess] = useState(false);
  
  const recipe = mockRecipes.find(r => r.id === parseInt(id));
  
  if (!recipe) {
    return <Navigate to="/recipes" replace />;
  }

  const isFavorited = user?.favorites?.includes(recipe.id);
  const isPremiumLocked = recipe.isPremium && user?.subscription_status !== 'premium' && !hasAccess;

  const handleFavoriteClick = () => {
    if (!user) return;
    
    if (isFavorited) {
      removeFromFavorites(recipe.id);
    } else {
      addToFavorites(recipe.id);
    }
  };

  const handlePremiumAccess = async () => {
    setPaimentLoading(true);
    try {
      await createSession();
      setHasAccess(true);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setPaimentLoading(false);
    }
  };

  return (
    <div className="container">
      <div style={{ padding: '2rem 0', maxWidth: '800px', margin: '0 auto' }}>
        <div className="vintage-card fade-in">
          <div style={{ position: 'relative', marginBottom: '2rem' }}>
            <img 
              src={recipe.illustration} 
              alt={recipe.name}
              style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '8px' }}
            />
            
            {user && (
              <button
                onClick={handleFavoriteClick}
                style={{
                  position: 'absolute',
                  top: '15px',
                  right: '15px',
                  background: 'rgba(255, 255, 255, 0.9)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '50px',
                  height: '50px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}
              >
                <Heart
                  size={24}
                  fill={isFavorited ? '#e74c3c' : 'none'}
                  color={isFavorited ? '#e74c3c' : '#666'}
                />
              </button>
            )}
          </div>
          
          <div className="recipe-era" style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>
            {recipe.era} • {recipe.cuisine}
          </div>
          
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#2c1810' }}>
            {recipe.name}
          </h1>
          
          <p style={{ fontSize: '1.2rem', color: '#5c4a3a', lineHeight: 1.6, marginBottom: '2rem' }}>
            {recipe.description}
          </p>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Star fill="#ffd700" color="#ffd700" size={20} />
              <span style={{ fontSize: '1.1rem', fontWeight: '600' }}>{recipe.rating}</span>
            </div>
            
            {recipe.isPremium && (
              <div style={{
                background: 'linear-gradient(135deg, #8b6914 0%, #daa520 100%)',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                fontSize: '0.9rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <Lock size={16} />
                Premium Recipe
              </div>
            )}
          </div>

          {isPremiumLocked ? (
            <div className="premium-overlay">
              <Lock size={48} color="white" style={{ marginBottom: '1rem' }} />
              <p className="premium-text">
                This is a premium recipe. Upgrade to access this exclusive content.
              </p>
              <button 
                className="vintage-button"
                onClick={handlePremiumAccess}
                disabled={paymentLoading}
              >
                {paymentLoading ? 'Processing...' : 'Pay $9.99 to Access'}
              </button>
            </div>
          ) : (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#8b6914' }}>Ingredients</h3>
                  <ul style={{ listStyle: 'none', padding: 0 }}>
                    {recipe.ingredients.map((ingredient, index) => (
                      <li key={index} style={{ 
                        padding: '0.5rem 0', 
                        borderBottom: '1px solid rgba(212, 196, 160, 0.3)',
                        fontSize: '1.1rem'
                      }}>
                        • {ingredient}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#8b6914' }}>Instructions</h3>
                  <ol style={{ padding: '0 0 0 1.5rem' }}>
                    {recipe.instructions.map((instruction, index) => (
                      <li key={index} style={{ 
                        marginBottom: '1rem',
                        fontSize: '1.1rem',
                        lineHeight: 1.6
                      }}>
                        {instruction}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;