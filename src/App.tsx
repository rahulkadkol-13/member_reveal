import { useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { DivisionGrid } from './components/sections/DivisionGrid';
import { HeroSection } from './components/sections/HeroSection';
import { SearchBar } from './components/ui/SearchBar';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const query = searchQuery.trim();

    if (!query) {
      return;
    }

    const firstMatch = document.querySelector<HTMLElement>('[data-member-match="true"]');
    if (firstMatch) {
      firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [searchQuery]);

  const shared = { searchQuery };

  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <Navbar />
      <HeroSection />
      <SearchBar value={searchQuery} onChange={setSearchQuery} />

      <main className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-24">
        <DivisionGrid
          id="technical"
          label="Technical_Division"
          division="technical"
          columns="lg:grid-cols-5"
          {...shared}
        />
        <DivisionGrid
          id="non-technical"
          label="Non_Technical_Division"
          division="non-technical"
          columns="lg:grid-cols-5"
          {...shared}
        />
      </main>

      <Footer />
    </div>
  );
}
