'use client';

import { useState, useId, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Gauge,
  Flame,
  Thermometer,
  Clock,
  Droplets,
  Sliders,
  RotateCcw,
  CheckCircle2,
  Award,
  Layers,
  Compass,
} from 'lucide-react';

interface Preset {
  id: string;
  name: string;
  category: string;
  grind: number; // 180 to 500 (µm)
  pressure: number; // 6.0 to 12.0 (Bar)
  milk: number; // 0 to 75 (%)
  image: string;
  tastingNotes: string[];
  cremaThickness: string;
  bodyScore: number;
  sweetnessScore: number;
  tempC: number;
  badge: string;
}

const PRESETS: Preset[] = [
  {
    id: 'espresso-92',
    name: 'The 9.2 Bar Imperial Espresso',
    category: 'Pure Extraction',
    grind: 235,
    pressure: 9.2,
    milk: 0,
    image: '/images/coffees/espresso.jpg',
    tastingNotes: ['Roasted Cacao 85%', 'Hazelnut Oil', 'Toasted Caramel', 'Dried Black Fig'],
    cremaThickness: '4.2 mm Dense Hazelnut',
    bodyScore: 9.6,
    sweetnessScore: 7.8,
    tempC: 93.5,
    badge: 'Golden Cup Standard',
  },
  {
    id: 'cortado-velvet',
    name: 'Velvet Cortado',
    category: 'Harmonized Balance',
    grind: 245,
    pressure: 9.0,
    milk: 45,
    image: '/images/coffees/cortado.jpg',
    tastingNotes: ['Spiced Caramel', 'Roasted Almond', 'Milk Chocolate', 'Butterscotch'],
    cremaThickness: '3.5 mm Integrated Silky',
    bodyScore: 8.8,
    sweetnessScore: 8.9,
    tempC: 68.0,
    badge: 'Silky 1:1 Fusion',
  },
  {
    id: 'cappuccino-silk',
    name: 'Silk Cappuccino',
    category: 'Microfoam Crown',
    grind: 260,
    pressure: 8.8,
    milk: 65,
    image: '/images/coffees/cappuccino.jpg',
    tastingNotes: ['Madagascar Vanilla', 'Velveteen Microfoam', 'Sweet Brioche', 'Toffee Nut'],
    cremaThickness: '12.0 mm Dense Microfoam',
    bodyScore: 8.2,
    sweetnessScore: 9.5,
    tempC: 64.0,
    badge: 'Peak Lactose Sweetness',
  },
  {
    id: 'ristretto-intenso',
    name: 'Ristretto Intenso',
    category: 'Concentrated Nectar',
    grind: 210,
    pressure: 9.6,
    milk: 0,
    image: '/images/coffees/double-espresso.jpg',
    tastingNotes: ['Intense Dark Truffle', 'Molasses', 'Smoked Oak', 'Wild Blackberry'],
    cremaThickness: '5.0 mm Viscoelastic Crema',
    bodyScore: 9.9,
    sweetnessScore: 6.5,
    tempC: 94.0,
    badge: '1:1.2 Short Pull',
  },
  {
    id: 'flat-white-grand-cru',
    name: 'Flat White Grand Cru',
    category: 'Micro-Texture Gold',
    grind: 240,
    pressure: 9.0,
    milk: 60,
    image: '/images/coffees/flat-white.jpg',
    tastingNotes: ['Crème Brûlée', 'Double Shot Body', 'Sweet Cream', 'Roasted Pecan'],
    cremaThickness: '2.5 mm Wet-Paint Foam',
    bodyScore: 9.1,
    sweetnessScore: 9.2,
    tempC: 65.0,
    badge: 'Double Ristretto Canvas',
  },
];

