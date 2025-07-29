import React, { useState, useMemo } from 'react';
import { mockRecipes } from '../data/recipes';
import RecipeCard from '../components/RecipeCard';
import RecipeFilters from '../components/RecipeFilters';

const Recipes = () => {
  const [filters, setFilters] = useState({
    era: 'All Eras',
    cuisine: 'All Cuisines',
    search: ''
  });

  const filteredRecipes = useMemo(() => {
    return mockRecipes.filter(recipe => {
      const matchesEra = filters.era === 'All Eras' || recipe.era === filters.era;
      const matchesCuisine = filters.cuisine === 'All Cuisines' || recipe.cuisine === filters.cuisine;
      const matchesSearch = recipe.name.toLowerCase().includes(filters.search.toLowerCase()) ||
                           recipe.description.toLowerCase().includes(filters.search.toLowerCase());
      
      return matchesEra && matchesCuisine && matchesSearch;
    });
  }, [filters]);

  return (
    <div className="container">
      <section style={{ padding: '2rem 0' }}>
        <h1 className="vintage-title" style={{ textAlign: 'center' }}>Recipe Collection</h1>
        <p className="vintage-subtitle" style={{ textAlign: 'center' }}>
          Discover authentic recipes from across the ages
        </p>

        <RecipeFilters filters={filters} onFilterChange={setFilters} />

        <div style={{ marginBottom: '2rem', textAlign: 'center', color: '#666' }}>
          Showing {filteredRecipes.length} recipe{filteredRecipes.length !== 1 ? 's' : ''}
        </div>

        <div className="recipe-grid">
          {filteredRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: '#666' }}>
            <h3>No recipes found</h3>
            <p>Try adjusting your filters to see more recipes.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Recipes;