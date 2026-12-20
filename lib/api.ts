import { Recipe, RecipesResponse } from "@/types/recipe";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://dummyjson.com";

export async function getAllRecipes(limit = 30, skip = 0): Promise<RecipesResponse> {
  const res = await fetch(`${BASE_URL}/recipes?limit=${limit}&skip=${skip}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("Reseptlər yüklənmədi");
  return res.json();
}

export async function getRecipeById(id: string): Promise<Recipe | null> {
  const res = await fetch(`${BASE_URL}/recipes/${id}`, {
    next: { revalidate: 60 },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Resept tapılmadı");
  return res.json();
}

export async function getRecipeTags(): Promise<string[]> {
  const res = await fetch(`${BASE_URL}/recipes/tags`, {
    next: { revalidate: 300 },
  });
  if (!res.ok) return [];
  return res.json();
}