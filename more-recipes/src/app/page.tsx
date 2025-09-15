import { Banner } from '@/components/Banner';
import RecipesPage from './recipes/page';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Banner />
      <RecipesPage />
    </main>
  );
}

