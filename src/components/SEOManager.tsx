"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { optimizeSEO, OptimizeSEOOutput } from "@/ai/flows/seo-optimization-tool";
import { restaurantData, menu } from "@/lib/data";
import { Loader2, Sparkles } from "lucide-react";
import { Badge } from "./ui/badge";

export default function SEOManager() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<OptimizeSEOOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const input = {
        restaurantName: restaurantData.name,
        restaurantDescription: restaurantData.description,
        menuItems: menu.map(item => ({
          name: item.name,
          description: item.description,
        })),
        targetKeywords: ["kuchnia azjatycka Wrocław", "ramen", "bao buns"]
      };

      const seoSuggestions = await optimizeSEO(input);
      setResult(seoSuggestions);
    } catch (e) {
      setError("Wystąpił błąd podczas analizy SEO. Spróbuj ponownie.");
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Narzędzie do optymalizacji SEO</CardTitle>
          <CardDescription>
            Kliknij przycisk, aby przeanalizować treść strony (nazwa, opis, menu)
            i otrzymać sugestie SEO wygenerowane przez AI.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={handleAnalyze} disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analizuję...
              </>
            ) : (
                <>
                <Sparkles className="mr-2 h-4 w-4" />
                Analizuj i zasugeruj SEO
                </>
            )}
          </Button>
        </CardContent>
      </Card>

      {error && (
        <Card className="border-destructive">
            <CardHeader>
                <CardTitle className="text-destructive">Błąd</CardTitle>
            </CardHeader>
            <CardContent>
                <p>{error}</p>
            </CardContent>
        </Card>
      )}

      {result && (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Sugerowany Meta Tytuł</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-lg font-medium">{result.metaTitle}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Sugerowany Meta Opis</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{result.metaDescription}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Sugerowane Słowa Kluczowe</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                    {result.suggestedKeywords.map((keyword) => (
                        <Badge key={keyword} variant="secondary">{keyword}</Badge>
                    ))}
                </CardContent>
            </Card>
        </div>
      )}
    </div>
  );
}
