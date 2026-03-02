import { useEffect, useRef, useState } from 'react';

const charactersData = [
  {
    id: 1,
    name: 'Naruto Uzumaki',
    series: 'Naruto',
    description: 'The ninja who never gives up',
    image: '/images/char-naruto.jpg',
    color: '#ff6b35',
  },
  {
    id: 2,
    name: 'Goku',
    series: 'Dragon Ball',
    description: 'The Saiyan warrior',
    image: '/images/char-goku.jpg',
    color: '#f7931e',
  },
  {
    id: 3,
    name: 'Monkey D. Luffy',
    series: 'One Piece',
    description: 'The future Pirate King',
    image: '/images/char-luffy.jpg',
    color: '#ff4444',
  },
  {
    id: 4,
    name: 'Light Yagami',
    series: 'Death Note',
    description: 'The genius with a death note',
    image: '/images/char-light.jpg',
    color: '#8b0000',
  },
  {
    id: 5,
    name: 'Spike Spiegel',
    series: 'Cowboy Bebop',
    description: 'The space cowboy',
    image: '/images/char-spike.jpg',
    color: '#4a90d9',
  },
  {
    id: 6,
    name: 'Edward Elric',
    series: 'Fullmetal Alchemist',
    description: 'The Fullmetal Alchemist',
    image: '/images/char-edward.jpg',
    color: '#c41e3a',
  },
  {
    id: 7,
    name: 'Sailor Moon',
    series: 'Sailor Moon',
    description: 'Guardian of love and justice',
    image: '/images/char-sailor-moon.jpg',
    color: '#ff69b4',
  },
];

export default function Characters() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredChar, setHoveredChar] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="characters"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255, 107, 53, 0.15) 0%, transparent 50%),
                              radial-gradient(circle at 80% 80%, rgba(247, 147, 30, 0.1) 0%, transparent 50%)`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl sm:text-5xl font-bold font-['Exo'] mb-4"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <span className="gradient-text">ICONIC CHARACTERS</span>
          </h2>
          <p
            className="text-gray-400 text-lg max-w-xl mx-auto"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.5s ease 200ms, transform 0.5s ease 200ms',
            }}
          >
            Meet the legends that defined anime
          </p>
        </div>

        {/* Characters Grid - Honeycomb Style */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {charactersData.map((character, index) => {
            const isLastRow = index >= 4;
            const offsetClass = isLastRow && index === 4 ? 'lg:col-start-2' : '';
            
            return (
              <div
                key={character.id}
                className={`relative group ${offsetClass}`}
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'scale(1) rotate(0deg)' : 'scale(0) rotate(180deg)',
                  transition: `opacity 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) ${100 + index * 80}ms, 
                               transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) ${100 + index * 80}ms`,
                }}
                onMouseEnter={() => setHoveredChar(character.id)}
                onMouseLeave={() => setHoveredChar(null)}
              >
                <div 
                  className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer transition-all duration-500"
                  style={{
                    transform: hoveredChar === character.id 
                      ? 'scale(1.08) translateZ(50px)' 
                      : 'scale(1) translateZ(0)',
                    boxShadow: hoveredChar === character.id 
                      ? `0 20px 40px ${character.color}40` 
                      : '0 10px 30px rgba(0, 0, 0, 0.3)',
                  }}
                >
                  {/* Image */}
                  <img
                    src={character.image}
                    alt={character.name}
                    className="w-full h-full object-cover transition-transform duration-700"
                    style={{
                      transform: hoveredChar === character.id ? 'scale(1.15)' : 'scale(1)',
                    }}
                  />

                  {/* Gradient Overlay */}
                  <div 
                    className="absolute inset-0 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(to top, ${character.color}90 0%, transparent 60%, transparent 100%)`,
                      opacity: hoveredChar === character.id ? 1 : 0.7,
                    }}
                  />

                  {/* Border Glow */}
                  <div 
                    className="absolute inset-0 rounded-2xl transition-opacity duration-500 pointer-events-none"
                    style={{
                      boxShadow: `inset 0 0 0 2px ${hoveredChar === character.id ? character.color : 'transparent'}`,
                      opacity: hoveredChar === character.id ? 1 : 0,
                    }}
                  />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                    <span 
                      className="text-xs font-medium uppercase tracking-wider transition-colors duration-300"
                      style={{ color: character.color }}
                    >
                      {character.series}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold font-['Exo'] text-white mt-1 mb-1">
                      {character.name}
                    </h3>
                    <p 
                      className="text-sm text-gray-200 transition-all duration-500"
                      style={{
                        opacity: hoveredChar === character.id ? 1 : 0,
                        transform: hoveredChar === character.id ? 'translateY(0)' : 'translateY(10px)',
                      }}
                    >
                      {character.description}
                    </p>
                  </div>

                  {/* Corner Accent */}
                  <div 
                    className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500"
                    style={{
                      background: character.color,
                      opacity: hoveredChar === character.id ? 1 : 0,
                      transform: hoveredChar === character.id ? 'scale(1)' : 'scale(0)',
                    }}
                  >
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
