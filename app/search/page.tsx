"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import useSWR from "swr";
import { Search, RefreshCw, ChevronLeft, ChevronRight } from "lucide-react";
import { fetcher } from "@/lib/fetcher";
import { useDebounce } from "@/hooks/useDebounce";
import { RecipesResponse } from "@/types/recipe";
import RecipeCard from "@/components/RecipeCard";
import RecipeSkeleton from "@/components/RecipeSkeleton";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://dummyjson.com";
const LIMIT = 9;

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const [page, setPage] = useState(1);
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    if (initialQuery) setQuery(initialQuery);
  }, [initialQuery]);

  // Axtarış sözü dəyişəndə 1-ci səhifəyə qayıt
  useEffect(() => {
    setPage(1);
  }, [debouncedQuery]);

  const skip = (page - 1) * LIMIT;
  const url = debouncedQuery.trim()
    ? `${BASE_URL}/recipes/search?q=${encodeURIComponent(debouncedQuery.trim())}&limit=${LIMIT}&skip=${skip}`
    : `${BASE_URL}/recipes?limit=${LIMIT}&skip=${skip}`;

  const { data, error, isLoading, isValidating, mutate } = useSWR<RecipesResponse>(
    url,
    fetcher,
    {
      revalidateOnFocus: true,
      revalidateOnReconnect: true,
      refreshInterval: 60000, // 60 saniyədən bir avtomatik yenilənmə
    }
  );

  const totalPages = data ? Math.ceil(data.total / LIMIT) : 0;

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1 className="text-3xl font-bold">Resept Axtarışı</h1>

        <button
          type="button"
          onClick={() => mutate()}
          disabled={isValidating}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isValidating ? "animate-spin" : ""}`} />
          Yenilə
        </button>
      </div>

      <div className="relative max-w-xl mb-8">
        <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Məsələn: pizza, pasta, chicken, italian..."
          className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
        />
      </div>

      {isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <RecipeSkeleton key={i} />
          ))}
        </div>
      )}

      {error && (
        <p className="text-red-500 py-8 text-center">
          Axtarış zamanı xəta baş verdi. Yenidən cəhd edin.
        </p>
      )}

      {data && data.recipes.length === 0 && (
        <p className="text-gray-500 py-12 text-center">
          &ldquo;{debouncedQuery}&rdquo; üzrə nəticə tapılmadı.
        </p>
      )}

      {data && data.recipes.length > 0 && (
        <>
          <p className="text-sm text-gray-500 mb-4">
            Cəmi <span className="font-semibold text-gray-900 dark:text-gray-100">{data.total}</span> nəticə tapıldı
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 mt-10">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                Əvvəlki
              </button>

              <span className="text-sm font-medium">
                {page} / {totalPages}
              </span>

              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Növbəti
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="py-12 text-center">Yüklənir...</div>}>
      <SearchContent />
    </Suspense>
  );
}