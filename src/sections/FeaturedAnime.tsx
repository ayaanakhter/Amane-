import { useEffect, useRef, useState } from 'react';
import { Star, Play } from 'lucide-react';

const animeData = [
  {
    id: 1,
    title: 'Attack on Titan',
    genre: 'Action / Drama',
    description: "Humanity's fight for survival against towering giants.",
    image: '/images/anime-attack-on-titan.jpg',
    rating: 9.8,
    episodes: 87,
  },
  {
    id: 2,
    title: 'Demon Slayer',
    genre: 'Action / Fantasy',
    description: "A brother's quest to save his sister from a demon curse.",
    image: '/images/anime-demon-slayer.jpg',
    rating: 9.7,
    episodes: 55,
  },
  {
    id: 3,
    title: 'Jujutsu Kaisen',
    genre: 'Action / Supernatural',
    description: 'Cursed energy and sorcery in modern-day Tokyo.',
    image: '/images/anime-jujutsu-kaisen.jpg',
    rating: 9.6,
    episodes: 47,
  },
  {
    id: 4,
    title: 'My Hero Academia',
    genre: 'Action / Adventure',
    description: 'The path to becoming a hero in a world of quirks.',
    image: '/images/anime-my-hero-academia.jpg',
    rating: 9.5,
    episodes: 138,
  },
];

export default function FeaturedAnime() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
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

  return (
    <section
      id="anime"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      {/* Background Grid */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      
      {/* Radial Gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(255, 107, 53, 0.1) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl sm:text-5xl font-bold font-['Exo'] mb-4"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <span className="gradient-text">FEATURED ANIME</span>
          </h2>
          <p
            className="text-gray-400 text-lg max-w-xl mx-auto"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.5s ease 200ms, transform 0.5s ease 200ms',
            }}
          >
            Handpicked series you can&apos;t miss
          </p>
        </div>

        {/* Cards Grid */}
        <div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 perspective-1200"
        >
          {animeData.map((anime, index) => (
            <div
              key={anime.id}
              className="group relative preserve-3d"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible 
                  ? `rotateY(0deg) translateZ(50px)` 
                  : `rotateY(-90deg) translateZ(0)`,
                transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${300 + index * 120}ms, 
                             transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${300 + index * 120}ms`,
              }}
              onMouseEnter={() => setHoveredCard(anime.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div 
                className={`relative bg-gradient-to-b from-gray-900 to-black rounded-2xl overflow-hidden border border-white/10 transition-all duration-500 ${
                  hoveredCard === anime.id 
                    ? 'border-[#ff6b35]/50 shadow-2xl' 
                    : ''
                }`}
                style={{
                  transform: hoveredCard === anime.id 
                    ? 'translateY(-15px) rotateX(5deg) scale(1.03)' 
                    : 'translateY(0) rotateX(0) scale(1)',
                  boxShadow: hoveredCard === anime.id 
                    ? '0 25px 50px rgba(255, 107, 53, 0.3)' 
                    : 'none',
                }}
              >
                {/* Shine Effect */}
                <div className="shine-effect absolute inset-0 z-20 pointer-events-none" />

                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={anime.image}
                    alt={anime.title}
                    className="w-full h-full object-cover transition-transform duration-700"
                    style={{
                      transform: hoveredCard === anime.id ? 'scale(1.1)' : 'scale(1)',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  
                  {/* Rating Badge */}
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/70 backdrop-blur-sm px-2 py-1 rounded-full">
                    <Star className="w-4 h-4 text-[#ff6b35] fill-[#ff6b35]" />
                    <span className="text-sm font-semibold">{anime.rating}</span>
                  </div>

                  {/* Play Button Overlay */}
                  <div 
                    className="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
                    style={{
                      opacity: hoveredCard === anime.id ? 1 : 0,
                      background: 'rgba(0, 0, 0, 0.4)',
                    }}
                  >
                    <button className="w-14 h-14 rounded-full bg-gradient-to-r from-[#ff6b35] to-[#f7931e] flex items-center justify-center transition-transform duration-300 hover:scale-110">
                      <Play className="w-6 h-6 text-white ml-1" fill="white" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <span className="text-xs text-[#ff6b35] font-medium uppercase tracking-wider">
                    {anime.genre}
                  </span>
                  <h3 className="text-xl font-bold font-['Exo'] mt-2 mb-2 text-white group-hover:text-[#ff6b35] transition-colors duration-300">
                    {anime.title}
                  </h3>
                  <p className="text-gray-400 text-sm line-clamp-2 mb-3">
                    {anime.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      {anime.episodes} Episodes
                    </span>
                    <button className="text-sm text-[#ff6b35] font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Watch Now
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
