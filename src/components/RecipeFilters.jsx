import React from 'react';

const RecipeFilters = ({ filters, onFilterChange }) => {
  const eras = [
    'All Eras',
    'Medieval Period (1200s)',
    'Colonial America (1750s)',
    'Victorian Era (1850s)',
    'Edwardian Era (1900s)',
    '1920s Jazz Age',
    'Great Depression (1930s)'
  ];

  const cuisines = [
    'All Cuisines',
    'American',
    'British',
    'European'
  ];

  return (
    <div className="filters">
      <h3 className="filter-title">Filter Recipes</h3>
      <div className="filter-row">
        <div className="filter-group">
          <label className="filter-label">Era</label>
          <select
            className="vintage-input"
            value={filters.era}
            onChange={(e) => onFilterChange({ ...filters, era: e.target.value })}
          >
            {eras.map(era => (
              <option key={era} value={era}>
                {era}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Cuisine</label>
          <select
            className="vintage-input"
            value={filters.cuisine}
            onChange={(e) => onFilterChange({ ...filters, cuisine: e.target.value })}
          >
            {cuisines.map(cuisine => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label">Search</label>
          <input
            type="text"
            className="vintage-input"
            placeholder="Search recipes..."
            value={filters.search}
            onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
          />
        </div>
      </div>
    </div>
  );
};

export default RecipeFilters;