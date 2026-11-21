'use client';

import { useState, useEffect, useRef, useId, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Thermometer,
  Clock,
  Gauge,
  Layers,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Flame,
  CheckCircle2,
  Maximize2,
} from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface BrewingStage {
  id: number;
  stageNumber: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  temperatureC: number;
  temperatureF: number;
  duration: string;
  pressure: string;
  parameterName: string;
  parameterValue: string;
  statusLabel: string;
  thermalZone: string;
  anatomyTitle: string;
  anatomyLayers: {
    name: string;
    percentage: number;
    description: string;
    color: string;
  }[];
}

const BREWING_STAGES: BrewingStage[] = [
  {
    id: 0,
    stageNumber: '01',
    title: 'Precision Micro-Grinding',
    subtitle: 'Cellular Particle Calibration',
    description:
      'High-altitude roasted beans enter hardened conical titanium burrs. The grinding process creates a calibrated bimodal particle distribution (220–250 µm) that unlocks peak aromatic surface area while eliminating bitter microscopic fines.',
    image: '/images/scenes/grinding.jpg',
    temperatureC: 22,
    temperatureF: 71.6,
    duration: '12 sec',
    pressure: '1.0 Bar (Atmospheric)',
    parameterName: 'Burr Calibration',
    parameterValue: '240 µm Particle Metric',
    statusLabel: 'Puck Formation & Level Tamp',
    thermalZone: 'Ambient Room Temp',
    anatomyTitle: 'Coffee Matrix Anatomy',
    anatomyLayers: [
      { name: 'Ground Bean Core Particles', percentage: 65, description: 'Uniform 240 µm micro-granules', color: '#662C18' },
      { name: 'Trapped CO2 & Volatiles', percentage: 25, description: 'Freshly degassed roast bouquet', color: '#B16E3B' },
      { name: 'Inter-Particle Void Matrix', percentage: 10, description: 'Pores for hydraulic water ingress', color: '#DFBB87' },
    ],
  },
  {
    id: 1,
    stageNumber: '02',
    title: '9.2 Bar Hydraulic Extraction',
    subtitle: 'Oil Emulsification & Crema Birth',
    description:
      'Purified water at 93.5°C is forced through the tamped puck under 9.2 bars of saturated pressure. Lipids, melanoidins, and soluble aromatics emulsify into a golden, hazelnut-hued liquid stream — the birth of pure espresso crema.',
    image: '/images/scenes/extraction.jpg',
    temperatureC: 93.5,
    temperatureF: 200.3,
    duration: '28 sec',
    pressure: '9.2 Bars Saturated',
    parameterName: 'PID Water Temp',
    parameterValue: '93.5°C ±0.2°C',
    statusLabel: 'Tiger-Stripe Flow Active',
    thermalZone: 'Peak Extraction Heat',
    anatomyTitle: 'Extraction Stream Anatomy',
    anatomyLayers: [
      { name: 'Emulsified Crema Lipids', percentage: 38, description: 'Micro-bubbles & golden coffee oils', color: '#CC975E' },
      { name: 'Dissolved Soluble Solids', percentage: 42, description: 'Organic acids, sugars & caffeine', color: '#491C12' },
      { name: 'Hydraulic Water Carrier', percentage: 20, description: 'Softened water (50 ppm minerality)', color: '#DFBB87' },
    ],
  },
  {
    id: 2,
    stageNumber: '03',
    title: 'Hydro-Thermal Milk Aeration',
    subtitle: 'Lactose Sweetness Activation',
    description:
      'Dry micro-steam injects kinetic vortices into fresh whole milk. At 64°C, whey proteins naturally unfold to trap microscopic air bubbles (<0.1 mm), creating a glossy "wet-paint" microfoam with silky mouthfeel and zero added sugar.',
    image: '/images/scenes/milk.jpg',
    temperatureC: 64,
    temperatureF: 147.2,
    duration: '18 sec',
    pressure: '1.4 Bar Steam Wand',
    parameterName: 'Micro-Steam Temp',
    parameterValue: '64.0°C Peak Lactose',
    statusLabel: 'Wet-Paint Microfoam Texture',
    thermalZone: 'Denaturation Optimum',
    anatomyTitle: 'Microfoam Emulsion Anatomy',
    anatomyLayers: [
      { name: 'Liquid Steamed Milk Body', percentage: 55, description: 'Heated to natural sweetness peak', color: '#EEDDB7' },
      { name: 'Structured Microfoam Crown', percentage: 35, description: 'Globular protein-stabilized air', color: '#DFBB87' },
      { name: 'Dissolved Natural Lactose', percentage: 10, description: 'Thermally converted milk sugars', color: '#CC975E' },
    ],
  },
  {
    id: 3,
    stageNumber: '04',
    title: 'The Symmetrical Pour',
    subtitle: 'Crema Displacement & Latte Art',
    description:
      'With the pitcher spout dropped to within 5 mm of the espresso surface, wrist oscillations gently displace the dark golden crema. White microfoam rises through the surface tension, sculpting crisp rosettas, tulips, and swans.',
    image: '/images/scenes/latte-art.jpg',
    temperatureC: 65,
    temperatureF: 149.0,
    duration: '10 sec',
    pressure: 'Gravity & Wrist Kinetic',
    parameterName: 'Spout Elevation',
    parameterValue: '4 mm Close Horizon',
    statusLabel: 'Symmetrical Pattern Bloom',
    thermalZone: 'Equilibrium Heat',
    anatomyTitle: 'Latte Art Boundary Anatomy',
    anatomyLayers: [
      { name: 'Elastic Crema Canvas', percentage: 40, description: 'Viscoelastic golden boundary layer', color: '#914B25' },
      { name: 'White Microfoam Motif', percentage: 40, description: 'High-contrast textured milk motif', color: '#EEDDB7' },
      { name: 'Sub-surface Coffee Base', percentage: 20, description: 'Integrated espresso-milk fusion', color: '#491C12' },
    ],
  },
  {
    id: 4,
    stageNumber: '05',
    title: 'The Sensory Culmination',
    subtitle: 'The Perfect Harmonized Cup',
    description:
      'Served in a pre-warmed 220ml ceramic vessel. The dense crema crown insulates and preserves volatile chocolate, roasted hazelnut, and toasted caramel notes for an unforgettable tasting experience.',
    image: '/images/scenes/perfect-cup.jpg',
    temperatureC: 60,
    temperatureF: 140.0,
    duration: 'Instantaneous',
    pressure: 'Atmospheric Resting',
    parameterName: 'Serving Equilibrium',
    parameterValue: '100% Balanced Profile',
    statusLabel: 'Artisanal Perfection Achieved',
    thermalZone: 'Optimal Tasting Temp',
    anatomyTitle: 'Finished Vessel Stratification',
    anatomyLayers: [
      { name: 'Velvety Microfoam Crown', percentage: 33, description: 'Dense aromatic golden insulation', color: '#DFBB87' },
      { name: 'Silky Milk & Espresso Body', percentage: 34, description: 'Harmonious sweetness & balance', color: '#CC975E' },
      { name: 'Concentrated Espresso Base', percentage: 33, description: 'Rich dark chocolate foundation', color: '#250F0C' },
    ],
  },
];

