import Link from 'next/link';

type Creator = { handle: string; displayName: string };
type Recipe = {
  id: string;
  slug: string;
  title: string;
  instagramPostUrl: string;
  thumbnailUrl?: string | null;
  calories?: number | null;
  proteinGrams?: number | null;
  dietType?: string | null;
  dishStyle?: string | null;
  mealSize?: string | null;
  creator: Creator;
};

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <div className="group rounded-xl border border-white/10 bg-white/5 p-3 transition hover:border-white/20">
      <a href={recipe.instagramPostUrl} target="_blank" rel="noreferrer" className="block">
        <div className="aspect-video w-full overflow-hidden rounded-lg bg-black/40">
          {/* Placeholder thumbnail area; IG hotlinking can be flaky */}
          <div className="flex h-full items-center justify-center text-zinc-400 text-sm">View on Instagram</div>
        </div>
      </a>
      <div className="mt-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold leading-tight line-clamp-2">{recipe.title}</h3>
          <span className="shrink-0 rounded-md bg-white/10 px-2 py-0.5 text-xs text-zinc-300">
            {recipe.creator.displayName}
          </span>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-zinc-300">
          {recipe.dietType && <span className="rounded bg-white/10 px-1.5 py-0.5">{recipe.dietType}</span>}
          {recipe.dishStyle && <span className="rounded bg-white/10 px-1.5 py-0.5">{recipe.dishStyle}</span>}
          {recipe.mealSize && <span className="rounded bg-white/10 px-1.5 py-0.5">{recipe.mealSize}</span>}
          {typeof recipe.calories === 'number' && (
            <span className="rounded bg-white/10 px-1.5 py-0.5">{recipe.calories} kcal</span>
          )}
          {typeof recipe.proteinGrams === 'number' && (
            <span className="rounded bg-white/10 px-1.5 py-0.5">{recipe.proteinGrams} g protein</span>
          )}
        </div>
      </div>
    </div>
  );
}

