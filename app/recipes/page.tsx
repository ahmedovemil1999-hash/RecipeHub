import { getAllRecipes } from "@/lib/api";
import RecipesGrid from "@/components/RecipesGrid";

export default async function RecipesPage() {
  const data = await getAllRecipes(30, 0);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Bütün Reseptlər</h1>
      <RecipesGrid recipes={data.recipes} />
    </div>
  );
}