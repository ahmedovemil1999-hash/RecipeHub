import Link from "next/link";

export default function RecipeNotFound() {
  return (
    <div className="text-center py-20 space-y-4">
      <h1 className="text-4xl font-bold">404 — Resept tapılmadı</h1>
      <p className="text-gray-500 dark:text-gray-400">
        Axtardığınız resept mövcud deyil və ya silinib.
      </p>
      <Link
        href="/recipes"
        className="inline-block px-6 py-2.5 rounded-xl bg-orange-600 text-white font-medium hover:bg-orange-700 transition"
      >
        Bütün reseptlərə qayıt
      </Link>
    </div>
  );
}