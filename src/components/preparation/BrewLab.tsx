'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  ArrowRight,
} from 'lucide-react';

interface SensoryCard {
  id: string;
  number: string;
  roman: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  whisper: string;
  flavorNotes: string[];
  telemetry: { label: string; value: string };
  image: string;
  imagePosition?: string;
  glowColor: string;
}

const SENSORY_CARDS: SensoryCard[] = [
  {
    id: 'roast',
    number: '01',
    roman: 'I',
    eyebrow: 'THE BOTANICAL ROAST • HIGH ALTITUDE',
    title: 'Inhale the Warmth.',
    subtitle: 'Slow Drum Roasting & Caramelized Oils',
    whisper:
      'Before porcelain touches your lips, roasted cacao and volcanic jasmine bloom capture the room. The senses awaken.',
    flavorNotes: ['Toasted Cacao', 'Wild Jasmine', 'Volcanic Soil'],
    telemetry: { label: 'Terroir Elevation', value: '2,100m Heirloom' },
    image: '/images/scenes/beans.jpg',
    imagePosition: 'center center',
    glowColor: 'rgba(204, 151, 94, 0.28)',
  },
  {
    id: 'grind',
    number: '02',
    roman: 'II',
    eyebrow: 'THE BURR GRIND • MICRON PRECISION',
    title: 'Flawless Granulometry.',
    subtitle: 'Titanium Burrs • Uniform Surface Area',
    whisper:
      'Shattered to an exacting 420 microns. Bound cellular oils release their intoxicating aromatics, priming every grain for hydrostatic extraction.',
    flavorNotes: ['Crushed Hazelnut', 'Cedarwood', 'Orange Zest'],
    telemetry: { label: 'Particle Target', value: '420 Microns' },
    image: '/images/scenes/grinding.jpg',
    imagePosition: 'center 40%',
    glowColor: 'rgba(126, 58, 26, 0.32)',
  },
  {
    id: 'extraction',
    number: '03',
    roman: 'III',
    eyebrow: 'THE EXTRACTION • 9.2 BAR HYDROSTATIC',
    title: 'Dense. Hazelnut. Liquid Gold.',
    subtitle: 'Hydrostatic Pressure Defying Gravity',
    whisper:
      'A dense, marbled blanket of tiger-striped crema. Velutinous, lustrous, and tactile. Pure hydrostatic perfection in every drop.',
    flavorNotes: ['Tiger Crema 4.5mm', 'Dark Molasses', 'Black Cherry'],
    telemetry: { label: 'Saturated Group', value: '9.2 Bar • 93.5°C' },
    image: '/images/scenes/extraction.jpg',
    imagePosition: 'center center',
    glowColor: 'rgba(223, 187, 135, 0.35)',
  },
  {
    id: 'microfoam',
    number: '04',
    roman: 'IV',
    eyebrow: 'THE MICROFOAM • TEXTURED SILK',
    title: 'Where Silk Meets Fire.',
    subtitle: 'Wet-Paint Microfoam at 64°C',
    whisper:
      'The hypnotic marriage of obsidian espresso and micro-textured emulsion. Pure natural sweetness of textured lactose with zero added sugar.',
    flavorNotes: ['Velvet Microfoam', 'Bourbon Vanilla', 'Warm Caramel'],
    telemetry: { label: 'Thermal Emulsion', value: '64.0°C Micro-Air' },
    image: '/images/scenes/latte-art.jpg',
    imagePosition: 'center 58%',
    glowColor: 'rgba(238, 221, 183, 0.26)',
  },
  {
    id: 'extase',
    number: '05',
    roman: 'V',
    eyebrow: 'THE PINNACLE CUP • THE FIRST SIP',
    title: 'One Sip. Pure Craving.',
    subtitle: 'Heated Ceramic & Lasting Euphoria',
    whisper:
      'Warm ceramic nestled in your palm. The first velvety sip glides across your lips. The world pauses. Craving, finally fulfilled.',
    flavorNotes: ['Immediate Warmth', 'Enduring Aftertaste', 'Pure Bliss'],
    telemetry: { label: 'Ceramic Prep', value: 'Pre-Warmed 60°C' },
    image: '/images/scenes/perfect-cup.jpg',
    imagePosition: 'center 45%',
    glowColor: 'rgba(204, 151, 94, 0.38)',
  },
];

