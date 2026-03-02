import { useEffect } from 'react';
import { streamingPlatforms } from '../data/animeData';
import type { Anime } from '../data/animeData';
import { X, Star, Calendar, Film, Play, ExternalLink, Clock, TrendingUp } from 'lucide-react';

interface AnimeDetailModalProps {
  anime: Anime;
  onClose: () => void;
}

export default function AnimeDetailModal({ anime, onClose }: AnimeDetailModalProps) {
  // Close on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  const getPlatformColor = (platformName: string) => {
    const platform = streamingPlatforms.find(p => p.name === platformName);
    return platform?.color || '#7c3aed';
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/90 backdrop-blur-xl"
        style={{
          animation: 'fadeIn 0.3s ease',
        }}
      />

      {/* Modal */}
      <div 
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#1a1033] border border-white/10"
        onClick={(e) => e.stopPropagation()}
        style={{
          animation: 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-[#7c3aed] transition-all duration-300"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Image */}
        <div className="relative h-64 sm:h-80 overflow-hidden">
          <img
            src={anime.image}
            alt={anime.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1033] via-[#1a1033]/50 to-transparent" />
          
          {/* Title Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
            {anime.japaneseTitle && (
              <p className="text-sm text-gray-400 mb-1">{anime.japaneseTitle}</p>
            )}
            <h2 className="text-3xl sm:text-4xl font-bold font-['Outfit'] text-white mb-2">
              {anime.title}
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#f59e0b]/20 border border-[#f59e0b]/50 text-[#fbbf24] text-sm">
                <Star className="w-4 h-4 fill-[#f59e0b]" />
                {anime.rating}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm ${
                anime.status === 'Ongoing' ? 'bg-green-500/20 border border-green-500/50 text-green-400' :
                anime.status === 'Completed' ? 'bg-blue-500/20 border border-blue-500/50 text-blue-400' :
                'bg-purple-500/20 border border-purple-500/50 text-purple-400'
              }`}>
                {anime.status}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 text-gray-300 text-sm">
                {anime.year}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white/5 text-center">
              <Film className="w-5 h-5 text-[#7c3aed] mx-auto mb-2" />
              <p className="text-xl font-bold text-white">{anime.episodes}</p>
              <p className="text-xs text-gray-400">Episodes</p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 text-center">
              <Calendar className="w-5 h-5 text-[#ec4899] mx-auto mb-2" />
              <p className="text-xl font-bold text-white">{anime.year}</p>
              <p className="text-xs text-gray-400">Released</p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 text-center">
              <Clock className="w-5 h-5 text-[#f59e0b] mx-auto mb-2" />
              <p className="text-xl font-bold text-white">24m</p>
              <p className="text-xs text-gray-400">Per Episode</p>
            </div>
          </div>

          {/* Synopsis */}
          <div>
            <h3 className="text-lg font-bold font-['Outfit'] text-white mb-3">Synopsis</h3>
            <p className="text-gray-300 leading-relaxed">{anime.synopsis}</p>
          </div>

          {/* Genres */}
          <div>
            <h3 className="text-lg font-bold font-['Outfit'] text-white mb-3">Genres</h3>
            <div className="flex flex-wrap gap-2">
              {anime.genres.map((genre) => (
                <span 
                  key={genre}
                  className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm hover:bg-[#7c3aed]/20 hover:border-[#7c3aed]/50 transition-all duration-300 cursor-pointer"
                >
                  {genre}
                </span>
              ))}
            </div>
          </div>

          {/* Where to Watch */}
          <div>
            <h3 className="text-lg font-bold font-['Outfit'] text-white mb-3">Where to Watch</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {anime.platforms.map((platformName) => {
                const platform = streamingPlatforms.find(p => p.name === platformName);
                const color = getPlatformColor(platformName);
                return (
                  <a
                    key={platformName}
                    href={platform?.url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300"
                  >
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold transition-transform duration-300 group-hover:scale-110"
                      style={{ background: color }}
                    >
                      {platformName.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{platformName}</p>
                      <p className="text-xs text-gray-400">Watch Now</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors duration-300" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="flex-1 btn-primary-amane flex items-center justify-center gap-2">
              <Play className="w-5 h-5" />
              Watch Trailer
            </button>
            <button className="flex-1 btn-secondary-amane flex items-center justify-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Add to List
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { 
            opacity: 0;
            transform: translateY(50px) scale(0.95);
          }
          to { 
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
}
