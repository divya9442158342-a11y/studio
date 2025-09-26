'use client';

import { AppProvider } from '@/context/AppContext';
import Header from '@/components/Header';
import CategoryFilter from '@/components/CategoryFilter';
import PatternGrid from '@/components/PatternGrid';
import AiSuggestions from '@/components/AiSuggestions';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <AppProvider>
      <div className="flex flex-col min-h-screen bg-background">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <div className="space-y-12">
            <div>
              <h1 className="text-4xl md:text-5xl font-headline text-center mb-8 text-primary">
                Explore Designs
              </h1>
              <CategoryFilter />
            </div>
            <Separator />
            <PatternGrid />
            <Separator />
            <AiSuggestions />
          </div>
        </main>
        <footer className="text-center py-6 text-muted-foreground text-sm">
          <p>Made with ♡ for the love of Mehndi. © 2024 Mehndi Muse.</p>
        </footer>
      </div>
    </AppProvider>
  );
}
