'use client';

import { useState, useEffect } from 'react';
import SoundAmbiance from '@/components/common/SoundAmbiance';
import { Menu, X, Coffee } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-espresso/90 border-b border-roasted-coffee/60 py-4 backdrop-blur-md shadow-2xl'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between">
        {/* Brand Logo & Monogram */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="CREMA — Return to top of page"
          className="group flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-caramel rounded-lg"
          data-magnetic="true"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-golden-caramel/40 bg-chocolate/60 text-golden-caramel transition-transform duration-300 group-hover:scale-105">
            <Coffee className="h-4 w-4" />
          </div>
          <div>
            <span className="font-serif text-2xl tracking-[0.2em] font-bold text-milk-foam block leading-none">
              CREMA
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-warm-crema/85 block mt-1">
              The Art of Coffee
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 font-sans text-xs uppercase tracking-[0.22em] font-medium text-warm-crema/90"
        >
          <a
            href="#storytelling"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('storytelling');
            }}
            className="hover:text-golden-caramel transition-colors"
          >
            The Journey
          </a>
          <a
            href="#collection"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('collection');
            }}
            className="hover:text-golden-caramel transition-colors"
          >
            Coffee Archive
          </a>
          <a
            href="#brew-lab"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('brew-lab');
            }}
            className="hover:text-golden-caramel transition-colors"
          >
            The Acclaim
          </a>
          <a
            href="#craftsmanship"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('craftsmanship');
            }}
            className="hover:text-golden-caramel transition-colors"
          >
            Heritage
          </a>
        </nav>

        {/* Right Action: Sound Ambiance & Mobile Menu Trigger */}
        <div className="flex items-center gap-4">
          <SoundAmbiance />

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-golden-caramel/40 bg-chocolate/60 text-warm-crema hover:text-milk-foam"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden border-b border-roasted-coffee/80 bg-espresso/95 px-6 py-6 backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-300"
        >
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col gap-4 font-sans text-xs uppercase tracking-[0.22em] font-medium text-warm-crema"
          >
            <a
              href="#storytelling"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('storytelling');
              }}
              className="text-left py-2 border-b border-roasted-coffee/40 hover:text-golden-caramel"
            >
              The Journey
            </a>
            <a
              href="#collection"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('collection');
              }}
              className="text-left py-2 border-b border-roasted-coffee/40 hover:text-golden-caramel"
            >
              Coffee Archive
            </a>
            <a
              href="#brew-lab"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('brew-lab');
              }}
              className="text-left py-2 border-b border-roasted-coffee/40 hover:text-golden-caramel"
            >
              The Acclaim
            </a>
            <a
              href="#craftsmanship"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('craftsmanship');
              }}
              className="text-left py-2 hover:text-golden-caramel"
            >
              Heritage
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