export default function BrewLab() {
  const [activePresetId, setActivePresetId] = useState<string>(PRESETS[0].id);
  const [grind, setGrind] = useState<number>(PRESETS[0].grind);
  const [pressure, setPressure] = useState<number>(PRESETS[0].pressure);
  const [milk, setMilk] = useState<number>(PRESETS[0].milk);
  const [isExtracting, setIsExtracting] = useState<boolean>(false);
  const [extractProgress, setExtractProgress] = useState<number>(0);
  const [extractionCompleted, setExtractionCompleted] = useState<boolean>(false);

  // Generate unique IDs for accessibility
  const grindInputId = useId();
  const pressureInputId = useId();
  const milkInputId = useId();

  // Apply a preset
  const handleSelectPreset = (preset: Preset) => {
    setActivePresetId(preset.id);
    setGrind(preset.grind);
    setPressure(preset.pressure);
    setMilk(preset.milk);
    setExtractionCompleted(false);
  };

  // Reset to default
  const handleReset = () => {
    handleSelectPreset(PRESETS[0]);
  };

  // Live calculated variables based on the dials
  const activeImage =
    milk === 0
      ? pressure > 9.4
        ? '/images/coffees/double-espresso.jpg'
        : '/images/coffees/espresso.jpg'
      : milk < 50
      ? '/images/coffees/cortado.jpg'
      : milk < 62
      ? '/images/coffees/flat-white.jpg'
      : '/images/coffees/cappuccino.jpg';

  const liveTempC = Math.round(93.5 - (milk / 75) * 29.5);
  const liveTempF = Math.round((liveTempC * 9) / 5 + 32);

  const isSweetSpot = pressure >= 8.8 && pressure <= 9.4;

  const cremaDescription =
    milk === 0
      ? isSweetSpot
        ? '4.5 mm Velveteen Tiger-Stripe'
        : pressure < 8.8
        ? '2.2 mm Under-Extracted Pale'
        : '3.2 mm Bitter High-Resistance'
      : `${Math.round(2 + (milk / 75) * 10)} mm Microfoam Crown`;

  const bodyScore = Math.max(
    6.0,
    Math.min(10.0, +(10 - ((grind - 200) / 100) * 1.2 - (milk / 75) * 1.8).toFixed(1))
  );

  const sweetnessScore = Math.max(
    5.0,
    Math.min(10.0, +(6.2 + (milk / 75) * 3.4).toFixed(1))
  );

  const extractionDuration = Math.round(
    20 + (1 - (grind - 180) / 320) * 12 + ((pressure - 6) / 6) * 4
  );

  // Dynamic Tasting Notes
  const activeTastingNotes = (() => {
    if (milk === 0) {
      if (pressure >= 9.2) {
        return ['Dark Cacao 85%', 'Hazelnut Oil', 'Toasted Caramel', 'Black Fig'];
      }
      return ['Bright Berry Acid', 'Orange Blossom', 'Almond Butter', 'Floral Jasmine'];
    }
    if (milk < 50) {
      return ['Spiced Caramel', 'Roasted Almond', 'Milk Chocolate', 'Butterscotch'];
    }
    return ['Madagascar Vanilla', 'Velveteen Microfoam', 'Sweet Brioche', 'Toffee Nut'];
  })();

  // Live Extraction Trigger
  const handleStartExtraction = () => {
    if (isExtracting) return;
    setIsExtracting(true);
    setExtractProgress(0);
    setExtractionCompleted(false);

    const interval = setInterval(() => {
      setExtractProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsExtracting(false);
          setExtractionCompleted(true);
          return 100;
        }
        return prev + 5;
      });
    }, 90);
  };

  // Calculate needle angle for Analog Pressure Gauge (-110deg at 6.0 Bar to +110deg at 12.0 Bar)
  const needleAngle = ((pressure - 6.0) / (12.0 - 6.0)) * 220 - 110;

  return (
    <section
      id="brew-lab"
      className="relative w-full bg-espresso text-milk-foam py-28 md:py-36 px-6 md:px-12 lg:px-20 border-t border-roasted-coffee/30 overflow-hidden"
    >
      {/* Living Ambient Atmospheric Glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{
            x: [0, 40, -40, 0],
            y: [0, -50, 30, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 -left-32 w-[650px] h-[650px] bg-roasted-coffee/20 blur-[180px] rounded-full"
        />
        <motion.div
          animate={{
            x: [0, -50, 40, 0],
            y: [0, 40, -40, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-10 -right-32 w-[600px] h-[600px] bg-golden-caramel/15 blur-[180px] rounded-full"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto">
        {/* Master Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-golden-caramel/35 bg-chocolate/50 px-4 py-1.5 text-xs font-mono tracking-[0.25em] text-golden-caramel backdrop-blur-md mb-4 shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-pulse" />
            <span>INTERACTIVE BARISTA LABORATORY • ATELIER D&apos;ALCHIMIE</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl text-milk-foam font-normal tracking-tight leading-[1.08]"
          >
            The Alchemist&apos;s{' '}
            <span className="italic text-warm-crema font-light block sm:inline">
              Crafting Console.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-4 text-warm-crema/85 font-light text-base sm:text-lg leading-relaxed"
          >
            Step behind the professional bar. Modulate titanium burr micron calibration, control
            hydraulic pressure, and balance microfoam. Watch the extraction chamber and aromatic profile
            respond in real time.
          </motion.p>

          {/* Quick Preset Filter Pills */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-8 flex flex-wrap justify-center items-center gap-2.5"
          >
            {PRESETS.map((p) => {
              const isActive = activePresetId === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => handleSelectPreset(p)}
                  className={`group relative px-4 py-2 rounded-full font-mono text-xs transition-all duration-300 flex items-center gap-2 border ${
                    isActive
                      ? 'border-golden-caramel bg-golden-caramel/20 text-milk-foam shadow-[0_0_20px_rgba(204,151,94,0.35)]'
                      : 'border-roasted-coffee/60 bg-chocolate/40 text-warm-crema/80 hover:border-golden-caramel/40 hover:text-milk-foam'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-all ${
                      isActive ? 'bg-golden-caramel scale-125' : 'bg-roasted-coffee group-hover:bg-golden-caramel/60'
                    }`}
                  />
                  <span className="tracking-wider">{p.name}</span>
                </button>
              );
            })}

            <button
              onClick={handleReset}
              title="Reset parameters to factory standard"
              className="p-2 rounded-full border border-roasted-coffee/60 bg-chocolate/30 text-warm-crema/60 hover:text-golden-caramel hover:border-golden-caramel/50 transition-all ml-1"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        </div>

        {/* The 2-Column Masterpiece Suite: Controls on Left, Real-time Visualizer on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* ========================================================================= */}
          {/* COLUMN 1: The Artisan Control Console (Interactive Sliders & Gauges)      */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 flex flex-col justify-between rounded-3xl border border-golden-caramel/35 bg-gradient-to-b from-[#2e140f]/90 via-espresso/95 to-[#1c0a08]/95 p-6 sm:p-8 lg:p-9 backdrop-blur-2xl shadow-[0_25px_60px_-10px_rgba(0,0,0,0.85)]"
          >
            <div>
              {/* Console Header */}
              <div className="flex items-center justify-between pb-5 mb-7 border-b border-roasted-coffee/60">
                <div className="flex items-center gap-2.5">
                  <Sliders className="h-4 w-4 text-golden-caramel" />
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-golden-caramel font-semibold">
                    CALIBRATION DECK • COMMANDES
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-golden-caramel animate-ping" />
                  <span className="font-mono text-[11px] text-warm-crema/70 uppercase tracking-widest">
                    SYSTEM ACTIVE
                  </span>
                </div>
              </div>

              {/* CONTROLS STACK */}
              <div className="space-y-7">
                {/* 1. MOUTURE / BURR CALIBRATION SLIDER */}
                <div className="rounded-2xl border border-roasted-coffee/70 bg-espresso/70 p-4 sm:p-5 backdrop-blur-md">
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor={grindInputId} className="flex items-center gap-2 font-mono text-xs text-warm-crema uppercase tracking-wider">
                      <Compass className="h-3.5 w-3.5 text-golden-caramel" />
                      <span>Burr Micron Calibration</span>
                    </label>
                    <span className="font-mono text-xs font-bold text-milk-foam bg-chocolate/80 border border-golden-caramel/40 px-2.5 py-0.5 rounded-full">
                      {grind} µm
                    </span>
                  </div>

                  <input
                    id={grindInputId}
                    type="range"
                    min="180"
                    max="500"
                    step="5"
                    value={grind}
                    onChange={(e) => {
                      setGrind(+e.target.value);
                      setActivePresetId('');
                      setExtractionCompleted(false);
                    }}
                    className="w-full accent-golden-caramel cursor-pointer h-2 bg-chocolate rounded-lg my-3"
                  />

                  {/* Micro-Particle Visual Matrix Strip */}
                  <div className="flex items-center justify-between text-[10px] font-mono text-warm-crema/60 mt-1">
                    <span>180 µm (Fine Turkish/Ristretto)</span>
                    <span className="text-golden-caramel font-semibold">
                      {grind < 250 ? 'Optimal Crema Surface' : grind < 350 ? 'Medium Aeration' : 'Coarse Filter'}
                    </span>
                    <span>500 µm (Coarse Press)</span>
                  </div>
                </div>

                {/* 2. HYDRAULIC PRESSURE & ANALOG GAUGE */}
                <div className="rounded-2xl border border-roasted-coffee/70 bg-espresso/70 p-4 sm:p-5 backdrop-blur-md">
                  <div className="flex items-center justify-between mb-3">
                    <label htmlFor={pressureInputId} className="flex items-center gap-2 font-mono text-xs text-warm-crema uppercase tracking-wider">
                      <Gauge className="h-3.5 w-3.5 text-golden-caramel" />
                      <span>Extraction Pressure</span>
                    </label>

                    <div className="flex items-center gap-1.5 font-mono text-xs">
                      {isSweetSpot && (
                        <span className="hidden sm:inline-block font-mono text-[10px] text-golden-caramel uppercase tracking-widest bg-golden-caramel/15 px-2 py-0.5 rounded border border-golden-caramel/30">
                          GOLDEN ZONE
                        </span>
                      )}
                      <span className="font-bold text-milk-foam bg-chocolate/80 border border-golden-caramel/40 px-2.5 py-0.5 rounded-full">
                        {pressure.toFixed(1)} Bar
                      </span>
                    </div>
                  </div>

                  {/* Analog Pressure Gauge Visualizer */}
                  <div className="flex items-center gap-5 my-2">
                    {/* Compact SVG Gauge */}
                    <div className="relative w-24 h-24 flex-shrink-0">
                      <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                        {/* Gauge Arc Track */}
                        <path
                          d="M 20 80 A 40 40 0 1 1 80 80"
                          fill="none"
                          stroke="#491C12"
                          strokeWidth="8"
                          strokeLinecap="round"
                        />
                        {/* Golden Sweet Spot Arc (between 8.8 and 9.4 bar approx) */}
                        <path
                          d="M 45 21 A 40 40 0 0 1 65 25"
                          fill="none"
                          stroke="#CC975E"
                          strokeWidth="9"
                          strokeLinecap="round"
                        />
                        {/* Rotating Needle */}
                        <g
                          transform={`translate(50, 50) rotate(${needleAngle})`}
                          className="transition-transform duration-300 ease-out"
                        >
                          <line x1="0" y1="0" x2="0" y2="-36" stroke="#EEDDB7" strokeWidth="2.5" strokeLinecap="round" />
                          <circle cx="0" cy="0" r="5" fill="#CC975E" stroke="#250F0C" strokeWidth="2" />
                        </g>
                      </svg>
                      <div className="absolute inset-0 flex items-end justify-center pb-2">
                        <span className="font-mono text-[9px] uppercase text-warm-crema/60">BAR</span>
                      </div>
                    </div>

                    <div className="flex-1">
                      <input
                        id={pressureInputId}
                        type="range"
                        min="6.0"
                        max="12.0"
                        step="0.1"
                        value={pressure}
                        onChange={(e) => {
                          setPressure(+e.target.value);
                          setActivePresetId('');
                          setExtractionCompleted(false);
                        }}
                        className="w-full accent-golden-caramel cursor-pointer h-2 bg-chocolate rounded-lg"
                      />
                      <p className="font-mono text-[10.5px] text-warm-crema/80 mt-2 leading-relaxed">
                        {isSweetSpot
                          ? 'Saturated 9.2 Bar sweet spot: unlocks pure lipid emulsification without astringency.'
                          : pressure < 8.8
                          ? 'Sub-optimal pressure: under-extraction risk, lighter body and reduced crema depth.'
                          : 'Over-pressure: increased bitterness and channel puncture through the coffee bed.'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3. MICRO-STEAM & MILK FOAM RATIO */}
                <div className="rounded-2xl border border-roasted-coffee/70 bg-espresso/70 p-4 sm:p-5 backdrop-blur-md">
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor={milkInputId} className="flex items-center gap-2 font-mono text-xs text-warm-crema uppercase tracking-wider">
                      <Droplets className="h-3.5 w-3.5 text-golden-caramel" />
                      <span>Steamed Microfoam &amp; Milk</span>
                    </label>
                    <span className="font-mono text-xs font-bold text-milk-foam bg-chocolate/80 border border-golden-caramel/40 px-2.5 py-0.5 rounded-full">
                      {milk}% Ratio
                    </span>
                  </div>

                  <input
                    id={milkInputId}
                    type="range"
                    min="0"
                    max="75"
                    step="5"
                    value={milk}
                    onChange={(e) => {
                      setMilk(+e.target.value);
                      setActivePresetId('');
                      setExtractionCompleted(false);
                    }}
                    className="w-full accent-golden-caramel cursor-pointer h-2 bg-chocolate rounded-lg my-3"
                  />

                  <div className="flex items-center justify-between text-[10px] font-mono text-warm-crema/60 mt-1">
                    <span>0% (Pure Espresso)</span>
                    <span className="text-golden-caramel font-semibold">
                      {milk === 0
                        ? '100% Espresso Extraction'
                        : milk < 40
                        ? 'Macchiato Stain'
                        : milk < 55
                        ? 'Cortado Equilibrium'
                        : 'Cappuccino / Latte Crown'}
                    </span>
                    <span>75% (Full Microfoam)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ACTION: COMMENCE EXTRACTION CTA */}
            <div className="pt-6 mt-6 border-t border-roasted-coffee/50">
              <button
                onClick={handleStartExtraction}
                disabled={isExtracting}
                className={`relative w-full py-4 px-6 rounded-2xl font-mono text-xs uppercase tracking-[0.25em] font-semibold transition-all duration-300 overflow-hidden flex items-center justify-center gap-3 shadow-lg ${
                  isExtracting
                    ? 'bg-chocolate/80 text-golden-caramel border border-golden-caramel/40 cursor-wait'
                    : 'bg-gradient-to-r from-burnt-caramel via-golden-caramel to-burnt-caramel text-espresso hover:brightness-110 active:scale-[0.99] shadow-[0_10px_25px_rgba(204,151,94,0.35)]'
                }`}
              >
                {/* Live Progress Bar Fill */}
                {isExtracting && (
                  <motion.div
                    className="absolute inset-0 bg-golden-caramel/25 origin-left"
                    style={{ width: `${extractProgress}%` }}
                  />
                )}

                <Flame className={`h-4 w-4 ${isExtracting ? 'animate-bounce text-golden-caramel' : 'text-espresso'}`} />
                <span className="relative z-10">
                  {isExtracting
                    ? `Extraction in Progress (${extractProgress}%)`
                    : extractionCompleted
                    ? 'Re-Calibrate & Extract Shot'
                    : 'Commence Live Extraction'}
                </span>
              </button>

              {/* Extraction Completed Seal */}
              <AnimatePresence>
                {extractionCompleted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-3.5 p-3 rounded-xl bg-golden-caramel/15 border border-golden-caramel/40 flex items-center justify-between text-xs font-mono text-milk-foam"
                  >
                    <span className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-golden-caramel" />
                      <span>Extraction Calibrated at {pressure.toFixed(1)} Bar</span>
                    </span>
                    <span className="text-golden-caramel font-semibold uppercase text-[10px]">
                      Yield: 100% Certified
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* ========================================================================= */}
          {/* COLUMN 2: Real-time Extraction Chamber, Dynamic Vessel & Flavor Radar     */}
          {/* ========================================================================= */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 flex flex-col justify-between rounded-3xl border border-golden-caramel/35 bg-gradient-to-b from-[#2e140f]/90 via-espresso/95 to-[#1c0a08]/95 p-6 sm:p-8 lg:p-9 backdrop-blur-2xl shadow-[0_25px_60px_-10px_rgba(0,0,0,0.85)]"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-5 mb-7 border-b border-roasted-coffee/60">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 text-golden-caramel" />
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-golden-caramel font-semibold">
                    EXTRACTION CHAMBER • PROFIL SENSORIEL
                  </span>
                </div>
                <div className="font-mono text-xs text-warm-crema/80 bg-chocolate/80 border border-golden-caramel/40 px-3 py-1 rounded-full flex items-center gap-1.5">
                  <Thermometer className="h-3.5 w-3.5 text-golden-caramel" />
                  <span>{liveTempC}°C</span>
                  <span className="text-warm-crema/60 text-[10px]">({liveTempF}°F)</span>
                </div>
              </div>

              {/* Dynamic Coffee Vessel Visual Window (Real Photography + Dynamic Overlay) */}
              <div
                data-protected-asset="true"
                className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-golden-caramel/45 shadow-[0_20px_50px_rgba(0,0,0,0.85)] bg-espresso group select-none mb-7"
              >
                {/* Authentic Macro Coffee Image */}
                <Image
                  src={activeImage}
                  alt="Live calibrated coffee cup"
                  fill
                  draggable={false}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover transition-all duration-700 ease-out group-hover:scale-105 pointer-events-none select-none"
                />

                {/* Subtle Chiaroscuro Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/30 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-espresso/40 via-transparent to-espresso/40 pointer-events-none" />

                {/* Transparent Protective Shield */}
                <div aria-hidden="true" className="absolute inset-0 z-10 pointer-events-none select-none" />

                {/* Top Badge: Calibration Status */}
                <div className="absolute top-3.5 left-3.5 z-20 flex items-center gap-2 rounded-full bg-espresso/90 border border-golden-caramel/40 px-3 py-1 font-mono text-xs text-golden-caramel backdrop-blur-md shadow-md">
                  <span className="h-2 w-2 rounded-full bg-golden-caramel animate-ping" />
                  <span>{isSweetSpot ? 'Golden Cup Extraction' : 'Custom Calibration'}</span>
                </div>

                {/* Bottom Overlay Pill: Crema Stratification & Duration */}
                <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between p-3 rounded-xl bg-espresso/90 border border-roasted-coffee/80 backdrop-blur-md font-mono text-xs text-warm-crema">
                  <div>
                    <span className="block text-[9.5px] uppercase text-golden-caramel tracking-wider">
                      Crema Thickness
                    </span>
                    <span className="text-milk-foam font-semibold">{cremaDescription}</span>
                  </div>

                  <div className="text-right">
                    <span className="block text-[9.5px] uppercase text-golden-caramel tracking-wider flex items-center gap-1 justify-end">
                      <Clock className="h-2.5 w-2.5" />
                      Target Flow
                    </span>
                    <span className="text-milk-foam font-semibold">{extractionDuration} sec</span>
                  </div>
                </div>
              </div>

              {/* LIVE RADAR: Sensory Score Meters */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {/* Body & Viscosity Meter */}
                <div className="rounded-2xl border border-roasted-coffee/60 bg-espresso/70 p-4 backdrop-blur-md">
                  <div className="flex items-center justify-between mb-2 font-mono text-xs">
                    <span className="text-warm-crema/80">Body &amp; Viscosity</span>
                    <span className="text-golden-caramel font-bold">{bodyScore} / 10</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-chocolate overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-roasted-coffee to-golden-caramel rounded-full"
                      style={{ width: `${bodyScore * 10}%` }}
                    />
                  </div>
                </div>

                {/* Sweetness Balance Meter */}
                <div className="rounded-2xl border border-roasted-coffee/60 bg-espresso/70 p-4 backdrop-blur-md">
                  <div className="flex items-center justify-between mb-2 font-mono text-xs">
                    <span className="text-warm-crema/80">Natural Sweetness</span>
                    <span className="text-golden-caramel font-bold">{sweetnessScore} / 10</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-chocolate overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-burnt-caramel to-milk-foam rounded-full"
                      style={{ width: `${sweetnessScore * 10}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Dynamic Tasting Notes Spectrum */}
              <div className="rounded-2xl border border-roasted-coffee/60 bg-espresso/70 p-4 backdrop-blur-md">
                <span className="block font-mono text-[10.5px] uppercase tracking-[0.2em] text-golden-caramel mb-2.5">
                  FLAVOR SPECTRUM • NOTES DÉGUSTATION
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeTastingNotes.map((note) => (
                    <span
                      key={note}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-chocolate/60 border border-roasted-coffee/80 text-warm-crema"
                    >
                      <span className="h-1 w-1 rounded-full bg-golden-caramel" />
                      <span>{note}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Atelier Certification Tag */}
            <div className="pt-6 mt-6 border-t border-roasted-coffee/50 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-warm-crema/70">
              <span className="flex items-center gap-2">
                <Award className="h-4 w-4 text-golden-caramel" />
                <span>9.2 Bar Saturated Rotary Pump</span>
              </span>
              <span className="text-golden-caramel">PID Calibration ±0.2°C</span>
            </div>
          </motion.div>
        </div>

        {/* Masterclass Precision Banner at the Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-16 sm:mt-20 text-center max-w-3xl mx-auto rounded-3xl border border-golden-caramel/40 bg-gradient-to-b from-[#2D120D] to-espresso p-8 sm:p-10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] backdrop-blur-xl"
        >
          <div className="h-11 w-11 rounded-full border border-golden-caramel/50 flex items-center justify-center mx-auto mb-4 bg-chocolate/60 text-golden-caramel shadow-[0_0_20px_rgba(204,151,94,0.3)]">
            <CheckCircle2 className="h-5 w-5 text-golden-caramel" />
          </div>

          <span className="font-mono text-xs uppercase tracking-[0.25em] text-golden-caramel block mb-2">
            ATELIER BENCHMARK • THE GOLDEN CUP STANDARD
          </span>

          <h3 className="font-serif text-3xl sm:text-4xl text-milk-foam font-normal mb-3">
            &ldquo;Crafted with Passion. Served with Perfection.&rdquo;
          </h3>

          <p className="text-warm-crema/80 font-light text-sm sm:text-base leading-relaxed">
            Every millimeter of crema, micron of particle density, and bar of extraction pressure is
            governed by artisanal discipline. Experience coffee as pure craftsmanship.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
