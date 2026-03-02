import { useEffect, useRef, useState } from 'react';
import { getTrendingAnime } from '../data/animeData';
import type { Anime } from '../data/animeData';
import { Star, ChevronLeft, ChevronRight, Play, ExternalLink } from 'lucide-react';

interface TrendingAnimeProps {
  onAnimeClick: (anime: Anime) => void;
}

export default function TrendingAnime({ onAnimeClick }: TrendingAnimeProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredAnime, setHoveredAnime] = useState<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const trendingAnime = getTrendingAnime();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="trending"
      ref={sectionRef}
      className="relative py-20 overflow-hidden"
    >
      {/* Background */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #0f0a1e 0%, #1a1033 50%, #0f0a1e 100%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-[#ec4899]/30 mb-4"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-[#ec4899] animate-pulse" />
              <span className="text-sm text-gray-300">Trending This Week</span>
            </div>
            
            <h2
              className="text-4xl sm:text-5xl font-bold font-['Outfit']"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.6s ease 100ms, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 100ms',
              }}
            >
              <span className="gradient-text">Trending Anime</span>
            </h2>
          </div>

          {/* Navigation Buttons */}
          <div 
            className="hidden sm:flex gap-2"
            style={{
              opacity: isVisible ? 1 : 0,
              transition: 'opacity 0.5s ease 300ms',
            }}
          >
            <button
              onClick={() => scroll('left')}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#7c3aed] hover:border-[#7c3aed] transition-all duration-300"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-[#7c3aed] hover:border-[#7c3aed] transition-all duration-300"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {trendingAnime.map((anime, index) => (
            <div
              key={anime.id}
              className="flex-shrink-0 w-72 snap-start"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateX(0)' : 'translateX(50px)',
                transition: `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${200 + index * 100}ms, 
                             transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${200 + index * 100}ms`,
              }}
            >
              <div
                className="group relative rounded-2xl overflow-hidden cursor-pointer bg-[#1a1033] border border-white/10 transition-all duration-500"
                onMouseEnter={() => setHoveredAnime(anime.id)}
                onMouseLeave={() => setHoveredAnime(null)}
                onClick={() => onAnimeClick(anime)}
                style={{
                  transform: hoveredAnime === anime.id ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
                  boxShadow: hoveredAnime === anime.id ? '0 20px 40px rgba(124, 58, 237, 0.3)' : 'none',
                }}
              >
                {/* Rank Badge */}
                <div className="absolute top-3 left-3 z-20 w-10 h-10 rounded-full bg-gradient-to-br from-[#7c3aed] to-[#ec4899] flex items-center justify-center">
                  <span className="text-white font-bold">#{index + 1}</span>
                </div>

                {/* Image */}
                <div className="relative h-96 overflow-hidden">
                  <img
                    src={anime.image}
                    alt={anime.title}
                    className="w-full h-full object-cover transition-transform duration-700"
                    style={{
                      transform: hoveredAnime === anime.id ? 'scale(1.1)' : 'scale(1)',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1033] via-transparent to-transparent" />

                  {/* Play Button */}
                  <div 
                    className="absolute inset-0 flex items-center justify-center transition-all duration-500"
                    style={{
                      opacity: hoveredAnime === anime.id ? 1 : 0,
                      background: 'rgba(0, 0, 0, 0.4)',
                    }}
                  >
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#ec4899] flex items-center justify-center transition-transform duration-300 hover:scale-110">
                      <Play className="w-7 h-7 text-white ml-1" fill="white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="w-4 h-4 text-[#f59e0b] fill-[#f59e0b]" />
                    <span className="text-white font-semibold">{anime.rating}</span>
                    <span className="text-gray-500 text-sm">• {anime.episodes} eps</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold font-['Outfit'] text-white mb-2 line-clamp-1 group-hover:text-[#7c3aed] transition-colors duration-300">
                    {anime.title}
                  </h3>

                  {/* Genres */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {anime.genres.slice(0, 2).map((genre) => (
                      <span 
                        key={genre}
                        className="px-2 py-1 rounded-full text-xs bg-white/10 text-gray-300"
                      >
                        {genre}
                      </span>
                    ))}
                  </div>

                  {/* Platforms */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">Watch on:</span>
                    <div className="flex gap-1">
                      {anime.platforms.slice(0, 3).map((platform) => (
                        <span 
                          key={platform}
                          className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs"
                          title={platform}
                        >
                          {platform.charAt(0)}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Hover Actions */}
                <div 
                  className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#1a1033] to-transparent transition-all duration-500"
                  style={{
                    opacity: hoveredAnime === anime.id ? 1 : 0,
                    transform: hoveredAnime === anime.id ? 'translateY(0)' : 'translateY(20px)',
                  }}
                >
                  <button className="w-full py-2 rounded-lg bg-gradient-to-r from-[#7c3aed] to-[#ec4899] text-white font-medium flex items-center justify-center gap-2 hover:opacity-90 transition-opacity duration-300">
                    View Details
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
