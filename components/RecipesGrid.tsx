"use client";

import { useMemo, useState } from "react";
import { Recipe } from "@/types/recipe";
import RecipeCard from "./RecipeCard";

interface Props {
  recipes: Recipe[];
}

export default function RecipesGrid({ recipes }: Props) {
  const [cuisine, setCuisine] = useState("All");
  const [difficulty, setDifficulty] = useState("All");

  const cuisines = useMemo(
    () => ["All", ...Array.from(new Set(recipes.map((r) => r.cuisine)))],
    [recipes]
  );

  const filtered = useMemo(() => {
    return recipes.filter((r) => {
      const matchCuisine = cuisine === "All" || r.cuisine === cuisine;
      const matchDifficulty = difficulty === "All" || r.difficulty === difficulty;
      return matchCuisine && matchDifficulty;
    });
  }, [recipes, cuisine, difficulty]);

  return (
    <div>
      <div className="flex flex-wrap gap-4 mb-8">
        <select
          value={cuisine}
          onChange={(e) => setCuisine(e.target.value)}
          className="px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900"
        >
          {cuisines.map((c) => (
            <option key={c} value={c}>
              Mətbəx: {c}
            </option>
          ))}
        </select>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          className="px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900"
        >
          <option value="All">Çətinlik: Hamısı</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center py-12 text-gray-500">Bu filtrə uyğun resept tapılmadı.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}