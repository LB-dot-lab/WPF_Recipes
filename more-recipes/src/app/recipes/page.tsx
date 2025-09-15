"use client";

import { useEffect, useMemo, useState } from 'react';
import { RecipeCard } from '@/components/RecipeCard';

type Creator = { handle: string; displayName: string };
type FilterData = {
  creators: Creator[];
  tags: { name: string }[];
  dietTypes: string[];
  dishStyles: string[];
  mealSizes: string[];
  ranges: { _min: { calories: number | null; proteinGrams: number | null }; _max: { calories: number | null; proteinGrams: number | null } };
};

export default function RecipesPage() {
  const [filters, setFilters] = useState<FilterData | null>(null);
  const [q, setQ] = useState('');
  const [selectedCreators, setSelectedCreators] = useState<string[]>([]);
  const [dietTypes, setDietTypes] = useState<string[]>([]);
  const [dishStyles, setDishStyles] = useState<string[]>([]);
  const [mealSizes, setMealSizes] = useState<string[]>([]);
  const [minProtein, setMinProtein] = useState<number | undefined>(undefined);
  const [maxCalories, setMaxCalories] = useState<number | undefined>(undefined);
  const [page, setPage] = useState(1);
  const [items, setItems] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const pageSize = 12;

  useEffect(() => {
    fetch('/api/filters').then((r) => r.json()).then(setFilters).catch(() => setFilters(null));
  }, []);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (selectedCreators.length) params.set('creator', selectedCreators.join(','));
    if (dietTypes.length) params.set('dietType', dietTypes.join(','));
    if (dishStyles.length) params.set('dishStyle', dishStyles.join(','));
    if (mealSizes.length) params.set('mealSize', mealSizes.join(','));
    if (minProtein != null) params.set('minProtein', String(minProtein));
    if (maxCalories != null) params.set('maxCalories', String(maxCalories));
    params.set('page', String(page));
    params.set('pageSize', String(pageSize));
    return params.toString();
  }, [q, selectedCreators, dietTypes, dishStyles, mealSizes, minProtein, maxCalories, page]);

  useEffect(() => {
    fetch(`/api/recipes?${queryString}`)
      .then((r) => r.json())
      .then((data) => {
        setItems(data.items ?? []);
        setTotal(data.total ?? 0);
      })
      .catch(() => {
        setItems([]);
        setTotal(0);
      });
  }, [queryString]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="mx-auto max-w-5xl px-4 py-6">
      <div className="mb-4 flex items-center gap-2">
        <input
          value={q}
          onChange={(e) => { setQ(e.target.value); setPage(1); }}
          placeholder="Search recipes or captions..."
          className="w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 outline-none focus:border-white/30"
        />
      </div>

      {filters && (
        <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
          {filters.dietTypes.map((t) => (
            <button
              key={t}
              onClick={() => {
                setDietTypes((prev) => prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]);
                setPage(1);
              }}
              className={`rounded-lg border px-3 py-2 text-sm ${dietTypes.includes(t) ? 'border-wpf-primary bg-wpf-primary/20' : 'border-white/10 bg-white/5'}`}
            >
              {t}
            </button>
          ))}
          {filters.dishStyles.map((t) => (
            <button
              key={t}
              onClick={() => {
                setDishStyles((prev) => prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]);
                setPage(1);
              }}
              className={`rounded-lg border px-3 py-2 text-sm ${dishStyles.includes(t) ? 'border-wpf-primary bg-wpf-primary/20' : 'border-white/10 bg-white/5'}`}
            >
              {t}
            </button>
          ))}
          {filters.mealSizes.map((t) => (
            <button
              key={t}
              onClick={() => {
                setMealSizes((prev) => prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]);
                setPage(1);
              }}
              className={`rounded-lg border px-3 py-2 text-sm ${mealSizes.includes(t) ? 'border-wpf-primary bg-wpf-primary/20' : 'border-white/10 bg-white/5'}`}
            >
              {t}
            </button>
          ))}
        </div>
      )}

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {items.map((r) => (
          <RecipeCard key={r.id} recipe={r} />
        ))}
      </div>

      <div className="flex items-center justify-center gap-3">
        <button
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm disabled:opacity-50"
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page <= 1}
        >
          Previous
        </button>
        <span className="text-sm text-zinc-300">
          Page {page} / {totalPages}
        </span>
        <button
          className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm disabled:opacity-50"
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page >= totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

