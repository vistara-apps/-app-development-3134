import React from 'react';
import { Search, Heart, ChefHat } from 'lucide-react';

const EmptyState = ({ type = 'search', title, description, actionText, onAction }) => {
  const getIcon = () => {
    switch (type) {
      case 'search':
        return <Search size={48} color="#8b6914" />;
      case 'favorites':
        return <Heart size={48} color="#8b6914" />;
      case 'recipes':
        return <ChefHat size={48} color="#8b6914" />;
      default:
        return <Search size={48} color="#8b6914" />;
    }
  };

  const getDefaultContent = () => {
    switch (type) {
      case 'search':
        return {
          title: 'No recipes found',
          description: 'Try adjusting your search terms or filters to discover more delicious vintage recipes.'
        };
      case 'favorites':
        return {
          title: 'No favorites yet',
          description: 'Start exploring our recipe collection and save your favorites by clicking the heart icon.'
        };
      case 'recipes':
        return {
          title: 'No recipes available',
          description: 'Check back soon for new vintage recipes to be added to our collection.'
        };
      default:
        return {
          title: 'Nothing to show',
          description: 'There\'s nothing here right now.'
        };
    }
  };

  const defaultContent = getDefaultContent();
  const finalTitle = title || defaultContent.title;
  const finalDescription = description || defaultContent.description;

  return (
    <div className="empty-state" role="status" aria-live="polite">
      <div className="vintage-card" style={{ textAlign: 'center', maxWidth: '500px', margin: '3rem auto' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          {getIcon()}
        </div>
        <h3 style={{ marginBottom: '1rem', color: '#2c1810' }}>{finalTitle}</h3>
        <p style={{ marginBottom: '2rem', color: '#666', lineHeight: '1.6' }}>
          {finalDescription}
        </p>
        {actionText && onAction && (
          <button 
            onClick={onAction} 
            className="vintage-button"
            aria-label={actionText}
          >
            {actionText}
          </button>
        )}
      </div>
    </div>
  );
};

export default EmptyState;
