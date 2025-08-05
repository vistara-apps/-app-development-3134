import React from 'react';
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react';

const RecipeFilters = ({ filters, onFilterChange, filterOptions, onClearFilters }) => {
  const { eras, cuisines, sortOptions } = filterOptions;

  return (
    <div className="filters">
      <div className="filter-header">
        <h3 className="filter-title">
          <SlidersHorizontal size={20} aria-hidden="true" />
          Filter & Sort
        </h3>
      </div>
      
      <div className="filter-row">
        <div className="filter-group">
          <label className="filter-label" htmlFor="era-filter">Era</label>
          <select
            id="era-filter"
            className="vintage-input"
            value={filters.era}
            onChange={(e) => onFilterChange('era', e.target.value)}
            aria-label="Filter by historical era"
          >
            {eras.map(era => (
              <option key={era} value={era}>
                {era}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label" htmlFor="cuisine-filter">Cuisine</label>
          <select
            id="cuisine-filter"
            className="vintage-input"
            value={filters.cuisine}
            onChange={(e) => onFilterChange('cuisine', e.target.value)}
            aria-label="Filter by cuisine type"
          >
            {cuisines.map(cuisine => (
              <option key={cuisine} value={cuisine}>
                {cuisine}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label" htmlFor="sort-filter">
            <ArrowUpDown size={16} aria-hidden="true" />
            Sort By
          </label>
          <select
            id="sort-filter"
            className="vintage-input"
            value={filters.sortBy}
            onChange={(e) => onFilterChange('sortBy', e.target.value)}
            aria-label="Sort recipes by"
          >
            {sortOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label className="filter-label" htmlFor="sort-order">Order</label>
          <select
            id="sort-order"
            className="vintage-input"
            value={filters.sortOrder}
            onChange={(e) => onFilterChange('sortOrder', e.target.value)}
            aria-label="Sort order"
          >
            <option value="asc">A-Z / Low-High</option>
            <option value="desc">Z-A / High-Low</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default RecipeFilters;
