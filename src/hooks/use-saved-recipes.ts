'use client';

import { useState, useEffect, useCallback } from 'react';
import type { GenerateRecipeSuggestionsOutput } from '@/ai/flows/generate-recipe-suggestions';

type Recipe = GenerateRecipeSuggestionsOutput['recipes'][0] & { ingredients: string };

const LOCAL_STORAGE_KEY = 'fridgeFeastSavedRecipes';

export function useSavedRecipes() {
  const [savedRecipes, setSavedRecipes] = useState<Recipe[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      if (item) {
        setSavedRecipes(JSON.parse(item));
      }
    } catch (error) {
      console.error('Failed to load recipes from local storage', error);
    }
    setIsLoaded(true);
  }, []);

  const updateLocalStorage = (recipes: Recipe[]) => {
    try {
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(recipes));
    } catch (error) {
      console.error('Failed to update local storage', error);
    }
  }

  const saveRecipe = useCallback((recipe: Recipe) => {
    setSavedRecipes((prevRecipes) => {
      const newRecipes = [...prevRecipes, recipe];
      updateLocalStorage(newRecipes);
      return newRecipes;
    });
  }, []);

  const removeRecipe = useCallback((recipeName: string) => {
    setSavedRecipes((prevRecipes) => {
      const newRecipes = prevRecipes.filter((r) => r.name !== recipeName);
      updateLocalStorage(newRecipes);
      return newRecipes;
    });
  }, []);
  
  const isRecipeSaved = useCallback((recipeName: string) => {
    return savedRecipes.some(recipe => recipe.name === recipeName);
  }, [savedRecipes]);

  return { savedRecipes, saveRecipe, removeRecipe, isRecipeSaved, isLoaded };
}
