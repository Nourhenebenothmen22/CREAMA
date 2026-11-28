'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

interface ConnoisseurReview {
  id: string;
  name: string;
  role: string;
  institution: string;
  city: string;
  initials: string;
  image: string;
  rating: number;
  score: string;
  curatedLot: string;
  quote: string;
  accentGlow: string;
}

const CONNOISSEURS: ConnoisseurReview[] = [
  {
    id: 'aurelien',
    name: 'Aurélien de Saint-Cyr',
    role: 'World Barista Champion & SCA Q-Grader',
    institution: 'Zürich Specialty Coffee Lab',
    city: 'Zürich • Switzerland',
    initials: 'ASC',
    image: '/images/critics/aurelien.jpg',
    rating: 5,
    score: '98.2 SCA PTS',
    curatedLot: 'Yirgacheffe Natural Heirloom #4',
    quote:
      'CREMA is an uncompromising masterclass in liquid thermodynamics. The 9.2-bar tiger crema retains an emulsion so dense that the volatile floral oils remain completely protected from oxidation. Truly peerless.',
    accentGlow: 'rgba(204, 151, 94, 0.25)',
  },
  {
    id: 'helene',
    name: 'Hélène Rostand',
    role: 'Senior Gastronomic Critic & Columnist',
    institution: 'Le Figaro & Michelin Guide Inspectorate',
    city: 'Paris • France',
    initials: 'HR',
    image: '/images/critics/helene.jpg',
    rating: 5,
    score: '99.0 CRITIC PTS',
    curatedLot: 'Huila Washed Geisha Reserve',
    quote:
      'In twenty-five years of culinary evaluation across three continents, I have rarely witnessed coffee elevated to the level of haute joaillerie. The first sip glides across the palate with the weight of molten silk and an enduring warm finish.',
    accentGlow: 'rgba(223, 187, 135, 0.28)',
  },
  {
    id: 'kenji',
    name: 'Kenji Takahashi',
    role: 'Master Roaster & Founder',
    institution: 'Kyoto Botanical Coffee Reserve',
    city: 'Kyoto • Japan',
    initials: 'KT',
    image: '/images/critics/kenji.jpg',
    rating: 5,
    score: '97.8 KYOTO PTS',
    curatedLot: 'Tarrazú Honey Caturra Micro-Lot',
    quote:
      'Arresting the drum roast at precisely 208.5°C preserves the crystalline terroir of high-altitude volcanic soils. There is a profound, meditative stillness in every cup. Pure harmony of heat, pressure, and biological patience.',
    accentGlow: 'rgba(238, 221, 183, 0.24)',
  },
];