export default function BrewLab() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [direction, setDirection] = useState<number>(1);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeCard = SENSORY_CARDS[currentIndex];

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % SENSORY_CARDS.length);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + SENSORY_CARDS.length) % SENSORY_CARDS.length);
  }, []);

  const goToCard = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    setIsPaused(true);
  };

  // Autoplay progression (every 6.5s)
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      handleNext();
    }, 6500);

    return () => clearInterval(timer);
  }, [isPaused, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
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
      className="relative w-full bg-[#100504] text-milk-foam py-28 md:py-36 px-4 sm:px-6 lg:px-12 border-t border-roasted-coffee/40 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="The Sensory Cinema"
    >
      {/* Dynamic Ambient Background Illumination shifting with active card */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden transition-colors duration-1000">
        <motion.div
          key={activeCard.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          style={{ background: activeCard.glowColor }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] lg:w-[1200px] h-[700px] lg:h-[900px] blur-[160px] rounded-full pointer-events-none"
        />
        <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-roasted-coffee/20 blur-[130px] rounded-full" />
        <div className="absolute top-20 right-10 w-[450px] h-[450px] bg-espresso/40 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto">
        {/* ================================================================= */}
        {/* EDITORIAL SECTION HEADER (High Luxury, Seductive, Minimal)        */}
        {/* ================================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-14 md:mb-18">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-golden-caramel/40 bg-chocolate/50 px-4 py-1.5 text-xs font-mono tracking-[0.25em] text-golden-caramel backdrop-blur-md mb-5 shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-ping" />
            <span>CINEMATIC SENSORY THEATER • THE 5 AWAKENINGS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-milk-foam font-normal tracking-tight leading-[1.08] mb-4"
          >
            Where Science Becomes{' '}
            <span className="italic text-warm-crema font-light block sm:inline">
              Pure Desire.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-warm-crema/80 text-sm sm:text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto"
          >
            Glide through the five elemental transformations. An extraordinary sensory journey of roasting curves, hydrostatic pressure, and botanical ecstasy.
          </motion.p>
        </div>

        {/* ================================================================= */}
        {/* THE 3D INTERACTIVE CAROUSEL STAGE                                 */}
        {/* ================================================================= */}
        <div className="relative w-full py-4" style={{ perspective: 1400 }}>
          {/* Main Card Viewport */}
          <div className="relative w-full max-w-5xl mx-auto">
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={activeCard.id}
                custom={direction}
                initial={{
                  opacity: 0,
                  scale: 0.94,
                  x: direction > 0 ? 80 : -80,
                  rotateY: direction > 0 ? 8 : -8,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: 0,
                  rotateY: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.94,
                  x: direction > 0 ? -80 : 80,
                  rotateY: direction > 0 ? -8 : 8,
                }}
                transition={{
                  duration: 0.8,
                  ease: [0.16, 1, 0.3, 1],
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) {
                    handleNext();
                  } else if (info.offset.x > 60) {
                    handlePrev();
                  }
                }}
                className="relative w-full h-[520px] sm:h-[600px] lg:h-[680px] rounded-3xl overflow-hidden border border-golden-caramel/50 shadow-[0_30px_100px_rgba(0,0,0,0.95)] bg-espresso cursor-grab active:cursor-grabbing select-none"
              >
                {/* 1. Full-Bleed Authentic Photography with Soft Ken-Burns Zoom */}
                <div
                  data-protected-asset="true"
                  className="absolute inset-0 pointer-events-none overflow-hidden select-none"
                >
                  <motion.div
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 7, ease: 'easeOut' }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={activeCard.image}
                      alt={activeCard.title}
                      fill
                      priority
                      draggable={false}
                      sizes="(max-width: 1200px) 100vw, 1200px"
                      style={{ objectPosition: activeCard.imagePosition || 'center center' }}
                      className="object-cover pointer-events-none select-none brightness-[0.85] contrast-[1.08]"
                    />
                  </motion.div>
                </div>

                {/* 2. Haute Horlogerie Chiaroscuro Overlays & Ambient Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0403] via-[#0C0403]/60 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0C0403]/85 via-transparent to-[#0C0403]/85 pointer-events-none" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(12,4,3,0.85)_100%)] pointer-events-none" />

                {/* 3. Volumetric Thermal Steam Wisps */}
                <div className="absolute inset-0 pointer-events-none opacity-40">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{
                        y: '-25%',
                        opacity: [0, 0.45, 0.2, 0],
                        x: [0, (i % 2 === 0 ? 1 : -1) * 25, 0],
                      }}
                      transition={{
                        duration: 8 + i * 2,
                        repeat: Infinity,
                        delay: i * 1.4,
                        ease: 'easeInOut',
                      }}
                      style={{
                        left: `${30 + i * 9}%`,
                        width: `${70 + i * 25}px`,
                        height: `${140 + i * 35}px`,
                      }}
                      className="absolute bottom-10 rounded-full bg-golden-caramel/25 blur-[55px]"
                    />
                  ))}
                </div>

                {/* 4. Top Floating Bar: Chapter Telemetry & Navigation */}
                <div className="absolute top-6 sm:top-8 left-6 sm:left-10 right-6 sm:right-10 z-30 flex items-center justify-between pointer-events-none">
                  {/* Chapter Pill */}
                  <div className="pointer-events-auto flex items-center gap-3 rounded-full bg-espresso/85 border border-golden-caramel/45 px-4 py-2 font-mono text-xs text-golden-caramel backdrop-blur-md shadow-xl">
                    <span className="h-2 w-2 rounded-full bg-golden-caramel animate-ping" />
                    <span className="font-semibold tracking-wider uppercase">
                      {activeCard.roman} • {activeCard.number} / 05
                    </span>
                    <span className="text-warm-crema/40 hidden sm:inline">•</span>
                    <span className="text-warm-crema/90 hidden sm:inline text-[11px] font-medium tracking-widest">
                      {activeCard.telemetry.label}: {activeCard.telemetry.value}
                    </span>
                  </div>

                  {/* Navigation Arrows */}
                  <div className="pointer-events-auto flex items-center gap-2">
                    <button
                      onClick={handlePrev}
                      aria-label="Previous sensory moment"
                      className="p-3 rounded-full bg-espresso/85 border border-golden-caramel/45 text-warm-crema hover:text-golden-caramel hover:border-golden-caramel hover:scale-108 transition-all backdrop-blur-md active:scale-95 shadow-xl"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      onClick={handleNext}
                      aria-label="Next sensory moment"
                      className="p-3 rounded-full bg-espresso/85 border border-golden-caramel/45 text-warm-crema hover:text-golden-caramel hover:border-golden-caramel hover:scale-108 transition-all backdrop-blur-md active:scale-95 shadow-xl"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* 5. Center-Bottom Main Sensory Narrative */}
                <div className="absolute bottom-8 sm:bottom-12 left-6 sm:left-12 right-6 sm:right-12 z-30 flex flex-col justify-end text-left pointer-events-none">
                  <div className="max-w-3xl">
                    {/* Eyebrow */}
                    <span className="block font-mono text-xs uppercase tracking-[0.3em] text-golden-caramel mb-2.5 drop-shadow">
                      {activeCard.eyebrow}
                    </span>

                    {/* Massive Serif Title */}
                    <h3 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-milk-foam font-normal tracking-tight mb-3 leading-[1.05] drop-shadow-[0_4px_25px_rgba(0,0,0,0.9)]">
                      &ldquo;{activeCard.title}&rdquo;
                    </h3>

                    {/* Sensual Whisper */}
                    <p className="text-warm-crema/95 text-base sm:text-lg md:text-xl font-light italic leading-relaxed max-w-2xl mb-6 drop-shadow">
                      {activeCard.whisper}
                    </p>

                    {/* Interactive Sensory Aroma Pills & Direct CTA */}
                    <div className="flex flex-wrap items-center gap-3 pointer-events-auto">
                      <div className="inline-flex items-center gap-2.5 rounded-full bg-chocolate/85 border border-golden-caramel/45 px-4 py-2 font-mono text-xs text-warm-crema backdrop-blur-md shadow-lg">
                        <Flame className="h-3.5 w-3.5 text-golden-caramel flex-shrink-0" />
                        <span className="text-milk-foam font-medium">
                          {activeCard.flavorNotes.join(' • ')}
                        </span>
                      </div>

                      <button
                        onClick={scrollToCollection}
                        data-magnetic="true"
                        className="group inline-flex items-center gap-2.5 rounded-full bg-golden-caramel text-espresso px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider hover:bg-milk-foam transition-all shadow-[0_0_20px_rgba(204,151,94,0.4)] active:scale-95"
                      >
                        <span>Taste This Expression</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ================================================================= */}
        {/* LUXURY TACTILE 5-CHAPTER TIMELINE DOCK (Clickable & Responsive)   */}
        {/* ================================================================= */}
        <div className="mt-10 sm:mt-12 max-w-5xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {SENSORY_CARDS.map((card, idx) => {
              const isActive = currentIndex === idx;

              return (
                <button
                  key={card.id}
                  onClick={() => goToCard(idx)}
                  className={`group relative p-3.5 sm:p-4 rounded-2xl text-left transition-all duration-500 overflow-hidden border ${
                    isActive
                      ? 'border-golden-caramel bg-chocolate/75 shadow-[0_12px_35px_rgba(204,151,94,0.25)] scale-[1.02]'
                      : 'border-roasted-coffee/50 bg-espresso/60 hover:border-golden-caramel/40 hover:bg-chocolate/40'
                  }`}
                >
                  {/* Active Top Progress Runner */}
                  {isActive && (
                    <motion.div
                      initial={{ width: '0%' }}
                      animate={{ width: isPaused ? '100%' : '100%' }}
                      transition={{ duration: isPaused ? 0.3 : 6.5, ease: 'linear' }}
                      className="absolute top-0 left-0 h-0.5 bg-gradient-to-r from-burnt-caramel via-golden-caramel to-[#FFF3D6]"
                    />
                  )}

                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`font-mono text-[10px] tracking-widest uppercase ${
                        isActive ? 'text-golden-caramel font-bold' : 'text-warm-crema/60'
                      }`}
                    >
                      {card.roman} • 0{idx + 1}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? 'bg-golden-caramel animate-pulse' : 'bg-roasted-coffee'
                      }`}
                    />
                  </div>

                  <span
                    className={`block font-serif text-sm sm:text-base truncate ${
                      isActive ? 'text-milk-foam font-normal' : 'text-warm-crema/70'
                    }`}
                  >
                    {card.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
