'use client';

import { useState, useEffect } from 'react';
import { analyzeRecipeHealth, AnalyzeRecipeHealthOutput } from '@/ai/flows/analyze-recipe-health';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, HeartPulse, Loader2 } from 'lucide-react';

interface HealthAnalysisProps {
  recipeName: string;
  ingredients: string;
}

export function HealthAnalysis({ recipeName, ingredients }: HealthAnalysisProps) {
  const [analysis, setAnalysis] = useState<AnalyzeRecipeHealthOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen && !analysis && !isLoading && !error) {
      const getAnalysis = async () => {
        setIsLoading(true);
        setError(null);
        try {
          const result = await analyzeRecipeHealth({ recipeName, ingredients });
          setAnalysis(result);
        } catch (e) {
          setError('Could not analyze recipe health. Please try again later.');
          console.error(e);
        } finally {
          setIsLoading(false);
        }
      };
      getAnalysis();
    }
  }, [isOpen, analysis, isLoading, error, recipeName, ingredients]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="font-medium">
          <HeartPulse className="mr-2 h-4 w-4" />
          Analyze
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Health Analysis: {recipeName}</DialogTitle>
          <DialogDescription>
            An AI-powered nutritional overview of this recipe. This is an estimate and not medical advice.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
          {isLoading && (
            <div className="flex items-center justify-center space-x-2 min-h-[150px]">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
              <p className="text-muted-foreground">Analyzing...</p>
            </div>
          )}
          {error && (
            <Alert variant="destructive">
              <Terminal className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {analysis && (
            <div className="space-y-4 animate-in fade-in duration-500">
              <div>
                <h3 className="font-semibold mb-2">Overall Health Score: {analysis.overallHealthScore}/10</h3>
                <Progress value={analysis.overallHealthScore * 10} className="h-3 bg-primary/20" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">Analysis</h3>
                <p className="text-sm text-muted-foreground max-h-60 overflow-y-auto">{analysis.healthAnalysis}</p>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
