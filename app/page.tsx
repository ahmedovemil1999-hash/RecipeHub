import Link from "next/link";
import { getAllRecipes, getRecipeTags } from "@/lib/api";
import RecipeCard from "@/components/RecipeCard";

export default async function HomePage() {
  const [recipesData, tags] = await Promise.all([
    getAllRecipes(12, 0),
    getRecipeTags(),
  ]);

  const featuredRecipes = recipesData.recipes.slice(0, 3);
  const popularRecipes = [...recipesData.recipes]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="rounded-3xl bg-gradient-to-r from-orange-600 to-amber-500 text-white p-8 md:p-16 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4">
          Dünya mətbəxindən ləzzətli reseptlər
        </h1>
        <p className="text-lg md:text-xl text-orange-100 max-w-2xl mx-auto mb-8">
          RecipeHub ilə yüzlərlə yemək reseptini kəşf et, axtar və sevimlilərinə əlavə et.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/recipes"
            className="px-6 py-3 rounded-xl bg-white text-orange-600 font-semibold hover:bg-orange-50 transition"
          >
            Reseptlərə bax
          </Link>
          <Link
            href="/search"
            className="px-6 py-3 rounded-xl bg-orange-700/60 border border-white/30 text-white font-semibold hover:bg-orange-700 transition"
          >
            Canlı axtarış
          </Link>
        </div>
      </section>

      {/* Featured Recipes */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Featured Recipes</h2>
          <Link
            href="/recipes"
            className="text-orange-600 dark:text-orange-400 font-medium hover:underline"
          >
            Hamısına bax →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>

      {/* Popular Recipes */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Popular Recipes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularRecipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>

      {/* Recipe Tags */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Recipe Tags</h2>
        <div className="flex flex-wrap gap-2">
          {tags.slice(0, 20).map((tag) => (
            <Link
              key={tag}
              href={`/search?q=${encodeURIComponent(tag)}`}
              className="px-4 py-1.5 rounded-full text-sm bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-orange-500 hover:text-orange-600 transition"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}