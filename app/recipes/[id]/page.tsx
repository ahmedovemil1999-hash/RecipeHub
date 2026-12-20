import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Flame, Star, Users } from "lucide-react";
import { getRecipeById } from "@/lib/api";
import FavoriteButton from "@/components/FavoriteButton";
import RelatedRecipes from "@/components/RelatedRecipes";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function RecipeDetailPage({ params }: Props) {
  const { id } = await params;
  const recipe = await getRecipeById(id);

  if (!recipe) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        href="/recipes"
        className="inline-flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-orange-600 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Reseptlərə qayıt
      </Link>

      <div className="bg-white dark:bg-gray-900 rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-800">
        <div className="relative h-72 md:h-96 w-full">
          <Image src={recipe.image} alt={recipe.name} fill className="object-cover" priority />
        </div>

        <div className="p-6 md:p-8 space-y-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="text-sm font-semibold text-orange-600 dark:text-orange-400">
                {recipe.cuisine} • {recipe.difficulty}
              </span>
              <h1 className="text-3xl font-extrabold mt-1">{recipe.name}</h1>
            </div>
            <FavoriteButton recipeId={recipe.id} />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800 text-center">
              <Clock className="w-5 h-5 mx-auto text-orange-500 mb-1" />
              <p className="text-xs text-gray-500">Hazırlanma / Bişirmə</p>
              <p className="font-bold">
                {recipe.prepTimeMinutes} / {recipe.cookTimeMinutes} dəq
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800 text-center">
              <Users className="w-5 h-5 mx-auto text-blue-500 mb-1" />
              <p className="text-xs text-gray-500">Porsiya</p>
              <p className="font-bold">{recipe.servings} nəfərlik</p>
            </div>
            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800 text-center">
              <Flame className="w-5 h-5 mx-auto text-red-500 mb-1" />
              <p className="text-xs text-gray-500">Kalori</p>
              <p className="font-bold">{recipe.caloriesPerServing} kcal</p>
            </div>
            <div className="p-4 rounded-2xl bg-gray-50 dark:bg-gray-800 text-center">
              <Star className="w-5 h-5 mx-auto text-yellow-500 fill-yellow-500 mb-1" />
              <p className="text-xs text-gray-500">Reytinq ({recipe.reviewCount} rəy)</p>
              <p className="font-bold">{recipe.rating}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-xl font-bold mb-4">İnqrediyentlər</h2>
              <ul className="space-y-2 list-disc list-inside text-gray-700 dark:text-gray-300">
                {recipe.ingredients.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold mb-4">Hazırlanma qaydası</h2>
              <ol className="space-y-3 list-decimal list-inside text-gray-700 dark:text-gray-300">
                {recipe.instructions.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>

      <RelatedRecipes cuisine={recipe.cuisine} currentId={recipe.id} />
    </div>
  );
}