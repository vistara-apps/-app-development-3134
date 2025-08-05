import React from 'react';

const SkeletonCard = () => {
  return (
    <div className="recipe-card skeleton-card" aria-label="Loading recipe">
      <div className="skeleton-image"></div>
      <div className="recipe-content">
        <div className="skeleton-text skeleton-era"></div>
        <div className="skeleton-text skeleton-title"></div>
        <div className="skeleton-text skeleton-description"></div>
        <div className="skeleton-text skeleton-description short"></div>
        <div className="skeleton-meta">
          <div className="skeleton-text skeleton-meta-item"></div>
          <div className="skeleton-text skeleton-meta-item"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
