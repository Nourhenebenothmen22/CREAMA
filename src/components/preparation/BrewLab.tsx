'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  ArrowRight,
} from 'lucide-react';

interface SensoryScene {
  id: string;
  number: string;
  roman: string;
  chapter: string;
  tagline: string;
  headline: string;
  whisper: string;
  sensoryCue: string;
  image: string;
  imagePosition?: string;
  accentColor: string;
  ambientNote: string;
}

const SENSORY_SCENES: SensoryScene[] = [
  {
    id: 'aroma',
    number: '01',
    roman: 'I',
    chapter: 'L’ARÔME',
    tagline: 'LE PREMIER SOUFFLE • THE FIRST BREATH',
    headline: 'Inhale the Warmth.',
    whisper:
      'Avant même que la tasse n’effleure vos lèvres, son arôme de fève grillée et d’huile d’altitude capture l’air. L’esprit s’éveille.',
    sensoryCue: 'Cacao Torréfié • Fleur de Jasmin • Terre Volcanique',
    image: '/images/scenes/beans.jpg',
    imagePosition: 'center center',
    accentColor: '#CC975E',
    ambientNote: 'Altitude 2 100m • Torréfaction Lente',
  },
  {
    id: 'crema',
    number: '02',
    roman: 'II',
    chapter: 'L’OR LIQUIDE',
    tagline: 'L’EXTRACTION PURE • 9.2 BAR CREMA',
    headline: 'Dense. Hazelnut. Pure Gold.',
    whisper:
      'Une nappe épaisse et marbrée de crema noisette qui insulte la gravité. Onctueuse, veloutée, presque tactile.',
    sensoryCue: 'Crema Tigrée 4.5mm • Corps Soyeux • Zéro Amertume',
    image: '/images/scenes/extraction.jpg',
    imagePosition: 'center center',
    accentColor: '#DFBB87',
    ambientNote: 'Pression 9.2 Bar Saturated • PID 93.5°C',
  },
  {
    id: 'velvet',
    number: '03',
    roman: 'III',
    chapter: 'LA SOIE',
    tagline: 'LA CARESSE LACTÉE • WET-PAINT MICROFOAM',
    headline: 'Where Silk Meets Fire.',
    whisper:
      'Le mariage hypnotique de l’espresso noir et du lait texturé en micro-peinture fraîche. La douceur du lactose sans aucun sucre ajouté.',
    sensoryCue: 'Micro-mousse Satinée • Vanille Bourbon • Caramel Doux',
    image: '/images/scenes/latte-art.jpg',
    imagePosition: 'center 58%',
    accentColor: '#EEDDB7',
    ambientNote: 'Émulsion Protéique à 64°C • Bec à 4mm',
  },
  {
    id: 'desire',
    number: '04',
    roman: 'IV',
    chapter: 'L’INSTANT D’EXTASE',
    tagline: 'LE PREMIER FRISSON • THE FIRST SIP',
    headline: 'One Sip. Pure Craving.',
    whisper:
      'La céramique chaude dans la paume. La première gorgée sur les lèvres. Le monde s’arrête. L’envie est enfin comblée.',
    sensoryCue: 'Chaleur Immédiate • Extase Prolongée • Euphorie Pure',
    image: '/images/scenes/perfect-cup.jpg',
    imagePosition: 'center 45%',
    accentColor: '#CC975E',
    ambientNote: 'Céramique Préchauffée à 60°C • Apogée Gustative',
  },
];

