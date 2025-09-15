import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const [creators, tags, ranges] = await Promise.all([
    prisma.creator.findMany({ select: { handle: true, displayName: true } }),
    prisma.tag.findMany({ select: { name: true } }),
    prisma.recipe.aggregate({
      _min: { calories: true, proteinGrams: true },
      _max: { calories: true, proteinGrams: true }
    })
  ]);

  const dietTypes = ['OMNIVORE', 'VEGETARIAN', 'VEGAN'];
  const dishStyles = ['SWEET', 'SAVORY'];
  const mealSizes = ['SMALL', 'BIG'];

  return NextResponse.json({ creators, tags, dietTypes, dishStyles, mealSizes, ranges });
}

