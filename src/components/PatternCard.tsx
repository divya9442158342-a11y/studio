'use client';

import Image from 'next/image';
import { Heart } from 'lucide-react';
import { Card, CardContent, CardFooter, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Pattern } from '@/lib/patterns';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/hooks/useAppContext';

interface PatternCardProps {
  pattern: Pattern;
}

const PatternCard = ({ pattern }: PatternCardProps) => {
  const { isFavorite, addToFavorites, removeFromFavorites, addToBrowsed } = useAppContext();
  const favorite = isFavorite(pattern.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (favorite) {
      removeFromFavorites(pattern.id);
    } else {
      addToFavorites(pattern.id);
    }
  };

  const handleCardClick = () => {
    addToBrowsed(pattern.id);
  };

  return (
    <Card
      className="overflow-hidden h-full flex flex-col group cursor-pointer"
      onClick={handleCardClick}
    >
      <CardContent className="p-0 relative">
        <Image
          src={pattern.image.imageUrl}
          alt={pattern.name}
          width={600}
          height={800}
          className="object-cover aspect-[3/4] w-full transition-transform duration-300 group-hover:scale-105"
          data-ai-hint={pattern.image.imageHint}
        />
        <Button
          size="icon"
          className={cn(
            'absolute top-3 right-3 rounded-full h-10 w-10 transition-all duration-300',
            favorite
              ? 'bg-primary/90 text-primary-foreground hover:bg-primary'
              : 'bg-background/70 text-foreground hover:bg-background'
          )}
          onClick={handleFavoriteClick}
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart className={cn('h-5 w-5', favorite && 'fill-current')} />
        </Button>
      </CardContent>
      <CardFooter className="p-4 flex-grow flex flex-col items-start bg-card">
        <CardTitle className="font-headline text-xl leading-tight text-foreground">
          {pattern.name}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{pattern.category}</p>
      </CardFooter>
    </Card>
  );
};

export default PatternCard;
