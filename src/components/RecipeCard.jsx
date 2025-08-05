import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Lock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const RecipeCard = ({ recipe }) => {
  const { user, addToFavorites, removeFromFavorites } = useAuth();
  
  const isFavorited = user?.favorites?.includes(recipe.id);
  const isPremiumLocked = recipe.isPremium && user?.subscription_status !== 'premium';

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) return;
    
    if (isFavorited) {
      removeFromFavorites(recipe.id);
    } else {
      addToFavorites(recipe.id);
    }
  };

  return (
    <Link 
      to={`/recipe/${recipe.id}`} 
      className="recipe-card fade-in"
      aria-label={`View recipe for ${recipe.name} from ${recipe.era}`}
    >
      <div style={{ position: 'relative' }}>
        <img 
          src={recipe.illustration} 
          alt={`Vintage illustration of ${recipe.name}`}
          className="recipe-image"
          loading="lazy"
        />
        
        {user && (
          <button
            onClick={handleFavoriteClick}
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              background: 'rgba(255, 255, 255, 0.9)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            aria-label={isFavorited ? `Remove ${recipe.name} from favorites` : `Add ${recipe.name} to favorites`}
            title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart
              size={20}
              fill={isFavorited ? '#e74c3c' : 'none'}
              color={isFavorited ? '#e74c3c' : '#666'}
              aria-hidden="true"
            />
          </button>
        )}
        
        {isPremiumLocked && (
          <div style={{
            position: 'absolute',
            top: '10px',
            left: '10px',
            background: '#8b6914',
            color: 'white',
            padding: '0.3rem 0.6rem',
            borderRadius: '15px',
            fontSize: '0.8rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem'
          }}>
            <Lock size={12} />
            Premium
          </div>
        )}
      </div>
      
      <div className="recipe-content">
        <div className="recipe-era">{recipe.era}</div>
        <h3 className="recipe-title">{recipe.name}</h3>
        <p className="recipe-description">{recipe.description}</p>
        
        <div className="recipe-meta">
          <span>{recipe.cuisine}</span>
          <span>⭐ {recipe.rating}</span>
        </div>
      </div>
    </Link>
  );
};

export default RecipeCard;
