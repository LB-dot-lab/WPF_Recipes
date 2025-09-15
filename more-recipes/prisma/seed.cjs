const { PrismaClient } = require('@prisma/client');

function slugify(input) {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const prisma = new PrismaClient();

async function main() {
  const creators = await prisma.$transaction([
    prisma.creator.upsert({
      where: { handle: 'bienesfitlife' },
      update: {},
      create: {
        handle: 'bienesfitlife',
        displayName: 'Biene',
        instagramUrl: 'https://www.instagram.com/bienesfitlife'
      }
    }),
    prisma.creator.upsert({
      where: { handle: 'kristinas.healthylife' },
      update: {},
      create: {
        handle: 'kristinas.healthylife',
        displayName: 'Kristina',
        instagramUrl: 'https://www.instagram.com/kristinas.healthylife'
      }
    }),
    prisma.creator.upsert({
      where: { handle: 'iqskitchen' },
      update: {},
      create: {
        handle: 'iqskitchen',
        displayName: 'Carmine',
        instagramUrl: 'https://www.instagram.com/iqskitchen'
      }
    })
  ]);

  const [biene, kristina, carmine] = creators;

  const sampleRecipes = [
    {
      title: 'Protein Pancakes',
      dishStyle: 'SWEET',
      dietType: 'OMNIVORE',
      mealSize: 'SMALL',
      calories: 420,
      proteinGrams: 35,
      instagramPostUrl: 'https://www.instagram.com/p/placeholder1',
      creatorId: biene.id
    },
    {
      title: 'Vegan Pasta Bowl',
      dishStyle: 'SAVORY',
      dietType: 'VEGAN',
      mealSize: 'BIG',
      calories: 800,
      proteinGrams: 28,
      instagramPostUrl: 'https://www.instagram.com/p/placeholder2',
      creatorId: kristina.id
    },
    {
      title: 'Chicken Rice High-Protein',
      dishStyle: 'SAVORY',
      dietType: 'OMNIVORE',
      mealSize: 'BIG',
      calories: 820,
      proteinGrams: 60,
      instagramPostUrl: 'https://www.instagram.com/p/placeholder3',
      creatorId: carmine.id
    }
  ];

  for (const r of sampleRecipes) {
    await prisma.recipe.upsert({
      where: { instagramPostUrl: r.instagramPostUrl },
      update: {},
      create: {
        slug: slugify(r.title),
        title: r.title,
        instagramPostUrl: r.instagramPostUrl,
        creatorId: r.creatorId,
        dishStyle: r.dishStyle,
        dietType: r.dietType,
        mealSize: r.mealSize,
        calories: r.calories,
        proteinGrams: r.proteinGrams,
        isRecipe: true
      }
    });
  }

  console.log('Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

