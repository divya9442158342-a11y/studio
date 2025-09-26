'use client';

import { useAppContext } from '@/hooks/useAppContext';
import { categories, type Category } from '@/lib/patterns';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import {
  IndianCategoryIcon,
  ArabicCategoryIcon,
  PakistaniCategoryIcon,
  IndoArabicCategoryIcon,
  MoroccanCategoryIcon,
} from './icons';
import React from 'react';

const categoryIcons: Record<Category, React.ElementType> = {
  Indian: IndianCategoryIcon,
  Arabic: ArabicCategoryIcon,
  Pakistani: PakistaniCategoryIcon,
  'Indo-Arabic': IndoArabicCategoryIcon,
  Moroccan: MoroccanCategoryIcon,
};

const CategoryFilter = () => {
  const { selectedCategory, setSelectedCategory } = useAppContext();

  return (
    <div className="flex justify-center flex-wrap gap-3 md:gap-4">
      <Button
        variant={selectedCategory === null ? 'default' : 'secondary'}
        className={cn(
          'rounded-full px-6 py-3 transition-all duration-300 transform hover:scale-105',
          selectedCategory === null && 'bg-primary text-primary-foreground'
        )}
        onClick={() => setSelectedCategory(null)}
      >
        All
      </Button>
      {categories.map(category => {
        const Icon = categoryIcons[category];
        const isSelected = selectedCategory === category;
        return (
          <Button
            key={category}
            variant={isSelected ? 'default' : 'secondary'}
            className={cn(
              'rounded-full px-6 py-3 transition-all duration-300 transform hover:scale-105 flex items-center gap-2',
              isSelected && 'bg-primary text-primary-foreground'
            )}
            onClick={() => setSelectedCategory(category)}
          >
            {Icon && <Icon className="h-5 w-5" />}
            {category}
          </Button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;
