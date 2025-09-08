'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Sparkles, LoaderCircle, ChefHat } from 'lucide-react';
import { suggestRecipes, type RecipeSuggestionsOutput } from '@/ai/flows/recipe-suggestions-from-grocery-list';
import type { Item } from '@/app/page';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

interface RecipeSuggestionsProps {
  allItems: Item[];
}

export function RecipeSuggestions({ allItems }: RecipeSuggestionsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<RecipeSuggestionsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSuggestRecipes = async () => {
    if (allItems.length < 2) return;

    setIsOpen(true);
    setIsLoading(true);
    setError(null);
    setSuggestions(null);

    try {
      const groceryList = allItems.map(item => item.name);
      const result = await suggestRecipes({ groceryList });
      setSuggestions(result);
    } catch (e) {
      setError('Could not fetch recipe suggestions. Please try again later.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button onClick={handleSuggestRecipes} disabled={allItems.length < 2}>
          <Sparkles className="mr-2 h-4 w-4" />
          Suggest Recipes
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Recipe Ideas</DialogTitle>
          <DialogDescription>
            Here are a few simple recipes you can make with your ingredients.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 min-h-[10rem] flex items-center justify-center">
          {isLoading && (
            <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground">
              <LoaderCircle className="h-8 w-8 animate-spin text-primary" />
              <span>Generating delicious ideas...</span>
            </div>
          )}
          {error && <p className="text-destructive text-center">{error}</p>}
          {suggestions && suggestions.recipes.length > 0 && (
            <div className="space-y-3 w-full">
              {suggestions.recipes.map((recipe, index) => (
                <Card key={index} className="bg-secondary/50">
                  <CardHeader className="flex-row items-center gap-4 space-y-0 p-4">
                    <div className="bg-primary/20 p-2 rounded-full">
                      <ChefHat className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg font-medium">{recipe}</CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
          {suggestions && suggestions.recipes.length === 0 && !isLoading && (
            <p className="text-center text-muted-foreground">No recipe suggestions found for the current items.</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
