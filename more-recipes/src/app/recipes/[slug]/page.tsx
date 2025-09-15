import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export default async function RecipeDetail({ params }: { params: { slug: string } }) {
  const recipe = await prisma.recipe.findUnique({
    where: { slug: params.slug },
    include: { creator: true, tags: true }
  });

  if (!recipe) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <p className="text-zinc-300">Recipe not found.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-4 text-sm text-zinc-300">
        <Link className="hover:underline" href="/">← Back to results</Link>
      </div>
      <h1 className="text-3xl font-bold tracking-tight">{recipe.title}</h1>
      <div className="mt-2 text-zinc-300">by {recipe.creator.displayName}</div>

      <div className="mt-6 aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black/40">
        <a href={recipe.instagramPostUrl} target="_blank" rel="noreferrer" className="flex h-full items-center justify-center">
          <span className="text-sm text-zinc-400">Open original video on Instagram</span>
        </a>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {recipe.dietType && <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-sm">Diet: {recipe.dietType}</div>}
        {recipe.dishStyle && <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-sm">Style: {recipe.dishStyle}</div>}
        {recipe.mealSize && <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-sm">Meal: {recipe.mealSize}</div>}
        {typeof recipe.calories === 'number' && (
          <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-sm">{recipe.calories} kcal</div>
        )}
        {typeof recipe.proteinGrams === 'number' && (
          <div className="rounded-lg border border-white/10 bg-white/5 p-3 text-sm">{recipe.proteinGrams} g protein</div>
        )}
      </div>

      {recipe.caption && (
        <div className="prose prose-invert mt-6 max-w-none">
          <h2>Caption</h2>
          <p className="whitespace-pre-wrap">{recipe.caption}</p>
        </div>
      )}
    </div>
  );
}

