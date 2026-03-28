import { useEffect, useState } from 'react';
import { Shield, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'The Eye', href: '#hero' },
  { label: 'Data Harvest', href: '#harvest' },
  { label: 'Surveillance', href: '#grid' },
  { label: 'Arsenal', href: '#arsenal' },
  { label: 'Encrypt', href: '#lock' },
  { label: 'Join', href: '#manifesto' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isScrolled 
            ? 'bg-alert-dark/90 backdrop-blur-lg border-b border-white/10' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a 
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#hero');
              }}
              className="flex items-center gap-2 group"
            >
              <div className="w-8 h-8 bg-alert-red rounded flex items-center justify-center group-hover:scale-110 transition-transform">
                <Shield className="w-5 h-5 text-black" />
              </div>
              <span className="font-heading font-bold text-white text-lg">
                PRIVACY
              </span>
            </a>

            {/* Desktop navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="text-white/60 text-sm hover:text-alert-red transition-colors uppercase tracking-wider"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Status indicator */}
            <div className="hidden md:flex items-center gap-2">
              <div className="w-2 h-2 bg-alert-red rounded-full animate-pulse" />
              <span className="text-alert-red text-xs uppercase tracking-wider">Live</span>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center text-white"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div 
        className={`fixed inset-0 z-[99] bg-alert-dark/98 backdrop-blur-xl transition-all duration-500 md:hidden ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(link.href);
              }}
              className="font-heading text-2xl text-white/80 hover:text-alert-red transition-colors uppercase tracking-wider"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
