import { useEffect, useRef, useState, useMemo } from 'react';
import { animeList, genres, streamingPlatforms } from '../data/animeData';
import type { Anime } from '../data/animeData';
import { Star, Filter, Search, X, ChevronDown, Play } from 'lucide-react';

interface BrowseAnimeProps {
  onAnimeClick: (anime: Anime) => void;
}

export default function BrowseAnime({ onAnimeClick }: BrowseAnimeProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredAnime, setHoveredAnime] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const filteredAnime = useMemo(() => {
    return animeList.filter((anime) => {
      const matchesSearch = 
        searchQuery === '' || 
        anime.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        anime.japaneseTitle?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        anime.genres.some(g => g.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesGenre = 
        selectedGenre === null || 
        anime.genres.includes(selectedGenre);
      
      const matchesPlatform = 
        selectedPlatform === null || 
        anime.platforms.includes(selectedPlatform);
      
      const matchesStatus = 
        selectedStatus === null || 
        anime.status === selectedStatus;
      
      return matchesSearch && matchesGenre && matchesPlatform && matchesStatus;
    });
  }, [searchQuery, selectedGenre, selectedPlatform, selectedStatus]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedGenre(null);
    setSelectedPlatform(null);
    setSelectedStatus(null);
  };

  const hasActiveFilters = searchQuery || selectedGenre || selectedPlatform || selectedStatus;

  return (
    <section
      id="browse"
      ref={sectionRef}
      className="relative py-20 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg-amane opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2
            className="text-4xl sm:text-5xl font-bold font-['Outfit'] mb-4"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <span className="gradient-purple-gold">Browse All Anime</span>
          </h2>
          <p
            className="text-gray-400 text-lg max-w-xl mx-auto"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.5s ease 100ms, transform 0.5s ease 100ms',
            }}
          >
            Discover your next favorite series from our extensive collection
          </p>
        </div>

        {/* Search & Filters */}
        <div 
          className="mb-8"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.5s ease 200ms, transform 0.5s ease 200ms',
          }}
        >
          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search anime by title, genre, or keyword..."
              className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#7c3aed] transition-colors duration-300"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors duration-300"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all duration-300 ${
                showFilters 
                  ? 'bg-[#7c3aed] border-[#7c3aed] text-white' 
                  : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
              }`}
            >
              <Filter className="w-4 h-4" />
              Filters
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            {/* Active Filter Pills */}
            {selectedGenre && (
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7c3aed]/20 border border-[#7c3aed]/50 text-sm text-[#a78bfa]">
                {selectedGenre}
                <button onClick={() => setSelectedGenre(null)} className="hover:text-white">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {selectedPlatform && (
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f59e0b]/20 border border-[#f59e0b]/50 text-sm text-[#fbbf24]">
                {selectedPlatform}
                <button onClick={() => setSelectedPlatform(null)} className="hover:text-white">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {selectedStatus && (
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ec4899]/20 border border-[#ec4899]/50 text-sm text-[#f472b6]">
                {selectedStatus}
                <button onClick={() => setSelectedStatus(null)} className="hover:text-white">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="text-sm text-gray-400 hover:text-white transition-colors duration-300"
              >
                Clear all
              </button>
            )}
          </div>

          {/* Filter Options */}
          <div 
            className={`overflow-hidden transition-all duration-500 ${showFilters ? 'max-h-96 mt-4' : 'max-h-0'}`}
          >
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-4">
              {/* Genre Filter */}
              <div>
                <span className="text-sm text-gray-400 mb-2 block">Genre</span>
                <div className="flex flex-wrap gap-2">
                  {genres.map((genre) => (
                    <button
                      key={genre}
                      onClick={() => setSelectedGenre(selectedGenre === genre ? null : genre)}
                      className={`px-3 py-1 rounded-full text-sm transition-all duration-300 ${
                        selectedGenre === genre
                          ? 'bg-[#7c3aed] text-white'
                          : 'bg-white/5 text-gray-300 hover:bg-white/10'
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              {/* Platform Filter */}
              <div>
                <span className="text-sm text-gray-400 mb-2 block">Platform</span>
                <div className="flex flex-wrap gap-2">
                  {streamingPlatforms.map((platform) => (
                    <button
                      key={platform.name}
                      onClick={() => setSelectedPlatform(selectedPlatform === platform.name ? null : platform.name)}
                      className={`px-3 py-1 rounded-full text-sm transition-all duration-300 ${
                        selectedPlatform === platform.name
                          ? 'bg-[#f59e0b] text-white'
                          : 'bg-white/5 text-gray-300 hover:bg-white/10'
                      }`}
                    >
                      {platform.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Status Filter */}
              <div>
                <span className="text-sm text-gray-400 mb-2 block">Status</span>
                <div className="flex flex-wrap gap-2">
                  {['Ongoing', 'Completed', 'Upcoming'].map((status) => (
                    <button
                      key={status}
                      onClick={() => setSelectedStatus(selectedStatus === status ? null : status)}
                      className={`px-3 py-1 rounded-full text-sm transition-all duration-300 ${
                        selectedStatus === status
                          ? 'bg-[#ec4899] text-white'
                          : 'bg-white/5 text-gray-300 hover:bg-white/10'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 text-gray-400">
          Showing <span className="text-white font-semibold">{filteredAnime.length}</span> anime
        </div>

        {/* Anime Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
          {filteredAnime.map((anime, index) => (
            <div
              key={anime.id}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${300 + index * 50}ms, 
                             transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${300 + index * 50}ms`,
              }}
            >
              <div
                className="group relative rounded-xl overflow-hidden cursor-pointer bg-[#1a1033] border border-white/10 transition-all duration-500"
                onMouseEnter={() => setHoveredAnime(anime.id)}
                onMouseLeave={() => setHoveredAnime(null)}
                onClick={() => onAnimeClick(anime)}
                style={{
                  transform: hoveredAnime === anime.id ? 'translateY(-8px) scale(1.02)' : 'translateY(0) scale(1)',
                  boxShadow: hoveredAnime === anime.id ? '0 20px 40px rgba(124, 58, 237, 0.3)' : 'none',
                }}
              >
                {/* Image */}
                <div className="relative aspect-[2/3] overflow-hidden">
                  <img
                    src={anime.image}
                    alt={anime.title}
                    className="w-full h-full object-cover transition-transform duration-700"
                    style={{
                      transform: hoveredAnime === anime.id ? 'scale(1.1)' : 'scale(1)',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1033] via-transparent to-transparent" />

                  {/* Rating Badge */}
                  <div className="absolute top-2 right-2 flex items-center gap-1 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-full">
                    <Star className="w-3 h-3 text-[#f59e0b] fill-[#f59e0b]" />
                    <span className="text-xs font-semibold">{anime.rating}</span>
                  </div>

                  {/* Status Badge */}
                  <div className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-medium ${
                    anime.status === 'Ongoing' ? 'bg-green-500/80 text-white' :
                    anime.status === 'Completed' ? 'bg-blue-500/80 text-white' :
                    'bg-purple-500/80 text-white'
                  }`}>
                    {anime.status}
                  </div>

                  {/* Play Button */}
                  <div 
                    className="absolute inset-0 flex items-center justify-center transition-all duration-500"
                    style={{
                      opacity: hoveredAnime === anime.id ? 1 : 0,
                      background: 'rgba(0, 0, 0, 0.5)',
                    }}
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#ec4899] flex items-center justify-center transition-transform duration-300 hover:scale-110">
                      <Play className="w-5 h-5 text-white ml-0.5" fill="white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-3">
                  <h3 className="text-sm font-bold font-['Outfit'] text-white mb-1 line-clamp-1 group-hover:text-[#7c3aed] transition-colors duration-300">
                    {anime.title}
                  </h3>
                  <p className="text-xs text-gray-500 mb-2">
                    {anime.episodes} eps • {anime.year}
                  </p>
                  
                  {/* Platforms */}
                  <div className="flex gap-1">
                    {anime.platforms.slice(0, 3).map((platform) => (
                      <span 
                        key={platform}
                        className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-[10px]"
                        title={platform}
                      >
                        {platform.charAt(0)}
                      </span>
                    ))}
                    {anime.platforms.length > 3 && (
                      <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center text-[10px] text-gray-400">
                        +{anime.platforms.length - 3}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredAnime.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-gray-500" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No anime found</h3>
            <p className="text-gray-400 mb-4">Try adjusting your filters or search query</p>
            <button
              onClick={clearFilters}
              className="btn-primary-amane"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
