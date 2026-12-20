"use client";

import { Heart } from "lucide-react";
import { useFavorites } from "@/hooks/useFavorites";

interface Props {
  recipeId: number;
}

export default function FavoriteButton({ recipeId }: Props) {
  const { isFavorite, toggleFavorite, isLoaded } = useFavorites();
  const active = isLoaded && isFavorite(recipeId);

  return (
    <button
      onClick={() => toggleFavorite(recipeId)}
      className={`inline-flex items-center justify-center p-2 rounded-full border transition ${
        active
          ? "bg-red-50 border-red-200 text-red-500 dark:bg-red-950/50 dark:border-red-900"
          : "bg-white border-gray-200 text-gray-500 hover:text-red-500 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400"
      }`}
      aria-label={active ? "Sevimlilərdən sil" : "Sevimlilərə əlavə et"}
    >
      <Heart className={`w-5 h-5 ${active ? "fill-red-500" : ""}`} />
    </button>
  );
}