// Normalized coordinates for the 5 stages on the SVG temperature curve (width: 500, height: 160)
// Points correspond to: [Grind (22C), Extraction (93.5C), Milk (64C), Pour (65C), Serve (60C)]
// y-scale: 20C -> y=140, 100C -> y=20
const CURVE_POINTS = [
  { x: 45, y: 136, temp: 22 },
  { x: 155, y: 26, temp: 93.5 },
  { x: 275, y: 72, temp: 64 },
  { x: 385, y: 70, temp: 65 },
  { x: 465, y: 78, temp: 60 },
];

export default function BrewLab() {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const gradientId = useId();

  const currentStage = BREWING_STAGES[activeStageIndex];
  const currentPoint = CURVE_POINTS[activeStageIndex];

  // GSAP ScrollTrigger Integration for smooth scroll-driven stage progression
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const element = triggerRef.current;
    if (!element) return;

    // Pin timeline on desktop (width >= 1024px)
    const isDesktop = window.innerWidth >= 1024;
    if (!isDesktop) return;

    const scrollTrigger = ScrollTrigger.create({
      trigger: element,
      start: 'top top',
      end: '+=250%',
      pin: true,
      scrub: 0.8,
      anticipatePin: 1,
      onUpdate: (self) => {
        // Map 0 -> 1 progress smoothly across the 5 stages
        const stageIndex = Math.min(
          BREWING_STAGES.length - 1,
          Math.floor(self.progress * BREWING_STAGES.length)
        );
        setActiveStageIndex(stageIndex);
      },
    });

    return () => {
      scrollTrigger.kill();
    };
  }, []);

  // Keyboard navigation for accessible timeline jumping
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        setActiveStageIndex((prev) => Math.min(BREWING_STAGES.length - 1, prev + 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        setActiveStageIndex((prev) => Math.max(0, prev - 1));
      }
    },
    []
  );

  return (
    <section
      id="brew-lab"
      ref={triggerRef}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Interactive Brewing Timeline"
      className="relative min-h-screen w-full bg-espresso text-milk-foam py-24 lg:py-28 px-6 md:px-12 lg:px-20 border-t border-roasted-coffee/30 overflow-hidden outline-none focus-visible:ring-1 focus-visible:ring-golden-caramel/40"
    >
      {/* Cinematic Ambient Atmosphere & Volumetric Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[650px] h-[650px] bg-roasted-coffee/20 blur-[200px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[550px] h-[550px] bg-golden-caramel/10 blur-[180px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(37,15,12,0.85)_100%)]" />
      </div>

      <div ref={containerRef} className="relative z-20 max-w-7xl mx-auto flex flex-col justify-between">
        {/* 1. Master Section Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-golden-caramel/35 bg-chocolate/50 px-4 py-1.5 text-xs font-mono tracking-[0.25em] text-golden-caramel backdrop-blur-md mb-4 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 animate-pulse text-golden-caramel" />
            <span>ARTISANAL CHRONOLOGY • 5 MASTER STAGES</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl text-milk-foam font-normal tracking-tight">
            The Interactive{' '}
            <span className="italic text-warm-crema font-light">Brewing Timeline.</span>
          </h2>

          <p className="mt-4 text-warm-crema/85 font-light text-base sm:text-lg leading-relaxed">
            Follow the chronological alchemy of coffee creation. Scroll through each artisanal stage to witness authentic macro extraction, thermal dynamics, and anatomical stratification.
          </p>
        </div>

        {/* 2. Horizontal Conduit Stepper (Interactive & Scroll-Synchronized) */}
        <div className="relative mb-12 overflow-x-auto pb-4 scrollbar-none">
          <div className="relative flex items-center justify-between min-w-[720px] gap-2 bg-chocolate/40 border border-roasted-coffee/60 rounded-2xl p-2.5 backdrop-blur-xl">
            {/* Background Conduit Connecting Line */}
            <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-[2px] bg-roasted-coffee/50 pointer-events-none" />
            <motion.div
              className="absolute left-8 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-burnt-caramel via-golden-caramel to-milk-foam pointer-events-none transition-all duration-500"
              style={{
                width: `${(activeStageIndex / (BREWING_STAGES.length - 1)) * 90}%`,
              }}
            />

            {BREWING_STAGES.map((stage, idx) => {
              const isActive = activeStageIndex === idx;
              const isPast = activeStageIndex > idx;

              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStageIndex(idx)}
                  data-magnetic="true"
                  className={`group relative z-10 flex-1 flex items-center gap-3 p-3 rounded-xl transition-all duration-300 text-left ${
                    isActive
                      ? 'bg-espresso/95 border border-golden-caramel shadow-[0_0_25px_rgba(204,151,94,0.25)] scale-[1.02]'
                      : 'hover:bg-chocolate/60 border border-transparent opacity-80 hover:opacity-100'
                  }`}
                >
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-br from-burnt-caramel to-golden-caramel text-espresso shadow-md'
                        : isPast
                        ? 'bg-roasted-coffee/90 text-golden-caramel border border-golden-caramel/40'
                        : 'bg-espresso/80 text-warm-crema/60 border border-roasted-coffee/70'
                    }`}
                  >
                    {isPast ? <CheckCircle2 className="h-4 w-4 text-golden-caramel" /> : stage.stageNumber}
                  </div>

                  <div className="overflow-hidden">
                    <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-golden-caramel">
                      Stage {stage.stageNumber}
                    </span>
                    <span
                      className={`block font-serif text-sm truncate transition-colors ${
                        isActive ? 'text-milk-foam font-medium' : 'text-warm-crema/70'
                      }`}
                    >
                      {stage.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. The Grand Timeline Atelier Grid */}
        <div className="relative rounded-3xl border border-golden-caramel/35 bg-gradient-to-b from-[#260F0C] to-[#1A0B09] backdrop-blur-2xl p-6 sm:p-10 lg:p-12 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.9)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column (Editorial Narrative, Animated Thermal Curve & Anatomical Cutaway) */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                {/* Stage Watermark & Eyebrow */}
                <div className="flex items-center justify-between mb-4 border-b border-roasted-coffee/40 pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-golden-caramel uppercase tracking-[0.25em]">
                    <span className="h-2 w-2 rounded-full bg-golden-caramel animate-ping" />
                    <span>Stage {currentStage.stageNumber} of 05</span>
                    <span>•</span>
                    <span className="text-warm-crema/75">{currentStage.thermalZone}</span>
                  </div>

                  <span className="font-serif text-5xl sm:text-6xl text-roasted-coffee/35 font-bold select-none leading-none">
                    {currentStage.stageNumber}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStage.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="block font-mono text-xs uppercase tracking-[0.2em] text-golden-caramel mb-1">
                      {currentStage.subtitle}
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-milk-foam font-normal mb-4">
                      {currentStage.title}
                    </h3>

                    <p className="text-warm-crema/90 text-base sm:text-lg leading-relaxed font-light mb-6">
                      {currentStage.description}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Animated Temperature Curve & Thermal Dynamics Panel */}
                <div className="rounded-2xl border border-roasted-coffee/70 bg-chocolate/30 p-5 mb-6 backdrop-blur-md">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2 font-mono text-xs text-golden-caramel uppercase tracking-widest">
                      <Thermometer className="h-4 w-4 text-golden-caramel" />
                      <span>Dynamic Thermal Extraction Curve</span>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-xs text-milk-foam bg-espresso/80 border border-golden-caramel/40 px-2.5 py-1 rounded-full">
                      <Flame className="h-3 w-3 text-golden-caramel" />
                      <span className="font-bold">{currentStage.temperatureC}°C</span>
                      <span className="text-warm-crema/60 font-light">({currentStage.temperatureF}°F)</span>
                    </div>
                  </div>

                  {/* SVG Temperature Curve Graph */}
                  <div className="relative w-full h-32 sm:h-36">
                    <svg viewBox="0 0 500 160" fill="none" className="w-full h-full overflow-visible">
                      <defs>
                        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#662C18" />
                          <stop offset="35%" stopColor="#CC975E" />
                          <stop offset="70%" stopColor="#DFBB87" />
                          <stop offset="100%" stopColor="#B16E3B" />
                        </linearGradient>
                        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                          <feGaussianBlur stdDeviation="3" result="blur" />
                          <feComposite in="SourceGraphic" in2="blur" operator="over" />
                        </filter>
                      </defs>

                      {/* Horizontal Reference Grid Lines (100C, 65C, 20C) */}
                      <line x1="20" y1="26" x2="480" y2="26" stroke="#491C12" strokeWidth="1" strokeDasharray="3 3" />
                      <text x="490" y="30" fill="#DFBB87" fontSize="8" fontFamily="monospace" opacity="0.6">95°C</text>

                      <line x1="20" y1="72" x2="480" y2="72" stroke="#491C12" strokeWidth="1" strokeDasharray="3 3" />
                      <text x="490" y="76" fill="#DFBB87" fontSize="8" fontFamily="monospace" opacity="0.6">65°C</text>

                      <line x1="20" y1="136" x2="480" y2="136" stroke="#491C12" strokeWidth="1" strokeDasharray="3 3" />
                      <text x="490" y="140" fill="#DFBB87" fontSize="8" fontFamily="monospace" opacity="0.6">20°C</text>

                      {/* Smooth Bezier Spline connecting all 5 stages */}
                      <path
                        d="M 45 136 C 90 136, 110 26, 155 26 C 210 26, 235 72, 275 72 C 325 72, 350 70, 385 70 C 420 70, 440 78, 465 78"
                        stroke={`url(#${gradientId})`}
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        filter="url(#glow)"
                      />

                      {/* Passive Stage Nodes on Curve */}
                      {CURVE_POINTS.map((pt, index) => (
                        <circle
                          key={index}
                          cx={pt.x}
                          cy={pt.y}
                          r="4"
                          fill={index <= activeStageIndex ? '#DFBB87' : '#491C12'}
                          stroke="#CC975E"
                          strokeWidth="1.5"
                          className="cursor-pointer transition-all hover:scale-125"
                          onClick={() => setActiveStageIndex(index)}
                        />
                      ))}

                      {/* Dynamic Active Stage Beacon Glowing Dot (Glides with smooth motion) */}
                      <motion.g
                        initial={false}
                        animate={{ x: currentPoint.x, y: currentPoint.y }}
                        transition={{ type: 'spring', stiffness: 260, damping: 25 }}
                      >
                        <circle r="14" fill="#CC975E" fillOpacity="0.25" className="animate-ping" />
                        <circle r="7" fill="#EEDDB7" stroke="#250F0C" strokeWidth="2" filter="url(#glow)" />
                      </motion.g>
                    </svg>
                  </div>
                </div>

                {/* Anatomical Liquid & Ingredient Stratification Cutaway */}
                <div className="rounded-2xl border border-roasted-coffee/60 bg-espresso/80 p-5 backdrop-blur-md mb-8">
                  <div className="flex items-center justify-between mb-3 font-mono text-xs text-golden-caramel uppercase tracking-widest">
                    <span className="flex items-center gap-2">
                      <Layers className="h-3.5 w-3.5" />
                      <span>{currentStage.anatomyTitle}</span>
                    </span>
                    <span className="text-warm-crema/70">{currentStage.statusLabel}</span>
                  </div>

                  {/* Multi-Layer Stacked Horizontal Gauge */}
                  <div className="relative h-4 w-full overflow-hidden rounded-full bg-espresso border border-roasted-coffee/70 flex p-0.5">
                    {currentStage.anatomyLayers.map((layer, lIdx) => (
                      <motion.div
                        key={layer.name}
                        initial={{ width: 0 }}
                        animate={{ width: `${layer.percentage}%` }}
                        transition={{ duration: 0.6, delay: lIdx * 0.1, ease: 'easeOut' }}
                        className="h-full rounded-sm"
                        style={{ backgroundColor: layer.color }}
                        title={`${layer.name}: ${layer.percentage}%`}
                      />
                    ))}
                  </div>

                  {/* Granular Stratum Breakdown Labels */}
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[11px] text-warm-crema/80">
                    {currentStage.anatomyLayers.map((layer) => (
                      <div key={layer.name} className="flex flex-col border-l border-roasted-coffee/60 pl-2.5">
                        <span className="text-milk-foam font-semibold">
                          {layer.percentage}% • {layer.name}
                        </span>
                        <span className="text-warm-crema/60 text-[9px] truncate">{layer.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Navigation Arrows & Stage Jump Actions */}
              <div className="flex items-center justify-between border-t border-roasted-coffee/40 pt-6">
                <button
                  disabled={activeStageIndex === 0}
                  onClick={() => setActiveStageIndex((prev) => Math.max(0, prev - 1))}
                  data-magnetic="true"
                  className="flex items-center gap-2 rounded-full border border-golden-caramel/40 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-warm-crema disabled:opacity-30 hover:border-golden-caramel hover:text-milk-foam transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Previous Stage</span>
                </button>

                <span className="font-mono text-xs text-golden-caramel tracking-widest">
                  STAGE 0{activeStageIndex + 1} / 05
                </span>

                <button
                  onClick={() =>
                    setActiveStageIndex((prev) => (prev < BREWING_STAGES.length - 1 ? prev + 1 : 0))
                  }
                  data-magnetic="true"
                  className="flex items-center gap-2 rounded-full bg-gradient-to-r from-burnt-caramel to-golden-caramel px-6 py-2.5 font-mono text-xs uppercase tracking-wider text-espresso font-bold hover:shadow-[0_0_20px_rgba(204,151,94,0.4)] transition-all hover:scale-105 active:scale-95"
                >
                  <span>{activeStageIndex === BREWING_STAGES.length - 1 ? 'Replay Timeline' : 'Next Stage'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Column (Cinematic Macro Window & Physical Barista Telemetry) */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              {/* Cinematic Macro Visual Window with Smooth Cross-Fade */}
              <div className="relative aspect-[16/12] w-full rounded-2xl overflow-hidden border border-golden-caramel/45 shadow-[0_20px_50px_rgba(0,0,0,0.85)] bg-espresso">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStage.image}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={currentStage.image}
                      alt={currentStage.title}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/15 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Top Floating Stage Indicator Pill */}
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2 rounded-full bg-espresso/85 border border-golden-caramel/40 px-3.5 py-1.5 font-mono text-xs text-golden-caramel backdrop-blur-md shadow-lg">
                  <span className="flex h-2 w-2 rounded-full bg-golden-caramel animate-ping" />
                  <span>Stage 0{activeStageIndex + 1} • {currentStage.title}</span>
                </div>

                {/* Top Right Technical Calibration Pill */}
                <div className="absolute top-4 right-4 z-20 hidden sm:flex items-center gap-2 rounded-full bg-espresso/85 border border-roasted-coffee/80 px-3.5 py-1.5 font-mono text-xs text-warm-crema backdrop-blur-md">
                  <Gauge className="h-3.5 w-3.5 text-golden-caramel" />
                  <span>{currentStage.parameterValue}</span>
                </div>

                {/* Bottom Overlay Telemetry Deck */}
                <div className="absolute bottom-4 left-4 right-4 z-20 grid grid-cols-3 gap-2 font-mono text-xs text-warm-crema bg-espresso/90 p-3.5 rounded-xl border border-roasted-coffee/80 backdrop-blur-md">
                  <div className="border-r border-roasted-coffee/60 pr-2">
                    <span className="block text-[9px] uppercase text-golden-caramel tracking-wider">Duration</span>
                    <span className="text-milk-foam font-semibold">{currentStage.duration}</span>
                  </div>

                  <div className="border-r border-roasted-coffee/60 pr-2">
                    <span className="block text-[9px] uppercase text-golden-caramel tracking-wider">Hydraulic Force</span>
                    <span className="text-milk-foam font-semibold">{currentStage.pressure}</span>
                  </div>

                  <div>
                    <span className="block text-[9px] uppercase text-golden-caramel tracking-wider">Thermal Zone</span>
                    <span className="text-milk-foam font-semibold">{currentStage.temperatureC}°C PID</span>
                  </div>
                </div>
              </div>

              {/* Physical Parameter Quick Gauges */}
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-roasted-coffee/60 bg-espresso/70 p-4 backdrop-blur-md flex items-center gap-3">
                  <Clock className="h-5 w-5 text-golden-caramel flex-shrink-0" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-warm-crema/60 tracking-wider">
                      Process Duration
                    </span>
                    <span className="font-serif text-lg text-milk-foam font-semibold">
                      {currentStage.duration}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-roasted-coffee/60 bg-espresso/70 p-4 backdrop-blur-md flex items-center gap-3">
                  <Gauge className="h-5 w-5 text-golden-caramel flex-shrink-0" />
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-warm-crema/60 tracking-wider">
                      Target Parameter
                    </span>
                    <span className="font-serif text-lg text-milk-foam font-semibold truncate block">
                      {currentStage.parameterValue.split(' ')[0]} {currentStage.parameterValue.split(' ')[1] || ''}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
