'use client';

import { useState, useTransition } from 'react';
import { Wand2 } from 'lucide-react';
import { getAiSuggestions } from '@/app/actions';
import { useAppContext } from '@/hooks/useAppContext';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import PatternCard from './PatternCard';
import type { Pattern } from '@/lib/patterns';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Skeleton } from './ui/skeleton';

const AiSuggestions = () => {
  const { patterns, browsed, favorites } = useAppContext();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [suggestions, setSuggestions] = useState<Pattern[]>([]);

  const handleGetSuggestions = () => {
    startTransition(async () => {
      const browsedPatterns = patterns
        .filter(p => browsed.includes(p.id))
        .map(p => p.name);
      const favoritePatterns = patterns
        .filter(p => favorites.includes(p.id))
        .map(p => p.name);
      
      const result = await getAiSuggestions({
        browsedPatterns,
        savedPatterns: favoritePatterns,
      });

      if (Array.isArray(result)) {
        const suggestedPatterns = result
          .map(name => patterns.find(p => p.name.toLowerCase() === name.toLowerCase()))
          .filter((p): p is Pattern => p !== undefined);
        setSuggestions(suggestedPatterns);
        if (suggestedPatterns.length === 0) {
            toast({
                title: 'No new suggestions',
                description: "We couldn't find any new patterns for you right now. Try exploring more designs!",
            });
        }
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error,
        });
      }
    });
  };

  return (
    <div className="text-center space-y-8">
      <div>
        <h2 className="text-3xl md:text-4xl font-headline text-primary mb-2">
          AI-Powered Inspiration
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Discover new designs based on your activity. The more you browse and
          save, the better your suggestions will be.
        </p>
      </div>

      <Button
        size="lg"
        onClick={handleGetSuggestions}
        disabled={isPending}
        className="bg-accent text-accent-foreground hover:bg-accent/90"
      >
        <Wand2 className="mr-2 h-5 w-5" />
        {isPending ? 'Generating...' : 'Suggest Designs For Me'}
      </Button>

      {(isPending || suggestions.length > 0) && (
        <div className="pt-4">
          <Carousel
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full max-w-sm sm:max-w-xl md:max-w-3xl lg:max-w-5xl mx-auto"
          >
            <CarouselContent>
              {isPending
                ? Array.from({ length: 3 }).map((_, index) => (
                    <CarouselItem key={index} className="sm:basis-1/2 md:basis-1/3">
                      <div className="p-1">
                        <Card>
                            <CardContent className="p-0">
                                <Skeleton className="aspect-[3/4] w-full" />
                            </CardContent>
                            <div className="p-4">
                                <Skeleton className="h-6 w-3/4 mb-2" />
                                <Skeleton className="h-4 w-1/2" />
                            </div>
                        </Card>
                      </div>
                    </CarouselItem>
                  ))
                : suggestions.map((pattern, index) => (
                    <CarouselItem key={index} className="sm:basis-1/2 md:basis-1/3">
                      <div className="p-1">
                        <PatternCard pattern={pattern} />
                      </div>
                    </CarouselItem>
                  ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      )}
    </div>
  );
};

export default AiSuggestions;
