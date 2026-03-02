import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Play, TrendingUp, Globe, Zap } from 'lucide-react';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 200);
    return () => clearTimeout(timer);
  }, []);

  // Particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      color: string;
    }

    const particles: Particle[] = [];
    const particleCount = 60;
    const colors = ['#7c3aed', '#ec4899', '#f59e0b', '#a78bfa'];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -Math.random() * 0.3 - 0.1,
        size: Math.random() * 3 + 1,
        alpha: Math.random() * 0.5 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let animationId: number;
    let frameCount = 0;

    const animate = () => {
      frameCount++;
      if (frameCount % 2 !== 0) {
        animationId = requestAnimationFrame(animate);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.y < -10) {
          particle.y = canvas.height + 10;
          particle.x = Math.random() * canvas.width;
        }
        if (particle.x < -10) particle.x = canvas.width + 10;
        if (particle.x > canvas.width + 10) particle.x = -10;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = particle.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const handleExploreClick = () => {
    const browseSection = document.querySelector('#browse');
    if (browseSection) {
      browseSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTrendingClick = () => {
    const trendingSection = document.querySelector('#trending');
    if (trendingSection) {
      trendingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stats = [
    { icon: Play, value: '3,200+', label: 'Tracked Series' },
    { icon: Globe, value: '8', label: 'Major Platforms' },
    { icon: TrendingUp, value: 'Hourly', label: 'Updates' },
    { icon: Zap, value: 'Free', label: 'No Ads' },
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-10 pointer-events-none"
      />

      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-amane.jpg"
          alt="Amane Anime Universe"
          className="w-full h-full object-cover"
          style={{
            transform: isLoaded ? 'scale(1)' : 'scale(1.1)',
            opacity: isLoaded ? 1 : 0,
            transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 1s ease',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f0a1e] via-[#0f0a1e]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0a1e] via-transparent to-[#0f0a1e]/50" />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-[#7c3aed]/30 mb-6"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.6s ease 200ms, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) 200ms',
            }}
          >
            <span className="w-2 h-2 rounded-full bg-[#7c3aed] animate-pulse" />
            <span className="text-sm text-gray-300">Your Ultimate Anime Streaming Guide</span>
          </div>

          {/* Headline */}
          <h1
            className="text-5xl sm:text-6xl md:text-7xl font-bold font-['Outfit'] leading-tight mb-6"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 300ms, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 300ms',
            }}
          >
            <span className="text-white">Discover Where to</span>
            <br />
            <span 
              className="gradient-purple-gold text-glow"
            >
              Watch Anime
            </span>
          </h1>

          {/* Subheadline */}
          <p
            className="text-lg sm:text-xl text-gray-300 mb-8 max-w-xl leading-relaxed"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.6s ease 500ms, transform 0.6s ease 500ms',
            }}
          >
            Find your favorite anime across Netflix, Crunchyroll, Funimation, and more. 
            Track what&apos;s trending and never miss a new release.
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-wrap gap-4 mb-12"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.5s ease 700ms, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) 700ms',
            }}
          >
            <button
              onClick={handleExploreClick}
              className="group btn-primary-amane flex items-center gap-2"
            >
              Start Exploring
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              onClick={handleTrendingClick}
              className="btn-secondary-amane flex items-center gap-2"
            >
              <TrendingUp className="w-5 h-5" />
              Trending Now
            </button>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-2 sm:grid-cols-4 gap-6"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.5s ease 900ms, transform 0.5s ease 900ms',
            }}
          >
            {stats.map((stat, index) => (
              <div 
                key={stat.label}
                className="text-center sm:text-left"
                style={{
                  animationDelay: `${1000 + index * 100}ms`,
                }}
              >
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                  <stat.icon className="w-4 h-4 text-[#7c3aed]" />
                  <span className="text-2xl sm:text-3xl font-bold font-['Outfit'] gradient-gold">
                    {stat.value}
                  </span>
                </div>
                <span className="text-sm text-gray-400">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0f0a1e] to-transparent z-20" />
    </section>
  );
}
