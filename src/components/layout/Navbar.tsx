'use client';

import { useState, useEffect } from 'react';
import SoundAmbiance from '@/components/common/SoundAmbiance';
import { Menu, X, Coffee, Sparkles } from 'lucide-react';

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
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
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
            <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-warm-crema/70 block mt-1">
              The Art of Coffee
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-[0.2em] text-warm-crema/80">
          <button
            onClick={() => scrollTo('storytelling')}
            className="hover:text-golden-caramel transition-colors"
          >
            The Journey
          </button>
          <button
            onClick={() => scrollTo('collection')}
            className="hover:text-golden-caramel transition-colors"
          >
            Coffee Archive
          </button>
          <button
            onClick={() => scrollTo('brew-lab')}
            className="hover:text-golden-caramel transition-colors"
          >
            Brew Lab
          </button>
          <button
            onClick={() => scrollTo('craftsmanship')}
            className="hover:text-golden-caramel transition-colors"
          >
            Heritage
          </button>
        </nav>

        {/* Right Action: Sound Ambiance, Replay Intro & Mobile Menu Trigger */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              try {
                sessionStorage.removeItem('crema_cinematic_intro_seen');
              } catch {}
              window.dispatchEvent(new CustomEvent('replay-crema-intro'));
            }}
            title="Rejouer l'introduction cinématique"
            aria-label="Rejouer l'introduction cinématique"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-golden-caramel/40 bg-chocolate/50 hover:bg-chocolate/80 hover:border-golden-caramel px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-warm-crema/90 hover:text-milk-foam transition-all shadow-sm"
          >
            <Sparkles className="h-3 w-3 text-golden-caramel animate-pulse" />
            <span>Intro</span>
          </button>

          <SoundAmbiance />

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-golden-caramel/40 bg-chocolate/60 text-warm-crema hover:text-milk-foam"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-roasted-coffee/80 bg-espresso/95 px-6 py-6 backdrop-blur-xl animate-in fade-in slide-in-from-top-4 duration-300">
          <nav className="flex flex-col gap-4 font-mono text-xs uppercase tracking-[0.2em] text-warm-crema">
            <button
              onClick={() => scrollTo('storytelling')}
              className="text-left py-2 border-b border-roasted-coffee/40 hover:text-golden-caramel"
            >
              The Journey
            </button>
            <button
              onClick={() => scrollTo('collection')}
              className="text-left py-2 border-b border-roasted-coffee/40 hover:text-golden-caramel"
            >
              Coffee Archive
            </button>
            <button
              onClick={() => scrollTo('brew-lab')}
              className="text-left py-2 border-b border-roasted-coffee/40 hover:text-golden-caramel"
            >
              Brew Lab
            </button>
            <button
              onClick={() => scrollTo('craftsmanship')}
              className="text-left py-2 border-b border-roasted-coffee/40 hover:text-golden-caramel"
            >
              Heritage & Science
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                try {
                  sessionStorage.removeItem('crema_cinematic_intro_seen');
                } catch {}
                window.dispatchEvent(new CustomEvent('replay-crema-intro'));
              }}
              className="text-left py-2 text-golden-caramel flex items-center gap-2"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Rejouer l&apos;Introduction</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