export default function BrewLab() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const currentScene = SENSORY_SCENES[activeIndex];

  // Subtle auto-advance every 6 seconds to create a continuous commercial flow
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SENSORY_SCENES.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SENSORY_SCENES.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + SENSORY_SCENES.length) % SENSORY_SCENES.length);
  };

  const scrollToCollection = () => {
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="brew-lab"
      className="relative w-full bg-espresso text-milk-foam py-24 md:py-32 px-4 sm:px-8 lg:px-16 border-t border-roasted-coffee/30 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Living Ambient Warm Atmosphere */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Deep Warm Chiaroscuro Radial Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] bg-[radial-gradient(circle,rgba(204,151,94,0.14)_0%,rgba(37,15,12,0)_70%)] blur-[140px] rounded-full" />
        <div className="absolute top-10 right-1/4 w-[450px] h-[450px] bg-roasted-coffee/25 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-20 max-w-6xl mx-auto">
        {/* Minimalist Cinematic Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-golden-caramel/35 bg-chocolate/50 px-4 py-1.5 text-xs font-mono tracking-[0.25em] text-golden-caramel backdrop-blur-md mb-4 shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-pulse" />
            <span>LE FLUX SENSORIEL • L&apos;ÉVEIL DES SENS</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl md:text-6xl text-milk-foam font-normal tracking-tight leading-[1.1]"
          >
            L&apos;Envie Pure.{' '}
            <span className="italic text-warm-crema font-light block sm:inline">
              À Chaque Seconde.
            </span>
          </motion.h2>
        </div>

        {/* ========================================================================= */}
        {/* THE MASTER VISUAL CINEMA (Expansive, Hypnotic, Sensual)                   */}
        {/* ========================================================================= */}
        <div className="relative w-full h-[540px] sm:h-[620px] lg:h-[700px] rounded-3xl overflow-hidden border border-golden-caramel/40 shadow-[0_30px_90px_rgba(0,0,0,0.95)] bg-espresso">
          {/* Background Cinematic Photograph with Gentle Breathe Motion */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScene.id}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              data-protected-asset="true"
              className="absolute inset-0 select-none"
            >
              <Image
                src={currentScene.image}
                alt={currentScene.headline}
                fill
                priority
                draggable={false}
                sizes="(max-width: 1200px) 100vw, 1200px"
                style={{ objectPosition: currentScene.imagePosition || 'center center' }}
                className="object-cover pointer-events-none select-none brightness-[0.88] contrast-[1.05]"
              />
            </motion.div>
          </AnimatePresence>

          {/* Luxury Dramatic Vignette Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/45 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/80 via-transparent to-espresso/80 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(37,15,12,0.8)_100%)] pointer-events-none" />

          {/* Gentle Rising Volumetric Steam Overlay */}
          <div className="absolute inset-0 pointer-events-none opacity-40">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: '100%', opacity: 0 }}
                animate={{
                  y: '-20%',
                  opacity: [0, 0.45, 0.2, 0],
                  x: [0, (i % 2 === 0 ? 1 : -1) * 20, 0],
                }}
                transition={{
                  duration: 8 + i * 2,
                  repeat: Infinity,
                  delay: i * 1.5,
                  ease: 'easeInOut',
                }}
                style={{
                  left: `${35 + i * 6}%`,
                  width: `${60 + i * 20}px`,
                  height: `${120 + i * 30}px`,
                }}
                className="absolute bottom-10 rounded-full bg-golden-caramel/20 blur-[50px]"
              />
            ))}
          </div>

          {/* Top Floating Glass Bar */}
          <div className="absolute top-5 sm:top-7 left-5 sm:left-8 right-5 sm:right-8 z-30 flex items-center justify-between pointer-events-none">
            <div className="pointer-events-auto flex items-center gap-2.5 rounded-full bg-espresso/85 border border-golden-caramel/40 px-3.5 sm:px-4 py-1.5 font-mono text-xs text-golden-caramel backdrop-blur-md shadow-lg">
              <span className="h-2 w-2 rounded-full bg-golden-caramel animate-ping" />
              <span className="font-semibold tracking-wider">{currentScene.chapter}</span>
              <span className="text-warm-crema/50 hidden sm:inline">•</span>
              <span className="text-warm-crema/80 hidden sm:inline text-[11px]">{currentScene.ambientNote}</span>
            </div>

            {/* Manual Navigation Controls */}
            <div className="pointer-events-auto flex items-center gap-2">
              <button
                onClick={handlePrev}
                aria-label="Scène précédente"
                className="p-2.5 rounded-full bg-espresso/80 border border-golden-caramel/40 text-warm-crema hover:text-golden-caramel hover:border-golden-caramel hover:scale-105 transition-all backdrop-blur-md active:scale-95 shadow-md"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Scène suivante"
                className="p-2.5 rounded-full bg-espresso/80 border border-golden-caramel/40 text-warm-crema hover:text-golden-caramel hover:border-golden-caramel hover:scale-105 transition-all backdrop-blur-md active:scale-95 shadow-md"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* BOTTOM MAIN POETIC CONTENT: The Craving & Emotion Speaks */}
          <div className="absolute bottom-8 sm:bottom-12 left-5 sm:left-10 right-5 sm:right-10 z-30 flex flex-col justify-end text-left pointer-events-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScene.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-3xl"
              >
                {/* Chapter Tagline */}
                <span className="block font-mono text-xs uppercase tracking-[0.25em] text-golden-caramel mb-2.5">
                  {currentScene.tagline}
                </span>

                {/* Massive Serif Headline of Craving */}
                <h3 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-milk-foam font-normal tracking-tight mb-4 leading-[1.05] drop-shadow-md">
                  &ldquo;{currentScene.headline}&rdquo;
                </h3>

                {/* Sensual Whisper */}
                <p className="text-warm-crema/95 text-base sm:text-lg md:text-xl font-light italic leading-relaxed max-w-2xl mb-6 drop-shadow">
                  {currentScene.whisper}
                </p>

                {/* Sensory Aroma & Texture Pill */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-chocolate/80 border border-golden-caramel/40 px-3.5 py-1.5 font-mono text-xs text-warm-crema backdrop-blur-md">
                    <Flame className="h-3.5 w-3.5 text-golden-caramel" />
                    <span className="text-milk-foam font-medium">{currentScene.sensoryCue}</span>
                  </div>

                  <button
                    onClick={scrollToCollection}
                    className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-golden-caramel text-espresso px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider hover:bg-milk-foam transition-all shadow-md active:scale-95"
                  >
                    <span>Déguster Maintenant</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* HYPNOTIC 4-SCENE PROGRESS RIBBON (Clickable & Tactile)                    */}
        {/* ========================================================================= */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {SENSORY_SCENES.map((scene, idx) => {
            const isActive = activeIndex === idx;

            return (
              <button
                key={scene.id}
                onClick={() => {
                  setActiveIndex(idx);
                  setIsPaused(true);
                }}
                className={`relative p-3.5 sm:p-4 rounded-2xl text-left transition-all duration-500 overflow-hidden border ${
                  isActive
                    ? 'border-golden-caramel bg-chocolate/60 shadow-[0_10px_30px_rgba(204,151,94,0.25)]'
                    : 'border-roasted-coffee/50 bg-espresso/60 hover:border-golden-caramel/40 hover:bg-chocolate/30'
                }`}
              >
                {/* Active Top Progress Bar */}
                {isActive && (
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: isPaused ? '100%' : '100%' }}
                    transition={{ duration: isPaused ? 0.3 : 6, ease: 'linear' }}
                    className="absolute top-0 left-0 h-0.5 bg-gradient-to-r from-burnt-caramel to-golden-caramel"
                  />
                )}

                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`font-mono text-[10px] tracking-widest uppercase ${
                      isActive ? 'text-golden-caramel font-bold' : 'text-warm-crema/60'
                    }`}
                  >
                    {scene.roman} • {scene.chapter}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? 'bg-golden-caramel animate-pulse' : 'bg-roasted-coffee'
                    }`}
                  />
                </div>

                <span
                  className={`block font-serif text-base sm:text-lg truncate ${
                    isActive ? 'text-milk-foam font-normal' : 'text-warm-crema/70'
                  }`}
                >
                  {scene.headline}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
