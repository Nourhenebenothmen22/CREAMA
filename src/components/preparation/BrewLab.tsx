'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Flame, ArrowRight, Thermometer, Gauge } from 'lucide-react';

interface SensoryStage {
  id: string;
  number: string;
  roman: string;
  chapter: string;
  title: string;
  whisper: string;
  sensoryNotes: string[];
  telemetry: {
    pressure: string;
    temperature: string;
    ratio: string;
    density: string;
  };
  spectrum: {
    viscosity: number; // 0 - 100
    aromaIntensity: number; // 0 - 100
    cremaPersistence: number; // 0 - 100
  };
  image: string;
  imagePosition?: string;
  glowGradient: string;
}

const SENSORY_STAGES: SensoryStage[] = [
  {
    id: 'aroma',
    number: '01',
    roman: 'I',
    chapter: 'THE BOTANICAL AROMA',
    title: 'Inhale the Warmth.',
    whisper:
      'Before porcelain even graces your lips, toasted cocoa and high-altitude floral oils captivate the air. The senses awaken.',
    sensoryNotes: ['Highland Jasmine', 'Toasted Cacao', 'Volcanic Soil'],
    telemetry: {
      pressure: '1.0 Bar Ambient',
      temperature: '208.5°C Drop',
      ratio: 'Whole Bean Lot',
      density: 'Elevation 2,100m',
    },
    spectrum: {
      viscosity: 45,
      aromaIntensity: 98,
      cremaPersistence: 30,
    },
    image: '/images/scenes/beans.jpg',
    imagePosition: 'center center',
    glowGradient: 'radial-gradient(circle, rgba(204,151,94,0.22) 0%, rgba(16,5,4,0) 70%)',
  },
  {
    id: 'extraction',
    number: '02',
    roman: 'II',
    chapter: 'THE 9.2 BAR EXTRACTION',
    title: 'Dense. Hazelnut. Liquid Gold.',
    whisper:
      'A dense, marbled blanket of hazelnut crema that defies gravity. Velvety, lustrous, undeniably tactile in every drop.',
    sensoryNotes: ['Tiger Crema 4.5mm', 'Dark Molasses', 'Roasted Hazelnut'],
    telemetry: {
      pressure: '9.2 Bar Saturated',
      temperature: '93.5°C Stabilized',
      ratio: '1:2.0 Espresso',
      density: '4.5mm Micro-Foam',
    },
    spectrum: {
      viscosity: 95,
      aromaIntensity: 92,
      cremaPersistence: 96,
    },
    image: '/images/scenes/extraction.jpg',
    imagePosition: 'center center',
    glowGradient: 'radial-gradient(circle, rgba(223,187,135,0.25) 0%, rgba(16,5,4,0) 70%)',
  },
  {
    id: 'silk',
    number: '03',
    roman: 'III',
    chapter: 'THE TEXTURED MICROFOAM',
    title: 'Where Silk Meets Fire.',
    whisper:
      'The hypnotic fusion of obsidian espresso and micro-textured steamed foam. Natural lactose sweetness without a single grain of added sugar.',
    sensoryNotes: ['Velvet Microfoam', 'Bourbon Vanilla', 'Warm Caramel'],
    telemetry: {
      pressure: '1.5 Bar Steam',
      temperature: '64.0°C Micro-Air',
      ratio: '1:3 Flat White',
      density: 'Sub-Micron Silk',
    },
    spectrum: {
      viscosity: 78,
      aromaIntensity: 84,
      cremaPersistence: 88,
    },
    image: '/images/scenes/latte-art.jpg',
    imagePosition: 'center 58%',
    glowGradient: 'radial-gradient(circle, rgba(238,221,183,0.20) 0%, rgba(16,5,4,0) 70%)',
  },
  {
    id: 'bliss',
    number: '04',
    roman: 'IV',
    chapter: 'THE PINNACLE MOMENT',
    title: 'One Sip. Pure Craving.',
    whisper:
      'Warm ceramic nestled in your palm. The first velvety sip glides across your lips. The world pauses. Craving, finally fulfilled.',
    sensoryNotes: ['Immediate Warmth', 'Enduring Aftertaste', 'Euphoric Balance'],
    telemetry: {
      pressure: 'Peak Equilibrium',
      temperature: 'Pre-Warmed 60°C',
      ratio: 'Culinary Masterpiece',
      density: 'Lustrous Crema Cap',
    },
    spectrum: {
      viscosity: 90,
      aromaIntensity: 96,
      cremaPersistence: 99,
    },
    image: '/images/scenes/perfect-cup.jpg',
    imagePosition: 'center 45%',
    glowGradient: 'radial-gradient(circle, rgba(204,151,94,0.28) 0%, rgba(16,5,4,0) 70%)',
  },
];

