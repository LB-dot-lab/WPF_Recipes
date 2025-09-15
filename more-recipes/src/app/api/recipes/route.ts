import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

function parseStringArray(value: string | null): string[] | undefined {
  if (!value) return undefined;
  return value.split(',').map((v) => v.trim()).filter(Boolean);
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q')?.trim();
  const creators = parseStringArray(searchParams.get('creator'));
  const dietTypes = parseStringArray(searchParams.get('dietType'));
  const dishStyles = parseStringArray(searchParams.get('dishStyle'));
  const mealSizes = parseStringArray(searchParams.get('mealSize'));
  const minProtein = Number(searchParams.get('minProtein') ?? '') || undefined;
  const maxCalories = Number(searchParams.get('maxCalories') ?? '') || undefined;
  const tags = parseStringArray(searchParams.get('tags'));
  const page = Math.max(1, Number(searchParams.get('page') ?? '1'));
  const pageSize = Math.min(50, Math.max(1, Number(searchParams.get('pageSize') ?? '12')));

  const where: any = { isRecipe: true };
  if (q) {
    where.OR = [
      { title: { contains: q, mode: 'insensitive' } },
      { caption: { contains: q, mode: 'insensitive' } }
    ];
  }
  if (creators && creators.length) {
    where.creator = { handle: { in: creators } };
  }
  if (dietTypes && dietTypes.length) where.dietType = { in: dietTypes };
  if (dishStyles && dishStyles.length) where.dishStyle = { in: dishStyles };
  if (mealSizes && mealSizes.length) where.mealSize = { in: mealSizes };
  if (typeof minProtein === 'number') where.proteinGrams = { gte: minProtein };
  if (typeof maxCalories === 'number') where.calories = { lte: maxCalories };
  if (tags && tags.length) {
    where.tags = { some: { name: { in: tags } } };
  }

  const [total, items] = await Promise.all([
    prisma.recipe.count({ where }),
    prisma.recipe.findMany({
      where,
      include: { creator: true },
      orderBy: [{ publishedAt: 'desc' }, { createdAt: 'desc' }],
      skip: (page - 1) * pageSize,
      take: pageSize
    })
  ]);

  return NextResponse.json({ total, page, pageSize, items });
}

