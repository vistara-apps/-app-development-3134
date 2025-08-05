import { useState, useMemo, useCallback } from 'react';

export const useRecipeSearch = (recipes) => {
  const [filters, setFilters] = useState({
    era: 'All Eras',
    cuisine: 'All Cuisines',
    search: '',
    sortBy: 'name',
    sortOrder: 'asc'
  });

  const [isLoading, setIsLoading] = useState(false);

  // Get unique values for filter options
  const filterOptions = useMemo(() => {
    const eras = [...new Set(recipes.map(recipe => recipe.era))].sort();
    const cuisines = [...new Set(recipes.map(recipe => recipe.cuisine))].sort();
    
    return {
      eras: ['All Eras', ...eras],
      cuisines: ['All Cuisines', ...cuisines],
      sortOptions: [
        { value: 'name', label: 'Name' },
        { value: 'era', label: 'Era' },
        { value: 'cuisine', label: 'Cuisine' },
        { value: 'rating', label: 'Rating' }
      ]
    };
  }, [recipes]);

  // Search suggestions based on current input
  const searchSuggestions = useMemo(() => {
    if (!filters.search || filters.search.length < 2) return [];
    
    const searchTerm = filters.search.toLowerCase();
    const suggestions = new Set();
    
    recipes.forEach(recipe => {
      // Add recipe names that match
      if (recipe.name.toLowerCase().includes(searchTerm)) {
        suggestions.add(recipe.name);
      }
      
      // Add ingredients that match
      if (recipe.ingredients) {
        recipe.ingredients.forEach(ingredient => {
          if (ingredient.toLowerCase().includes(searchTerm)) {
            suggestions.add(ingredient);
          }
        });
      }
    });
    
    return Array.from(suggestions).slice(0, 5);
  }, [recipes, filters.search]);

  // Filtered and sorted recipes
  const filteredRecipes = useMemo(() => {
    let filtered = recipes.filter(recipe => {
      const matchesEra = filters.era === 'All Eras' || recipe.era === filters.era;
      const matchesCuisine = filters.cuisine === 'All Cuisines' || recipe.cuisine === filters.cuisine;
      
      const searchTerm = filters.search.toLowerCase();
      const matchesSearch = !searchTerm || 
        recipe.name.toLowerCase().includes(searchTerm) ||
        recipe.description.toLowerCase().includes(searchTerm) ||
        (recipe.ingredients && recipe.ingredients.some(ing => 
          ing.toLowerCase().includes(searchTerm)
        ));
      
      return matchesEra && matchesCuisine && matchesSearch;
    });

    // Sort results
    filtered.sort((a, b) => {
      let aValue = a[filters.sortBy];
      let bValue = b[filters.sortBy];
      
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (filters.sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return filtered;
  }, [recipes, filters]);

  const updateFilter = useCallback((key, value) => {
    setIsLoading(true);
    setFilters(prev => ({ ...prev, [key]: value }));
    
    // Simulate loading delay for better UX
    setTimeout(() => setIsLoading(false), 300);
  }, []);

  const updateFilters = useCallback((newFilters) => {
    setIsLoading(true);
    setFilters(prev => ({ ...prev, ...newFilters }));
    
    setTimeout(() => setIsLoading(false), 300);
  }, []);

  const clearFilters = useCallback(() => {
    setFilters({
      era: 'All Eras',
      cuisine: 'All Cuisines',
      search: '',
      sortBy: 'name',
      sortOrder: 'asc'
    });
  }, []);

  return {
    filters,
    filteredRecipes,
    filterOptions,
    searchSuggestions,
    isLoading,
    updateFilter,
    updateFilters,
    clearFilters
  };
};
