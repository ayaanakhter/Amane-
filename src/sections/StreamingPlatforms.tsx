import { useEffect, useRef, useState } from 'react';
import { streamingPlatforms, getAnimeByPlatform } from '../data/animeData';
import { ExternalLink, Tv } from 'lucide-react';

export default function StreamingPlatforms() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredPlatform, setHoveredPlatform] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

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

  const getAnimeCount = (platformName: string) => {
    return getAnimeByPlatform(platformName).length;
  };

  return (
    <section
      id="platforms"
      ref={sectionRef}
      className="relative py-20 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-bg-amane opacity-50" />
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.1) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-[#7c3aed]/30 mb-4"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <Tv className="w-4 h-4 text-[#7c3aed]" />
            <span className="text-sm text-gray-300">Streaming Partners</span>
          </div>
          
          <h2
            className="text-4xl sm:text-5xl font-bold font-['Outfit'] mb-4"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.6s ease 100ms, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 100ms',
            }}
          >
            <span className="gradient-text">Where to Watch</span>
          </h2>
          
          <p
            className="text-gray-400 text-lg max-w-xl mx-auto"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.5s ease 200ms, transform 0.5s ease 200ms',
            }}
          >
            Find your favorite anime across all major streaming platforms
          </p>
        </div>

        {/* Platforms Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {streamingPlatforms.map((platform, index) => (
            <a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.9)',
                transition: `opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${300 + index * 50}ms, 
                             transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${300 + index * 50}ms`,
              }}
              onMouseEnter={() => setHoveredPlatform(platform.name)}
              onMouseLeave={() => setHoveredPlatform(null)}
            >
              <div 
                className="relative p-6 rounded-2xl bg-white/5 border border-white/10 transition-all duration-500 overflow-hidden"
                style={{
                  transform: hoveredPlatform === platform.name ? 'translateY(-8px) scale(1.05)' : 'translateY(0) scale(1)',
                  boxShadow: hoveredPlatform === platform.name ? `0 20px 40px ${platform.color}40` : 'none',
                  borderColor: hoveredPlatform === platform.name ? platform.color : 'rgba(255,255,255,0.1)',
                }}
              >
                {/* Platform Icon */}
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 transition-all duration-300"
                  style={{ 
                    background: platform.color,
                    transform: hoveredPlatform === platform.name ? 'scale(1.1)' : 'scale(1)',
                  }}
                >
                  <span className="text-white font-bold text-lg">
                    {platform.name.charAt(0)}
                  </span>
                </div>

                {/* Platform Name */}
                <h3 className="text-sm font-semibold text-center text-white mb-1">
                  {platform.name}
                </h3>

                {/* Anime Count */}
                <p className="text-xs text-gray-400 text-center">
                  {getAnimeCount(platform.name)} titles
                </p>

                {/* Hover Overlay */}
                <div 
                  className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <ExternalLink className="w-6 h-6 text-white" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Stats Bar */}
        <div 
          className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.5s ease 800ms, transform 0.5s ease 800ms',
          }}
        >
          <div className="flex flex-wrap items-center justify-center gap-8">
            <div className="text-center">
              <span className="text-3xl font-bold gradient-gold">8+</span>
              <p className="text-sm text-gray-400">Major Platforms</p>
            </div>
            <div className="w-px h-12 bg-white/10 hidden sm:block" />
            <div className="text-center">
              <span className="text-3xl font-bold gradient-text">50K+</span>
              <p className="text-sm text-gray-400">Total Titles</p>
            </div>
            <div className="w-px h-12 bg-white/10 hidden sm:block" />
            <div className="text-center">
              <span className="text-3xl font-bold gradient-purple-gold">190+</span>
              <p className="text-sm text-gray-400">Countries</p>
            </div>
            <div className="w-px h-12 bg-white/10 hidden sm:block" />
            <div className="text-center">
              <span className="text-3xl font-bold text-[#ec4899]">Free</span>
              <p className="text-sm text-gray-400">Forever</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
