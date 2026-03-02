import { useEffect, useRef, useState } from 'react';
import { Sparkles, Twitter, Instagram, Github, Youtube, Mail, ArrowUp, Heart } from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Browse', href: '#browse' },
  { name: 'Trending', href: '#trending' },
  { name: 'Platforms', href: '#platforms' },
];

const legalLinks = [
  { name: 'Privacy Policy', href: '#' },
  { name: 'Terms of Service', href: '#' },
  { name: 'DMCA', href: '#' },
];

const socialLinks = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Github, href: '#', label: 'GitHub' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const footerRef = useRef<HTMLElement>(null);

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

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative pt-20 pb-8 overflow-hidden"
    >
      {/* Wave Separator */}
      <div className="absolute top-0 left-0 right-0 overflow-hidden">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-16"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 1.5s ease',
          }}
        >
          <path
            d="M0,60 C300,120 600,0 900,60 C1200,120 1200,60 1200,60 L1200,120 L0,120 Z"
            fill="url(#gradient)"
            className="animate-wave"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.3" />
              <stop offset="50%" stopColor="#ec4899" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0514] via-[#0f0a1e] to-[#0f0a1e]" />
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, rgba(124, 58, 237, 0.2) 0%, transparent 60%)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.5s ease 300ms, transform 0.5s ease 300ms',
            }}
          >
            <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="inline-flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#ec4899] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span 
                className="text-2xl font-bold font-['Outfit']"
                style={{
                  background: 'linear-gradient(135deg, #7c3aed, #f59e0b)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Amane
              </span>
            </a>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your ultimate guide to discovering where to watch anime. Find your favorite series across all major streaming platforms.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-[#7c3aed] hover:text-white transition-all duration-300 hover:scale-110"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                  }}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.4s ease 400ms, transform 0.4s ease 400ms',
            }}
          >
            <h3 className="text-lg font-bold font-['Outfit'] text-white mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-gray-400 hover:text-[#7c3aed] transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-[#7c3aed] transition-all duration-300 group-hover:w-3" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.4s ease 500ms, transform 0.4s ease 500ms',
            }}
          >
            <h3 className="text-lg font-bold font-['Outfit'] text-white mb-4">Legal</h3>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#7c3aed] transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-[#7c3aed] transition-all duration-300 group-hover:w-3" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.4s ease 600ms, transform 0.4s ease 600ms',
            }}
          >
            <h3 className="text-lg font-bold font-['Outfit'] text-white mb-4">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">
              Get notified about new anime releases and platform updates.
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <div className="flex">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-l-lg text-white placeholder-gray-500 focus:outline-none focus:border-[#7c3aed] transition-colors duration-300"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-3 bg-gradient-to-r from-[#7c3aed] to-[#ec4899] rounded-r-lg font-medium text-white hover:shadow-lg hover:shadow-[#7c3aed]/30 transition-all duration-300"
                >
                  Subscribe
                </button>
              </div>
              {isSubscribed && (
                <p className="absolute -bottom-6 left-0 text-sm text-[#7c3aed]">
                  Thanks for subscribing!
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Divider */}
        <div 
          className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-8"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 0.4s ease 700ms',
          }}
        />

        {/* Bottom Bar */}
        <div 
          className="flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: 'opacity 0.4s ease 800ms',
          }}
        >
          <p className="text-gray-500 text-sm text-center sm:text-left flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-[#ec4899] fill-[#ec4899]" /> by Amane Team
          </p>
          
          <p className="text-gray-600 text-sm">
            © 2024 Amane. All rights reserved.
          </p>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#ec4899] flex items-center justify-center text-white shadow-lg shadow-[#7c3aed]/30 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-[#7c3aed]/50 z-40"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </button>

      <style>{`
        .animate-wave {
          animation: wave 8s ease-in-out infinite;
        }
        
        @keyframes wave {
          0%, 100% {
            d: path("M0,60 C300,120 600,0 900,60 C1200,120 1200,60 1200,60 L1200,120 L0,120 Z");
          }
          50% {
            d: path("M0,60 C300,0 600,120 900,60 C1200,0 1200,60 1200,60 L1200,120 L0,120 Z");
          }
        }
      `}</style>
    </footer>
  );
}
