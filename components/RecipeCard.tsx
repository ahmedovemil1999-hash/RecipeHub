import Image from "next/image";
import Link from "next/link";
import { Clock, Flame, Star } from "lucide-react";
import { Recipe } from "@/types/recipe";
import FavoriteButton from "./FavoriteButton";

interface Props {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: Props) {
  return (
    <article className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-md transition flex flex-col">
      <div className="relative h-48 w-full">
        <Image
          src={recipe.image}
          alt={recipe.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-3 right-3">
          <FavoriteButton recipeId={recipe.id} />
        </div>
        <span className="absolute bottom-3 left-3 px-2.5 py-1 text-xs font-semibold rounded-full bg-black/70 text-white">
          {recipe.cuisine}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-lg line-clamp-1">{recipe.name}</h3>
          <span className="text-xs px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300 shrink-0">
            {recipe.difficulty}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 text-xs text-gray-600 dark:text-gray-400 mb-4">
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-orange-500" />
            <span>{recipe.prepTimeMinutes} dəq</span>
          </div>
          <div className="flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-red-500" />
            <span>{recipe.caloriesPerServing} kcal</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
            <span>{recipe.rating}</span>
          </div>
        </div>

        <Link
          href={`/recipes/${recipe.id}`}
          className="mt-auto text-center w-full py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-medium text-sm transition"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}