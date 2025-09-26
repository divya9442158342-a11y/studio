'use client';

import { useAppContext } from '@/hooks/useAppContext';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from '@/components/ui/sheet';
import Image from 'next/image';
import { Button } from './ui/button';
import { Heart, Trash2 } from 'lucide-react';

export function FavoritesSheet({ children }: { children: React.ReactNode }) {
  const { patterns, favorites, removeFromFavorites } = useAppContext();
  const favoritePatterns = patterns.filter(p => favorites.includes(p.id));

  return (
    <Sheet>
      <SheetTrigger asChild>{children}</SheetTrigger>
      <SheetContent className="w-[400px] sm:w-[540px] flex flex-col">
        <SheetHeader>
          <SheetTitle className="font-headline text-2xl flex items-center gap-2">
            <Heart className="text-primary" /> Your Favorite Patterns
          </SheetTitle>
          <SheetDescription>
            Here are the beautiful designs you've saved.
          </SheetDescription>
        </SheetHeader>
        {favoritePatterns.length > 0 ? (
          <div className="flex-1 overflow-y-auto pr-4 -mr-4">
            <div className="grid gap-4 py-4">
              {favoritePatterns.map(pattern => (
                <div key={pattern.id} className="flex items-center gap-4">
                  <Image
                    src={pattern.image.imageUrl}
                    alt={pattern.name}
                    width={80}
                    height={80}
                    className="rounded-md object-cover"
                    data-ai-hint={pattern.image.imageHint}
                  />
                  <div className="flex-1">
                    <h3 className="font-bold">{pattern.name}</h3>
                    <p className="text-sm text-muted-foreground">{pattern.category}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromFavorites(pattern.id)}
                    aria-label="Remove from favorites"
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center text-center gap-4">
             <div className="p-6 rounded-full bg-muted">
                <Heart className="h-12 w-12 text-muted-foreground" />
             </div>
            <p className="text-muted-foreground">Your collection is empty.</p>
            <p className="text-sm text-muted-foreground">Start adding your favorite designs!</p>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