export default function BrewLab() {
  const [activeIndex, setActiveIndex] = useState<number>(1); // Default to Extraction (hero moment)
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const containerRef = useRef<HTMLElement | null>(null);

  const currentStage = SENSORY_STAGES[activeIndex];

  // Mouse tilt values for the 3D monolith window
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const springConfig = { damping: 25, stiffness: 180 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);
  const rotateX = useTransform(smoothMouseY, [0, 1], [4, -4]);
  const rotateY = useTransform(smoothMouseX, [0, 1], [-4, 4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  // Acoustic click synthesizer for stage change
  const playClickChime = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.12);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.13);
    } catch {
      // Audio fallback
    }
  }, []);

  const selectStage = (index: number) => {
    if (index === activeIndex) return;
    playClickChime();
    setActiveIndex(index);
    setIsPaused(true);
  };

  // Subtle auto-advance cycle (7 seconds)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SENSORY_STAGES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [isPaused]);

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
      aria-label="The Sensory Crucible"
    >
      {/* Dynamic Ambient Background Illumination */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden transition-all duration-1000">
        <motion.div
          key={currentStage.id}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
          style={{ background: currentStage.glowGradient }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] lg:w-[1300px] h-[700px] lg:h-[950px] blur-[150px] rounded-full pointer-events-none"
        />
        <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-roasted-coffee/20 blur-[130px] rounded-full" />
        <div className="absolute top-20 right-10 w-[450px] h-[450px] bg-espresso/40 blur-[100px] rounded-full" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto">
        {/* ================================================================= */}
        {/* EDITORIAL HEADER: HIGH LUXURY, SEDUCTIVE, NON-GENERIC             */}
        {/* ================================================================= */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-golden-caramel/40 bg-chocolate/50 px-4 py-1.5 text-xs font-mono tracking-[0.25em] text-golden-caramel backdrop-blur-md mb-5 shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-ping" />
            <span>THE SENSORY CRUCIBLE • METAMORPHOSIS OF CRAVING</span>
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
            Touch or glide through the four elemental transformations. An intimate encounter with thermodynamic pressure, liquid viscosity, and the alchemy of crema.
          </motion.p>
        </div>

        {/* ================================================================= */}
        {/* ARCHITECTURAL MASTER STAGE (NO CARDS, NO CAROUSEL SLIDERS)        */}
        {/* ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16">
          {/* LEFT: THE LIVING MONOLITH LENS (60% Desktop) with 3D Parallax */}
          <div className="lg:col-span-7 relative" style={{ perspective: 1200 }}>
            <motion.div
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="group relative w-full h-[460px] sm:h-[540px] lg:h-[620px] rounded-3xl overflow-hidden border border-golden-caramel/50 bg-[#160806] shadow-[0_30px_90px_rgba(0,0,0,0.95)] transition-shadow duration-500 hover:shadow-[0_40px_110px_rgba(204,151,94,0.25)] select-none"
            >
              {/* Macro Photographic Metamorphosis with Fluid Cross-fade */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStage.id}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  data-protected-asset="true"
                  className="absolute inset-0 pointer-events-none select-none"
                >
                  <Image
                    src={currentStage.image}
                    alt={currentStage.title}
                    fill
                    priority
                    draggable={false}
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    style={{ objectPosition: currentStage.imagePosition || 'center center' }}
                    className="object-cover pointer-events-none select-none brightness-[0.85] contrast-[1.1]"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Luxury Cinematic Chiaroscuro Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0403] via-transparent to-[#0D0403]/40 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0D0403]/75 via-transparent to-[#0D0403]/75 pointer-events-none" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(13,4,3,0.85)_100%)] pointer-events-none" />

              {/* Gentle Rising Volumetric Thermal Steam */}
              <div className="absolute inset-0 pointer-events-none opacity-40">
                {[...Array(4)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ y: '100%', opacity: 0 }}
                    animate={{
                      y: '-20%',
                      opacity: [0, 0.45, 0.2, 0],
                      x: [0, (i % 2 === 0 ? 1 : -1) * 20, 0],
                    }}
                    transition={{
                      duration: 7 + i * 2,
                      repeat: Infinity,
                      delay: i * 1.5,
                      ease: 'easeInOut',
                    }}
                    style={{
                      left: `${25 + i * 18}%`,
                      width: `${60 + i * 25}px`,
                      height: `${120 + i * 35}px`,
                    }}
                    className="absolute bottom-8 rounded-full bg-golden-caramel/25 blur-[50px]"
                  />
                ))}
              </div>

              {/* FLOATING SATELLITE TELEMETRY BADGES (Integrated directly in glass) */}
              <div className="absolute top-6 left-6 right-6 z-30 flex items-center justify-between pointer-events-none">
                {/* Pressure & Group Badge */}
                <div className="flex items-center gap-2.5 rounded-full bg-espresso/85 border border-golden-caramel/40 px-3.5 py-1.5 font-mono text-[11px] text-golden-caramel backdrop-blur-md shadow-lg">
                  <Gauge className="h-3.5 w-3.5 text-golden-caramel" />
                  <span className="font-semibold">{currentStage.telemetry.pressure}</span>
                </div>

                {/* Temperature PID Badge */}
                <div className="flex items-center gap-2.5 rounded-full bg-espresso/85 border border-golden-caramel/40 px-3.5 py-1.5 font-mono text-[11px] text-warm-crema backdrop-blur-md shadow-lg">
                  <Thermometer className="h-3.5 w-3.5 text-golden-caramel" />
                  <span>{currentStage.telemetry.temperature}</span>
                </div>
              </div>

              {/* BOTTOM FLOATING SPECIFICATION BAR */}
              <div className="absolute bottom-6 left-6 right-6 z-30 flex items-center justify-between font-mono text-[10px] sm:text-xs text-warm-crema/80 pointer-events-none bg-espresso/80 border border-golden-caramel/30 px-4 py-2.5 rounded-2xl backdrop-blur-md">
                <span className="text-golden-caramel font-semibold uppercase">
                  {currentStage.telemetry.ratio}
                </span>
                <span className="text-warm-crema/50">•</span>
                <span className="text-milk-foam">{currentStage.telemetry.density}</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: THE INTERACTIVE SENSORY ATELIER (40% Desktop) */}
          <div className="lg:col-span-5 relative flex flex-col justify-center">
            {/* Giant Luxury Watermark Roman Numeral in Background */}
            <div className="absolute -top-12 -left-6 z-0 select-none pointer-events-none font-serif text-[140px] sm:text-[180px] font-bold text-golden-caramel/[0.06] leading-none">
              {currentStage.roman}
            </div>

            <div className="relative z-10">
              {/* Chapter Tagline */}
              <div className="inline-flex items-center gap-2 rounded-full border border-golden-caramel/35 bg-chocolate/40 px-3.5 py-1 text-xs font-mono tracking-widest text-golden-caramel backdrop-blur-md mb-4">
                <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-pulse" />
                <span>{currentStage.chapter}</span>
              </div>

              {/* Massive Serif Title */}
              <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl text-milk-foam font-normal tracking-tight mb-4 leading-[1.1]">
                &ldquo;{currentStage.title}&rdquo;
              </h3>

              {/* Visceral Poetic Whisper of Craving */}
              <p className="text-warm-crema/90 text-base sm:text-lg font-light italic leading-relaxed mb-8 max-w-lg">
                {currentStage.whisper}
              </p>

              {/* DYNAMIC SENSORY SPECTRUM (Real-Time Animated Meter Gauges) */}
              <div className="space-y-4 mb-8 bg-chocolate/30 p-5 rounded-2xl border border-roasted-coffee/60 backdrop-blur-sm max-w-lg">
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-warm-crema/70 uppercase tracking-wider">Crema Viscosity</span>
                  <span className="text-golden-caramel font-semibold">
                    {currentStage.spectrum.viscosity}%
                  </span>
                </div>
                <div className="h-1.5 w-full bg-espresso rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${currentStage.spectrum.viscosity}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-burnt-caramel to-golden-caramel"
                  />
                </div>

                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-warm-crema/70 uppercase tracking-wider">Aromatic Volatility</span>
                  <span className="text-golden-caramel font-semibold">
                    {currentStage.spectrum.aromaIntensity}%
                  </span>
                </div>
                <div className="h-1.5 w-full bg-espresso rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${currentStage.spectrum.aromaIntensity}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-burnt-caramel to-warm-crema"
                  />
                </div>

                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-warm-crema/70 uppercase tracking-wider">Crema Persistence</span>
                  <span className="text-golden-caramel font-semibold">
                    {currentStage.spectrum.cremaPersistence}%
                  </span>
                </div>
                <div className="h-1.5 w-full bg-espresso rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${currentStage.spectrum.cremaPersistence}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-golden-caramel to-[#FFF3D6]"
                  />
                </div>
              </div>

              {/* Flavor Aroma Pills & Direct Call-to-Action */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-full bg-chocolate/80 border border-golden-caramel/40 px-3.5 py-1.5 font-mono text-xs text-warm-crema backdrop-blur-md">
                  <Flame className="h-3.5 w-3.5 text-golden-caramel flex-shrink-0" />
                  <span className="text-milk-foam font-medium">
                    {currentStage.sensoryNotes.join(' • ')}
                  </span>
                </div>

                <button
                  onClick={scrollToCollection}
                  data-magnetic="true"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-golden-caramel text-espresso px-5 py-2 font-mono text-xs font-semibold uppercase tracking-wider hover:bg-milk-foam transition-all shadow-[0_0_20px_rgba(204,151,94,0.35)] active:scale-95"
                >
                  <span>Experience in Archive</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* THE METAMORPHOSIS CONDUIT TRACK (NOT A CAROUSEL / NO ARROWS)      */}
        {/* ================================================================= */}
        <div className="relative pt-6 border-t border-roasted-coffee/40">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {SENSORY_STAGES.map((stage, idx) => {
              const isActive = activeIndex === idx;

              return (
                <button
                  key={stage.id}
                  onClick={() => selectStage(idx)}
                  className={`group relative p-4 sm:p-5 rounded-2xl text-left transition-all duration-400 overflow-hidden border ${
                    isActive
                      ? 'border-golden-caramel bg-chocolate/70 shadow-[0_10px_30px_rgba(204,151,94,0.2)]'
                      : 'border-roasted-coffee/50 bg-espresso/50 hover:border-golden-caramel/40 hover:bg-chocolate/30'
                  }`}
                >
                  {/* Top Golden Laser Runner on Active Gate */}
                  {isActive && (
                    <motion.div
                      layoutId="activeMetamorphosisConduit"
                      className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-burnt-caramel via-golden-caramel to-[#FFF3D6] shadow-[0_0_12px_#DFBB87]"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}

                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`font-mono text-[10px] tracking-widest uppercase ${
                        isActive ? 'text-golden-caramel font-bold' : 'text-warm-crema/60'
                      }`}
                    >
                      GATE {stage.roman}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? 'bg-golden-caramel animate-pulse' : 'bg-roasted-coffee'
                      }`}
                    />
                  </div>

                  <span
                    className={`block font-serif text-base sm:text-lg mb-1 ${
                      isActive ? 'text-milk-foam font-normal' : 'text-warm-crema/70'
                    }`}
                  >
                    {stage.chapter.replace('THE ', '')}
                  </span>

                  <span className="block font-mono text-[11px] text-warm-crema/50 truncate">
                    {stage.telemetry.pressure}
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
