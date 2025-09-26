'use server';

import { suggestMehndiPatterns } from '@/ai/flows/ai-pattern-suggestion';
import { patterns } from '@/lib/patterns';
import type { AIPatternSuggestionInput } from '@/ai/flows/ai-pattern-suggestion';

export async function getAiSuggestions(
  input: AIPatternSuggestionInput
): Promise<string[] | { error: string }> {
  if (!input.browsedPatterns.length && !input.savedPatterns.length) {
    return { error: 'Please browse or save some patterns first to get suggestions.' };
  }
  
  try {
    const result = await suggestMehndiPatterns(input);
    const existingPatternNames = new Set(patterns.map(p => p.name.toLowerCase()));
    
    // Filter suggestions to only include patterns that exist in our data
    const validSuggestions = result.suggestedPatterns.filter(name => existingPatternNames.has(name.toLowerCase()));
    
    return validSuggestions;
  } catch (e) {
    console.error(e);
    return { error: 'Could not fetch AI suggestions at this time.' };
  }
}
