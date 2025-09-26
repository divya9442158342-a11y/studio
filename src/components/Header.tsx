'use client';

import { Heart, Search } from 'lucide-react';
import { useAppContext } from '@/hooks/useAppContext';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Logo from '@/components/Logo';
import { FavoritesSheet } from './FavoritesSheet';

const Header = () => {
  const { searchQuery, setSearchQuery, favorites } = useAppContext();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between gap-4">
        <Logo />
        <div className="flex flex-1 items-center justify-end gap-2 md:gap-4">
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for patterns..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <FavoritesSheet>
            <Button variant="outline" size="icon" className="relative">
              <Heart className="h-5 w-5" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
                  {favorites.length}
                </span>
              )}
            </Button>
          </FavoritesSheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
