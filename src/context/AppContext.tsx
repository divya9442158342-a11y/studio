'use client';

import React, { createContext, useState, useEffect, useMemo, useCallback } from 'react';
import { patterns as allPatterns, type Pattern, type Category } from '@/lib/patterns';

interface AppContextType {
  patterns: Pattern[];
  filteredPatterns: Pattern[];
  favorites: string[];
  addToFavorites: (patternId: string) => void;
  removeFromFavorites: (patternId:string) => void;
  isFavorite: (patternId: string) => boolean;
  browsed: string[];
  addToBrowsed: (patternId: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCategory: Category | null;
  setSelectedCategory: (category: Category | null) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [browsed, setBrowsed] = useState<string[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    try {
      const storedFavorites = localStorage.getItem('mehndi-muse-favorites');
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
      }
    } catch (error) {
      console.error("Failed to parse favorites from localStorage", error);
    }
  }, []);
  
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem('mehndi-muse-favorites', JSON.stringify(favorites));
    }
  }, [favorites, isMounted]);

  const addToFavorites = useCallback((patternId: string) => {
    setFavorites(prev => [...new Set([...prev, patternId])]);
  }, []);

  const removeFromFavorites = useCallback((patternId: string) => {
    setFavorites(prev => prev.filter(id => id !== patternId));
  }, []);
  
  const isFavorite = useCallback((patternId: string) => {
    return favorites.includes(patternId);
  }, [favorites]);

  const addToBrowsed = useCallback((patternId: string) => {
    setBrowsed(prev => [patternId, ...prev.filter(id => id !== patternId)].slice(0, 20));
  }, []);

  const filteredPatterns = useMemo(() => {
    return allPatterns.filter(pattern => {
      const matchesCategory = !selectedCategory || pattern.category === selectedCategory;
      const matchesSearch = !searchQuery || pattern.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  const value: AppContextType = {
    patterns: allPatterns,
    filteredPatterns,
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    browsed,
    addToBrowsed,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
