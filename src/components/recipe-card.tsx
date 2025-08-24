'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heart } from 'lucide-react';
import type { GenerateRecipeSuggestionsOutput } from '@/ai/flows/generate-recipe-suggestions';
import { HealthAnalysis } from './health-analysis';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

type Recipe = GenerateRecipeSuggestionsOutput['recipes'][0] & { ingredients: string };

interface RecipeCardProps {
  recipe: Recipe;
  isSaved: boolean;
  onSave: (recipe: Recipe) => void;
  onRemove: (recipeName: string) => void;
}

export function RecipeCard({ recipe, isSaved, onSave, onRemove }: RecipeCardProps) {
  return (
    <Card className="w-full overflow-hidden shadow-md transition-all hover:shadow-lg animate-in fade-in duration-500">
      <Accordion type="single" collapsible>
        <AccordionItem value={recipe.name} className="border-b-0">
          <div className="flex items-center p-4">
            <AccordionTrigger className="flex-1 text-lg font-headline font-semibold hover:no-underline p-0 pr-2 text-left justify-start">
              {recipe.name}
            </AccordionTrigger>
            <div className="flex items-center space-x-1" onClick={(e) => e.stopPropagation()}>
              <HealthAnalysis recipeName={recipe.name} ingredients={recipe.ingredients} />
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full w-9 h-9"
                      onClick={() => (isSaved ? onRemove(recipe.name) : onSave(recipe))}
                      aria-label={isSaved ? 'Unsave recipe' : 'Save recipe'}
                    >
                      <Heart className={`h-5 w-5 transition-colors ${isSaved ? 'text-primary fill-primary' : 'text-muted-foreground'}`} />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{isSaved ? 'Unsave recipe' : 'Save recipe'}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
          <AccordionContent className="p-4 pt-0">
            <h3 className="font-semibold mb-2 text-base">Instructions</h3>
            <div className="prose prose-sm max-w-none text-muted-foreground whitespace-pre-wrap">
              {recipe.instructions}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}
