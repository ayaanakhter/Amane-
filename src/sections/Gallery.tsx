import { useEffect, useRef, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const galleryImages = [
  {
    id: 1,
    src: '/images/gallery-1.jpg',
    title: 'Epic Battle',
    category: 'Action',
    aspect: 'landscape',
  },
  {
    id: 2,
    src: '/images/gallery-2.jpg',
    title: 'Determined Warrior',
    category: 'Character',
    aspect: 'portrait',
  },
  {
    id: 3,
    src: '/images/gallery-3.jpg',
    title: 'Cherry Blossom Dreams',
    category: 'Landscape',
    aspect: 'landscape',
  },
  {
    id: 4,
    src: '/images/gallery-4.jpg',
    title: 'Lightning Strike',
    category: 'Action',
    aspect: 'portrait',
  },
  {
    id: 5,
    src: '/images/gallery-5.jpg',
    title: 'Heroes Assemble',
    category: 'Team',
    aspect: 'landscape',
  },
  {
    id: 6,
    src: '/images/gallery-6.jpg',
    title: 'Power Awakening',
    category: 'Transformation',
    aspect: 'portrait',
  },
  {
    id: 7,
    src: '/images/gallery-7.jpg',
    title: 'Moonlit Romance',
    category: 'Romance',
    aspect: 'landscape',
  },
  {
    id: 8,
    src: '/images/gallery-8.jpg',
    title: 'Dark Throne',
    category: 'Villain',
    aspect: 'portrait',
  },
  {
    id: 9,
    src: '/images/gallery-9.jpg',
    title: 'Final Confrontation',
    category: 'Climax',
    aspect: 'landscape',
  },
];

export default function Gallery() {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);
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

  // Close lightbox on escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
      }
    };

    if (selectedImage) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [selectedImage]);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative py-24 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-950 to-black" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl sm:text-5xl font-bold font-['Exo'] mb-4"
            style={{
              opacity: isVisible ? 1 : 0,
              transition: 'opacity 1s ease',
            }}
          >
            <span className="gradient-text">VISUAL GALLERY</span>
          </h2>
          <p
            className="text-gray-400 text-lg max-w-xl mx-auto"
            style={{
              opacity: isVisible ? 1 : 0,
              transition: 'opacity 0.5s ease 200ms',
            }}
          >
            Stunning moments from your favorite anime
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className="break-inside-avoid"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0) rotateX(0)' : 'translateY(100px) rotateX(15deg)',
                transition: `opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${100 + index * 80}ms, 
                             transform 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${100 + index * 80}ms`,
              }}
            >
              <div
                className="relative group cursor-pointer overflow-hidden rounded-xl"
                onMouseEnter={() => setHoveredImage(image.id)}
                onMouseLeave={() => setHoveredImage(null)}
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  className="w-full object-cover transition-transform duration-700"
                  style={{
                    transform: hoveredImage === image.id ? 'scale(1.05)' : 'scale(1)',
                  }}
                />

                {/* Overlay */}
                <div 
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500"
                  style={{
                    opacity: hoveredImage === image.id ? 1 : 0.3,
                  }}
                />

                {/* Zoom Icon */}
                <div 
                  className="absolute inset-0 flex items-center justify-center transition-all duration-500"
                  style={{
                    opacity: hoveredImage === image.id ? 1 : 0,
                    transform: hoveredImage === image.id ? 'scale(1)' : 'scale(0.5)',
                  }}
                >
                  <div className="w-14 h-14 rounded-full bg-[#ff6b35]/90 flex items-center justify-center">
                    <ZoomIn className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Content */}
                <div 
                  className="absolute bottom-0 left-0 right-0 p-4 transition-all duration-500"
                  style={{
                    opacity: hoveredImage === image.id ? 1 : 0,
                    transform: hoveredImage === image.id ? 'translateY(0)' : 'translateY(20px)',
                  }}
                >
                  <span className="text-xs text-[#ff6b35] font-medium uppercase tracking-wider">
                    {image.category}
                  </span>
                  <h3 className="text-lg font-bold font-['Exo'] text-white">
                    {image.title}
                  </h3>
                </div>

                {/* Border Glow */}
                <div 
                  className="absolute inset-0 rounded-xl transition-opacity duration-500 pointer-events-none"
                  style={{
                    boxShadow: 'inset 0 0 0 2px rgba(255, 107, 53, 0.5)',
                    opacity: hoveredImage === image.id ? 1 : 0,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/95 backdrop-blur-xl"
            style={{
              animation: 'fadeIn 0.3s ease',
            }}
          />

          {/* Close Button */}
          <button
            className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center transition-all duration-300 hover:bg-[#ff6b35] hover:scale-110"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-6 h-6 text-white" />
          </button>

          {/* Image Container */}
          <div 
            className="relative max-w-5xl max-h-[90vh] w-full"
            onClick={(e) => e.stopPropagation()}
            style={{
              animation: 'scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="w-full h-full object-contain rounded-lg"
            />
            
            {/* Image Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent rounded-b-lg">
              <span className="text-sm text-[#ff6b35] font-medium uppercase tracking-wider">
                {selectedImage.category}
              </span>
              <h3 className="text-2xl font-bold font-['Exo'] text-white mt-1">
                {selectedImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { 
            opacity: 0;
            transform: scale(0.9);
          }
          to { 
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
}
