"use client";

import { useEffect, useState } from "react";
import { Recipe, RecipesResponse } from "@/types/recipe";
import RecipeCard from "./RecipeCard";
import RecipeSkeleton from "./RecipeSkeleton";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://dummyjson.com";

interface RelatedRecipesProps {
  cuisine: string;
  currentId: number;
}

export default function RelatedRecipes({ cuisine, currentId }: RelatedRecipesProps) {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchRelated() {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch(
          `${BASE_URL}/recipes/search?q=${encodeURIComponent(cuisine)}&limit=4`,
          { signal: controller.signal }
        );

        if (!res.ok) {
          throw new Error("Oxşar reseptlər yüklənmədi");
        }

        const data: RecipesResponse = await res.json();
        const filtered = data.recipes.filter((r) => r.id !== currentId).slice(0, 3);
        setRecipes(filtered);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError("Oxşar reseptləri gətirmək mümkün olmadı.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchRelated();

    // Komponent bağlananda və ya props dəyişəndə köhnə sorğunu ləğv et
    return () => controller.abort();
  }, [cuisine, currentId]);

  if (loading) {
    return (
      <section className="mt-14">
        <h2 className="text-2xl font-bold mb-6">Oxşar Reseptlər</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <RecipeSkeleton key={i} />
          ))}
        </div>
      </section>
    );
  }

  if (error || recipes.length === 0) return null;

  return (
    <section className="mt-14">
      <h2 className="text-2xl font-bold mb-6">Oxşar Reseptlər</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </section>
  );
}