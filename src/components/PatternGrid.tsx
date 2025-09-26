'use client';

import { useAppContext } from '@/hooks/useAppContext';
import PatternCard from './PatternCard';

const PatternGrid = () => {
  const { filteredPatterns } = useAppContext();

  return (
    <div>
      {filteredPatterns.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {filteredPatterns.map(pattern => (
            <PatternCard key={pattern.id} pattern={pattern} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-2xl font-headline text-primary mb-2">No Designs Found</h2>
          <p className="text-muted-foreground">Try adjusting your search or category filters.</p>
        </div>
      )}
    </div>
  );
};

export default PatternGrid;
