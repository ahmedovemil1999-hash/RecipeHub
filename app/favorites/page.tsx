"use client";

import Link from "next/link";
import useSWR from "swr";
import { Heart } from "lucide-react";
import { fetcher } from "@/lib/fetcher";
import { useFavorites } from "@/hooks/useFavorites";
import { RecipesResponse } from "@/types/recipe";
import RecipeCard from "@/components/RecipeCard";
import RecipeSkeleton from "@/components/RecipeSkeleton";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://dummyjson.com";

export default function FavoritesPage() {
  const { favoriteIds, isLoaded } = useFavorites();

  const { data, isLoading } = useSWR<RecipesResponse>(
    `${BASE_URL}/recipes?limit=50`,
    fetcher
  );

  const favoriteRecipes =
    data?.recipes.filter((recipe) => favoriteIds.includes(recipe.id)) ?? [];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Heart className="w-7 h-7 text-red-500 fill-red-500" />
        <h1 className="text-3xl font-bold">Sevimli Reseptlər</h1>
      </div>

      {!isLoaded || isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <RecipeSkeleton key={i} />
          ))}
        </div>
      ) : favoriteRecipes.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 space-y-4">
          <p className="text-lg text-gray-500">
            Hələ heç bir resepti sevimlilərə əlavə etməmisən.
          </p>
          <Link
            href="/recipes"
            className="inline-block px-6 py-2.5 rounded-xl bg-orange-600 text-white font-medium hover:bg-orange-700 transition"
          >
            Reseptləri kəşf et
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}