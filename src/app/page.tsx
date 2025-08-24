'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ChefHat, BookHeart, Utensils, Loader2 } from 'lucide-react';

import { generateRecipeSuggestions, GenerateRecipeSuggestionsOutput } from '@/ai/flows/generate-recipe-suggestions';
import { useSavedRecipes } from '@/hooks/use-saved-recipes';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { RecipeCard } from '@/components/recipe-card';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  ingredients: z.string().min(3, 'Please enter at least one ingredient.'),
});

type Recipe = GenerateRecipeSuggestionsOutput['recipes'][0] & { ingredients: string };

export default function Home() {
  const [suggestions, setSuggestions] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const { savedRecipes, saveRecipe, removeRecipe, isRecipeSaved, isLoaded } = useSavedRecipes();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ingredients: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setSuggestions([]);
    try {
      const result = await generateRecipeSuggestions({ ingredients: values.ingredients });
      if (result.recipes && result.recipes.length > 0) {
        const recipesWithIngredients = result.recipes.map(recipe => ({
          ...recipe,
          ingredients: values.ingredients,
        }));
        setSuggestions(recipesWithIngredients);
      } else {
        toast({
          title: "No recipes found",
          description: "Try adding more or different ingredients.",
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Could not generate recipes. Please try again later.",
      });
    }
    setIsLoading(false);
  }

  return (
    <main className="container mx-auto p-4 md:p-8 flex flex-col items-center min-h-screen bg-background">
      <header className="flex flex-col items-center text-center mb-8 animate-in fade-in slide-in-from-top-4 duration-1000">
        <ChefHat className="h-16 w-16 text-primary mb-2" />
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-foreground">
          Fridge Feast
        </h1>
        <p className="text-muted-foreground mt-2 max-w-md">
          Tell us what's in your fridge, and we'll whip up some delicious recipe ideas for you!
        </p>
      </header>

      <Card className="w-full max-w-2xl shadow-lg animate-in fade-in slide-in-from-top-8 duration-1000 delay-200">
        <CardHeader>
          <CardTitle className="flex items-center"><Utensils className="mr-2 h-5 w-5" /> Your Ingredients</CardTitle>
          <CardDescription>
            List the ingredients you have, separated by commas.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="ingredients"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., chicken breast, broccoli, garlic, olive oil"
                        className="resize-none"
                        rows={4}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate Recipes'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <div className="w-full max-w-3xl mt-12 animate-in fade-in slide-in-from-top-12 duration-1000 delay-300">
        <Tabs defaultValue="suggestions" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="suggestions">AI Suggestions</TabsTrigger>
            <TabsTrigger value="saved">
              <BookHeart className="mr-2 h-4 w-4" />
              Saved Recipes
            </TabsTrigger>
          </TabsList>
          <TabsContent value="suggestions" className="mt-6">
            <div className="space-y-4">
              {isLoading && (
                <>
                  <Skeleton className="h-24 w-full rounded-lg" />
                  <Skeleton className="h-24 w-full rounded-lg" />
                  <Skeleton className="h-24 w-full rounded-lg" />
                </>
              )}
              {!isLoading && suggestions.length > 0 &&
                suggestions.map((recipe) => (
                  <RecipeCard
                    key={recipe.name}
                    recipe={recipe}
                    isSaved={isRecipeSaved(recipe.name)}
                    onSave={saveRecipe}
                    onRemove={removeRecipe}
                  />
                ))}
              {!isLoading && suggestions.length === 0 && (
                 <div className="text-center text-muted-foreground py-10">
                    <p>Your recipe suggestions will appear here.</p>
                 </div>
              )}
            </div>
          </TabsContent>
          <TabsContent value="saved" className="mt-6">
             <div className="space-y-4">
              {isLoaded && savedRecipes.length > 0 ? (
                savedRecipes.map((recipe) => (
                  <RecipeCard
                    key={recipe.name}
                    recipe={recipe}
                    isSaved={true}
                    onSave={saveRecipe}
                    onRemove={removeRecipe}
                  />
                ))
              ) : (
                <div className="text-center text-muted-foreground py-10">
                  <p>You haven't saved any recipes yet.</p>
                  {!isLoaded && <p className="text-sm">Loading...</p>}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
