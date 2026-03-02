import { useState, useEffect } from 'react';
import Navbar from './sections/Navbar';
import Hero from './sections/Hero';
import StreamingPlatforms from './sections/StreamingPlatforms';
import TrendingAnime from './sections/TrendingAnime';
import BrowseAnime from './sections/BrowseAnime';
import Footer from './sections/Footer';
import AnimeDetailModal from './components/AnimeDetailModal';
import type { Anime } from './data/animeData';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [selectedAnime, setSelectedAnime] = useState<Anime | null>(null);

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0f0a1e] text-white overflow-x-hidden">
      <Navbar scrollY={scrollY} />
      <main>
        <Hero />
        <StreamingPlatforms />
        <TrendingAnime onAnimeClick={setSelectedAnime} />
        <BrowseAnime onAnimeClick={setSelectedAnime} />
      </main>
      <Footer />
      
      {selectedAnime && (
        <AnimeDetailModal 
          anime={selectedAnime} 
          onClose={() => setSelectedAnime(null)} 
        />
      )}
    </div>
  );
}

export default App;