export default function BrewLab() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeReview = CONNOISSEURS[activeIndex];

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % CONNOISSEURS.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + CONNOISSEURS.length) % CONNOISSEURS.length);
  }, []);

  // Smooth rolling autoplay (7 seconds) with pause on hover
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      handleNext();
    }, 7000);

    return () => clearInterval(timer);
  }, [isPaused, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  const scrollToCollection = () => {
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="brew-lab"
      ref={containerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full bg-[#0D0403] text-milk-foam py-28 md:py-36 px-4 sm:px-8 lg:px-16 border-t border-roasted-coffee/40 overflow-hidden"
      aria-label="The Sensory Acclaim Carousel"
    >
      {/* Living Ambient Lighting Reacting to Active Review */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden transition-all duration-1000">
        <motion.div
          key={activeReview.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          style={{ background: activeReview.accentGlow }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] lg:w-[1200px] h-[650px] lg:h-[850px] blur-[160px] rounded-full pointer-events-none"
        />
        <div className="absolute bottom-10 right-10 w-[450px] h-[450px] bg-roasted-coffee/20 blur-[130px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* ================================================================= */}
        {/* EDITORIAL SECTION HEADER (High Luxury, Minimalist)                */}
        {/* ================================================================= */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 md:mb-18 pb-8 border-b border-roasted-coffee/40">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-golden-caramel/40 bg-chocolate/50 px-4 py-1.5 text-xs font-mono tracking-[0.25em] text-golden-caramel backdrop-blur-md mb-4 shadow-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-ping" />
              <span>THE SENSORY ACCLAIM • 3 CONNOISSEURS</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-3xl sm:text-5xl md:text-6xl text-milk-foam font-normal tracking-tight"
            >
              Voices of the{' '}
              <span className="italic text-warm-crema font-light">Epicurean Circle.</span>
            </motion.h2>
          </div>

          {/* Navigation Controls & Counter */}
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-golden-caramel tracking-widest">
              0{activeIndex + 1} / 03
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                aria-label="Previous critique"
                className="p-3 rounded-full bg-espresso/80 border border-golden-caramel/40 text-warm-crema hover:text-golden-caramel hover:border-golden-caramel hover:scale-108 transition-all backdrop-blur-md active:scale-95 shadow-md"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next critique"
                className="p-3 rounded-full bg-espresso/80 border border-golden-caramel/40 text-warm-crema hover:text-golden-caramel hover:border-golden-caramel hover:scale-108 transition-all backdrop-blur-md active:scale-95 shadow-md"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* THE 3-CONNOISSEUR ROLLING CAROUSEL STAGE                          */}
        {/* ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch mb-14">
          {CONNOISSEURS.map((connoisseur, index) => {
            const isActive = activeIndex === index;

            return (
              <motion.article
                key={connoisseur.id}
                onClick={() => {
                  setActiveIndex(index);
                  setIsPaused(true);
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                className={`relative flex flex-col justify-between rounded-3xl p-7 sm:p-8 transition-all duration-500 cursor-pointer overflow-hidden border ${
                  isActive
                    ? 'border-golden-caramel bg-gradient-to-b from-[#2E120D] to-[#160806] shadow-[0_20px_50px_rgba(204,151,94,0.22)] scale-[1.02]'
                    : 'border-roasted-coffee/50 bg-[#140705]/70 hover:border-golden-caramel/40 hover:bg-[#1C0A08]/80 opacity-75 hover:opacity-100'
                }`}
              >
                {/* Active Top Glowing Accent Line */}
                {isActive && (
                  <motion.div
                    layoutId="activeReviewAccent"
                    className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-burnt-caramel via-golden-caramel to-[#FFF3D6] shadow-[0_0_12px_#DFBB87]"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}

                {/* Card Top: Stars & Score Pill */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  {/* 5 Stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(connoisseur.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-3.5 w-3.5 fill-golden-caramel text-golden-caramel"
                      />
                    ))}
                  </div>

                  {/* Certified Score Pill */}
                  <span className="font-mono text-[10px] tracking-widest uppercase text-golden-caramel bg-espresso/80 border border-golden-caramel/35 px-3 py-1 rounded-full shadow-sm">
                    {connoisseur.score}
                  </span>
                </div>

                {/* Quote Content */}
                <div className="relative my-auto mb-8">
                  <span className="text-4xl text-golden-caramel/30 font-serif leading-none block -mb-4 select-none">
                    &ldquo;
                  </span>
                  <p className="font-serif text-base sm:text-lg lg:text-xl text-milk-foam font-light leading-relaxed italic drop-shadow-sm">
                    {connoisseur.quote}
                  </p>
                </div>

                {/* Connoisseur Attribution & Portrait Photo */}
                <div className="pt-6 border-t border-roasted-coffee/40 flex items-center gap-4">
                  {/* Portrait Avatar Image with Golden Ring */}
                  <div
                    className={`relative flex h-14 w-14 flex-shrink-0 rounded-full border-2 overflow-hidden shadow-lg transition-all ${
                      isActive
                        ? 'border-golden-caramel shadow-[0_0_15px_rgba(204,151,94,0.45)] scale-105'
                        : 'border-roasted-coffee/70 opacity-80'
                    }`}
                  >
                    <Image
                      src={connoisseur.image}
                      alt={connoisseur.name}
                      fill
                      draggable={false}
                      sizes="56px"
                      className="object-cover object-center pointer-events-none select-none"
                    />
                  </div>

                  <div className="overflow-hidden">
                    <h3 className="font-serif text-base sm:text-lg text-milk-foam font-medium block truncate">
                      {connoisseur.name}
                    </h3>
                    <span className="font-mono text-[11px] text-golden-caramel block truncate">
                      {connoisseur.role}
                    </span>
                    <span className="font-mono text-[10px] text-warm-crema/80 block truncate mt-0.5">
                      {connoisseur.institution} • {connoisseur.city}
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* ================================================================= */}
        {/* BOTTOM PAGINATION RUNNER & DIRECT CALL TO ACTION                  */}
        {/* ================================================================= */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6 border-t border-roasted-coffee/40 font-mono text-xs text-warm-crema/70">
          {/* 3 Rolling Dots / Indicators */}
          <div className="flex items-center gap-3">
            {CONNOISSEURS.map((c, i) => (
              <button
                key={c.id}
                onClick={() => {
                  setActiveIndex(i);
                  setIsPaused(true);
                }}
                aria-label={`Go to ${c.name}`}
                className={`transition-all duration-300 rounded-full ${
                  activeIndex === i
                    ? 'w-8 h-1.5 bg-golden-caramel shadow-[0_0_8px_#DFBB87]'
                    : 'w-2 h-1.5 bg-roasted-coffee hover:bg-golden-caramel/40'
                }`}
              />
            ))}
            <span className="text-[11px] text-warm-crema/75 ml-2">
              Auto-rolling • Click or use keys to navigate
            </span>
          </div>

          {/* Direct CTA */}
          <a
            href="#collection"
            onClick={(e) => {
              e.preventDefault();
              scrollToCollection();
            }}
            className="inline-flex items-center gap-2.5 rounded-full border border-golden-caramel/40 bg-chocolate/50 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-golden-caramel hover:bg-golden-caramel hover:text-espresso transition-all active:scale-95 shadow-sm"
          >
            <span>Explore The Acclaimed Lots</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
