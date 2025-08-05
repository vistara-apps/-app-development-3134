import React from 'react';
import { mockRecipes } from '../data/recipes';
import RecipeCard from '../components/RecipeCard';
import RecipeFilters from '../components/RecipeFilters';
import LoadingSpinner from '../components/LoadingSpinner';
import SkeletonCard from '../components/SkeletonCard';
import EmptyState from '../components/EmptyState';
import SearchAutocomplete from '../components/SearchAutocomplete';
import { useRecipeSearch } from '../hooks/useRecipeSearch';

const Recipes = () => {
  const {
    filters,
    filteredRecipes,
    filterOptions,
    searchSuggestions,
    isLoading,
    updateFilter,
    clearFilters
  } = useRecipeSearch(mockRecipes);

  return (
    <div className="container">
      <section style={{ padding: '2rem 0' }}>
        <h1 className="vintage-title" style={{ textAlign: 'center' }}>Recipe Collection</h1>
        <p className="vintage-subtitle" style={{ textAlign: 'center' }}>
          Discover authentic recipes from across the ages
        </p>

        <div style={{ marginBottom: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
          <SearchAutocomplete
            value={filters.search}
            onChange={(value) => updateFilter('search', value)}
            suggestions={searchSuggestions}
            placeholder="Search recipes, ingredients..."
          />
        </div>

        <RecipeFilters 
          filters={filters} 
          onFilterChange={updateFilter}
          filterOptions={filterOptions}
          onClearFilters={clearFilters}
        />

        <div style={{ marginBottom: '2rem', textAlign: 'center', color: '#666', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <span>
            Showing {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? 's' : ''}
          </span>
          {(filters.search || filters.era !== 'All Eras' || filters.cuisine !== 'All Cuisines') && (
            <button 
              onClick={clearFilters}
              className="vintage-button secondary"
              style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
            >
              Clear Filters
            </button>
          )}
        </div>

        {isLoading ? (
          <div className="recipe-grid">
            {Array.from({ length: 6 }, (_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredRecipes.length > 0 ? (
          <div className="recipe-grid">
            {filteredRecipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <EmptyState 
            type="search"
            actionText="Clear Filters"
            onAction={clearFilters}
          />
        )}
      </section>
    </div>
  );
};

export default Recipes;
