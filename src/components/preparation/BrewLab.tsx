'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  Thermometer,
  Clock,
  Gauge,
  Layers,
  Flame,
  CheckCircle2,
  ChevronDown,
} from 'lucide-react';

interface StageData {
  id: number;
  stageNumber: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imagePosition?: string;
  temperatureC: number;
  temperatureF: number;
  duration: string;
  pressure: string;
  parameterName: string;
  parameterValue: string;
  thermalZone: string;
  statusBadge: string;
  curveActiveIndex: number;
  anatomyTitle: string;
  anatomyLayers: {
    name: string;
    percentage: number;
    description: string;
    color: string;
  }[];
}

const VERTICAL_STAGES: StageData[] = [
  {
    id: 1,
    stageNumber: '01',
    title: 'Precision Micro-Grinding',
    subtitle: 'Cellular Particle Calibration',
    description:
      'High-altitude roasted beans enter hardened conical titanium burrs. The grinding process creates a calibrated bimodal particle distribution (220–250 µm) that maximizes aromatic surface area while preventing astringent microscopic fines.',
    image: '/images/scenes/grinding.jpg',
    imagePosition: 'center center',
    temperatureC: 22,
    temperatureF: 71.6,
    duration: '12 sec',
    pressure: '1.0 Bar (Atmospheric)',
    parameterName: 'Burr Calibration',
    parameterValue: '240 µm Particle Metric',
    thermalZone: 'Ambient Room Temp',
    statusBadge: 'Puck Formation & Level Tamp',
    curveActiveIndex: 0,
    anatomyTitle: 'Coffee Matrix Anatomy',
    anatomyLayers: [
      { name: 'Ground Core Particles', percentage: 65, description: 'Uniform 240 µm micro-granules', color: '#662C18' },
      { name: 'Trapped CO2 & Volatiles', percentage: 25, description: 'Freshly degassed roast bouquet', color: '#B16E3B' },
      { name: 'Inter-Particle Void Matrix', percentage: 10, description: 'Pores for hydraulic water ingress', color: '#DFBB87' },
    ],
  },
  {
    id: 2,
    stageNumber: '02',
    title: '9.2 Bar Hydraulic Extraction',
    subtitle: 'Pure Crema Emulsion & Lipid Crown',
    description:
      'Purified water at 93.5°C penetrates the compacted puck under 9.2 bars of calibrated hydraulic pressure. Aromatic lipids, melanoidins, and soluble oils emulsify into the dense, hazelnut-hued crema crown resting atop the deep espresso body.',
    image: '/images/scenes/extraction.jpg',
    imagePosition: 'center center',
    temperatureC: 93.5,
    temperatureF: 200.3,
    duration: '28 sec',
    pressure: '9.2 Bars Saturated',
    parameterName: 'PID Water Temp',
    parameterValue: '93.5°C PID • 9.2 Bar',
    thermalZone: 'Peak Extraction Heat',
    statusBadge: 'Velvety Crema Crown Formed',
    curveActiveIndex: 1,
    anatomyTitle: 'Extracted Espresso Anatomy',
    anatomyLayers: [
      { name: 'Emulsified Crema Lipids', percentage: 38, description: 'Micro-bubbles & golden coffee oils', color: '#CC975E' },
      { name: 'Dissolved Soluble Solids', percentage: 42, description: 'Organic acids, sugars & caffeine', color: '#491C12' },
      { name: 'Hydraulic Water Carrier', percentage: 20, description: 'Softened water (50 ppm minerality)', color: '#DFBB87' },
    ],
  },
  {
    id: 3,
    stageNumber: '03',
    title: 'Hydro-Thermal Milk Aeration',
    subtitle: 'Lactose Sweetness Activation',
    description:
      'Dry micro-steam injects kinetic vortices into fresh whole milk. At 64°C, whey proteins naturally unfold to trap microscopic air bubbles (<0.1 mm), creating a glossy "wet-paint" microfoam with silky mouthfeel and zero added sugar.',
    image: '/images/scenes/milk.jpg',
    imagePosition: 'center center',
    temperatureC: 64,
    temperatureF: 147.2,
    duration: '18 sec',
    pressure: '1.4 Bar Steam Wand',
    parameterName: 'Micro-Steam Temp',
    parameterValue: '64.0°C Peak Lactose',
    thermalZone: 'Denaturation Optimum',
    statusBadge: 'Wet-Paint Microfoam Texture',
    curveActiveIndex: 2,
    anatomyTitle: 'Microfoam Emulsion Anatomy',
    anatomyLayers: [
      { name: 'Liquid Steamed Milk Body', percentage: 55, description: 'Heated to natural sweetness peak', color: '#EEDDB7' },
      { name: 'Structured Microfoam Crown', percentage: 35, description: 'Globular protein-stabilized air', color: '#DFBB87' },
      { name: 'Dissolved Natural Lactose', percentage: 10, description: 'Thermally converted milk sugars', color: '#CC975E' },
    ],
  },
  {
    id: 4,
    stageNumber: '04',
    title: 'The Symmetrical Pour',
    subtitle: 'Crema Displacement & Latte Art',
    description:
      'With the pitcher spout dropped to within 5 mm of the espresso surface, wrist oscillations gently displace the dark golden crema. White microfoam rises through the surface tension, sculpting crisp rosettas, tulips, and swans.',
    image: '/images/scenes/latte-art.jpg',
    imagePosition: 'center 58%',
    temperatureC: 65,
    temperatureF: 149.0,
    duration: '10 sec',
    pressure: 'Gravity & Wrist Kinetic',
    parameterName: 'Spout Elevation',
    parameterValue: '4 mm Close Horizon',
    thermalZone: 'Equilibrium Heat',
    statusBadge: 'Symmetrical Pattern Bloom',
    curveActiveIndex: 3,
    anatomyTitle: 'Latte Art Boundary Anatomy',
    anatomyLayers: [
      { name: 'Elastic Crema Canvas', percentage: 40, description: 'Viscoelastic golden boundary layer', color: '#914B25' },
      { name: 'White Microfoam Motif', percentage: 40, description: 'High-contrast textured milk motif', color: '#EEDDB7' },
      { name: 'Sub-surface Coffee Base', percentage: 20, description: 'Integrated espresso-milk fusion', color: '#491C12' },
    ],
  },
  {
    id: 5,
    stageNumber: '05',
    title: 'The Sensory Culmination',
    subtitle: 'The Perfect Harmonized Cup',
    description:
      'Served in a pre-warmed 220ml ceramic vessel. The dense crema crown insulates and preserves volatile chocolate, roasted hazelnut, and toasted caramel notes for an unforgettable tasting experience.',
    image: '/images/scenes/perfect-cup.jpg',
    imagePosition: 'center 45%',
    temperatureC: 60,
    temperatureF: 140.0,
    duration: 'Instantaneous',
    pressure: 'Atmospheric Resting',
    parameterName: 'Serving Equilibrium',
    parameterValue: '100% Balanced Profile',
    thermalZone: 'Optimal Tasting Temp',
    statusBadge: 'Artisanal Perfection Achieved',
    curveActiveIndex: 4,
    anatomyTitle: 'Finished Vessel Stratification',
    anatomyLayers: [
      { name: 'Velvety Microfoam Crown', percentage: 33, description: 'Dense aromatic golden insulation', color: '#DFBB87' },
      { name: 'Silky Milk & Espresso Body', percentage: 34, description: 'Harmonious sweetness & balance', color: '#CC975E' },
      { name: 'Concentrated Espresso Base', percentage: 33, description: 'Rich dark chocolate foundation', color: '#250F0C' },
    ],
  },
];

// 5 Points along the temperature curve: (22C, 93.5C, 64C, 65C, 60C)
const CURVE_POINTS = [
  { x: 30, y: 110, temp: 22 },
  { x: 105, y: 22, temp: 93.5 },
  { x: 180, y: 62, temp: 64 },
  { x: 255, y: 60, temp: 65 },
  { x: 310, y: 68, temp: 60 },
];

export default function BrewLab() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Scroll Progress along the entire section to animate the central vertical spinal conduit
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 80%', 'end 90%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001,
  });

  const lineHeight = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="brew-lab"
      ref={containerRef}
      className="relative w-full bg-espresso text-milk-foam py-28 md:py-36 px-6 md:px-12 lg:px-20 border-t border-roasted-coffee/30 overflow-hidden"
    >
      {/* Smooth Living Ambient Background with Warm Glowing Radiance */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Shifting warm ambient light blobs */}
        <motion.div
          animate={{
            x: [0, 50, -40, 0],
            y: [0, -60, 40, 0],
            scale: [1, 1.15, 0.95, 1],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 -left-32 w-[650px] h-[650px] bg-roasted-coffee/25 blur-[180px] rounded-full"
        />
        <motion.div
          animate={{
            x: [0, -60, 40, 0],
            y: [0, 50, -50, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
          className="absolute top-2/3 -right-32 w-[600px] h-[600px] bg-golden-caramel/15 blur-[190px] rounded-full"
        />
        <motion.div
          animate={{
            y: [0, 40, -30, 0],
            opacity: [0.1, 0.18, 0.12, 0.1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-burnt-caramel/15 blur-[160px] rounded-full"
        />

        {/* Ambient Steam Micro-particles rising smoothly in the background */}
        <div className="absolute inset-0 opacity-40">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: '100%', opacity: 0 }}
              animate={{
                y: '-20%',
                opacity: [0, 0.6, 0.4, 0],
                x: [(i % 2 === 0 ? -1 : 1) * (i * 12), (i % 2 === 0 ? 1 : -1) * (i * 20)],
              }}
              transition={{
                duration: 14 + (i % 5) * 3,
                repeat: Infinity,
                delay: i * 1.5,
                ease: 'linear',
              }}
              style={{
                left: `${(i * 8.5) % 95}%`,
                width: `${4 + (i % 3) * 3}px`,
                height: `${4 + (i % 3) * 3}px`,
              }}
              className="absolute rounded-full bg-golden-caramel/40 blur-xs"
            />
          ))}
        </div>

        {/* Subtle radial vignette gradient to frame the center */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(37,15,12,0.85)_100%)]" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto">
        {/* Section Master Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-golden-caramel/35 bg-chocolate/50 px-4 py-1.5 text-xs font-mono tracking-[0.25em] text-golden-caramel backdrop-blur-md mb-4 shadow-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-pulse" />
            <span>VERTICAL ARTISANAL CHRONOLOGY</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl text-milk-foam font-normal tracking-tight"
          >
            The Vertical{' '}
            <span className="italic text-warm-crema font-light">Brewing Timeline.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-warm-crema/85 font-light text-base sm:text-lg leading-relaxed"
          >
            Scroll down through each progressive transformation. Watch the central golden conduit ignite each stage with authentic macro visuals, thermal dynamics, and anatomical matter stratification.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex justify-center items-center gap-2 text-golden-caramel/70 font-mono text-xs uppercase tracking-widest"
          >
            <span>Scroll to Explore</span>
            <ChevronDown className="h-4 w-4 animate-bounce text-golden-caramel" />
          </motion.div>
        </div>

        {/* The Vertical Interactive Storyline Container with Center Spinal Conduit */}
        <div className="relative">
          {/* Central Vertical Spinal Conduit Track (Desktop: Center; Mobile: Left side) */}
          <div className="absolute left-4 sm:left-6 lg:left-1/2 top-0 bottom-0 -translate-x-1/2 w-[2px] bg-roasted-coffee/40">
            {/* The Glowing Active Golden Liquid Conduit Line that fills on scroll */}
            <motion.div
              style={{ height: lineHeight }}
              className="w-full bg-gradient-to-b from-burnt-caramel via-golden-caramel to-milk-foam shadow-[0_0_15px_rgba(204,151,94,0.6)]"
            />
          </div>

          {/* 5 Chronological Stages mapped vertically */}
          <div className="flex flex-col gap-20 sm:gap-28 lg:gap-36">
            {VERTICAL_STAGES.map((stage, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full"
                >
                  {/* Glowing Spinal Node Marker in the Center */}
                  <div className="absolute left-6 lg:left-1/2 -translate-x-1/2 -top-5 sm:-top-6 z-30 flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className="relative flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-espresso border-2 border-golden-caramel text-golden-caramel shadow-[0_0_25px_rgba(204,151,94,0.4)]"
                    >
                      <span className="font-mono text-xs sm:text-sm font-bold tracking-tight">
                        {stage.stageNumber}
                      </span>
                      {/* Pulse Halo */}
                      <span className="absolute -inset-1 rounded-full border border-golden-caramel/50 animate-ping opacity-40 pointer-events-none" />
                    </motion.div>
                  </div>

                  {/* Unified Master Container: Text and Photographic Visual at the exact same level */}
                  <UnifiedStageCard stage={stage} isEven={isEven} />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Section Footer: Masterclass Quote & Completion Seal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-32 sm:mt-40 text-center max-w-2xl mx-auto rounded-3xl border border-golden-caramel/40 bg-gradient-to-b from-[#2D120D] to-espresso p-8 sm:p-12 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)] backdrop-blur-xl"
        >
          <div className="h-12 w-12 rounded-full border border-golden-caramel/50 flex items-center justify-center mx-auto mb-5 bg-chocolate/60 text-golden-caramel shadow-[0_0_20px_rgba(204,151,94,0.3)]">
            <CheckCircle2 className="h-6 w-6 text-golden-caramel" />
          </div>

          <span className="font-mono text-xs uppercase tracking-[0.25em] text-golden-caramel block mb-2">
            THE MASTERWORK COMPLETED • EQUILIBRIUM REACHED
          </span>

          <h3 className="font-serif text-3xl sm:text-4xl text-milk-foam font-normal mb-3">
            &ldquo;Crafted with Passion. Served with Perfection.&rdquo;
          </h3>

          <p className="text-warm-crema/80 font-light text-sm sm:text-base leading-relaxed">
            From micrometric particle calibration to the final velvety crema swirl, every CREMA vessel is a disciplined symphony of temperature, hydraulic pressure, and artisanal mastery.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// ----------------------------------------------------------------------
// SUB-COMPONENT: Unified Stage Card (Text, Telemetry & Photographic Visual at the SAME level)
// ----------------------------------------------------------------------
function UnifiedStageCard({ stage, isEven }: { stage: StageData; isEven: boolean }) {
  const currentPoint = CURVE_POINTS[stage.curveActiveIndex];

  return (
    <div className="relative rounded-3xl border border-golden-caramel/35 bg-gradient-to-b from-[#2e140f]/90 via-espresso/95 to-[#1f0b09]/95 p-6 sm:p-8 lg:p-10 backdrop-blur-2xl shadow-[0_25px_60px_-10px_rgba(0,0,0,0.85)] hover:border-golden-caramel/55 transition-all duration-500 overflow-hidden text-left">
      {/* Background ambient warm highlights */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-golden-caramel/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-roasted-coffee/20 blur-[100px] rounded-full pointer-events-none" />

      {/* Top Meta Bar: Stage, Thermal Zone, Calibration & Status Badge */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-roasted-coffee/60">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-golden-caramel">
            <span className="h-2 w-2 rounded-full bg-golden-caramel animate-ping" />
            STAGE {stage.stageNumber} • {stage.thermalZone}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
          <span className="text-warm-crema/85 bg-espresso/80 border border-roasted-coffee/80 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
            <Gauge className="h-3.5 w-3.5 text-golden-caramel" />
            <span>{stage.parameterValue}</span>
          </span>
          <span className="text-golden-caramel bg-chocolate/70 border border-golden-caramel/40 px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
            <CheckCircle2 className="h-3.5 w-3.5 text-golden-caramel" />
            <span>{stage.statusBadge}</span>
          </span>
        </div>
      </div>

      {/* 2-Column Grid: Writing and Image AT THE SAME LEVEL */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* TEXT & TELEMETRY COLUMN */}
        <div
          className={`flex flex-col justify-between ${
            isEven
              ? 'order-1 lg:order-1 lg:col-span-6'
              : 'order-1 lg:order-2 lg:col-span-6'
          }`}
        >
          {/* Header & Story Narrative */}
          <div>
            <span className="block font-mono text-xs uppercase tracking-[0.2em] text-warm-crema/75 mb-2">
              {stage.subtitle}
            </span>

            <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-milk-foam font-normal tracking-tight mb-4 leading-[1.1]">
              {stage.title}
            </h3>

            <p className="text-warm-crema/90 text-sm sm:text-base leading-relaxed font-light mb-6">
              {stage.description}
            </p>

            {/* Live 3-Metric Diagnostic Deck */}
            <div className="grid grid-cols-3 gap-3 p-3.5 mb-6 rounded-2xl border border-roasted-coffee/70 bg-espresso/70 backdrop-blur-md font-mono text-xs text-warm-crema shadow-inner">
              <div className="border-r border-roasted-coffee/60 pr-2">
                <span className="text-[9.5px] uppercase text-golden-caramel tracking-wider flex items-center gap-1 mb-0.5">
                  <Clock className="h-3 w-3" />
                  Duration
                </span>
                <span className="text-milk-foam font-semibold text-sm">{stage.duration}</span>
              </div>

              <div className="border-r border-roasted-coffee/60 pr-2">
                <span className="text-[9.5px] uppercase text-golden-caramel tracking-wider flex items-center gap-1 mb-0.5">
                  <Gauge className="h-3 w-3" />
                  Force
                </span>
                <span className="text-milk-foam font-semibold text-sm">{stage.pressure}</span>
              </div>

              <div>
                <span className="text-[9.5px] uppercase text-golden-caramel tracking-wider flex items-center gap-1 mb-0.5">
                  <Thermometer className="h-3 w-3" />
                  Thermal
                </span>
                <span className="text-milk-foam font-semibold text-sm">{stage.temperatureC}°C</span>
              </div>
            </div>
          </div>

          {/* Dynamic Thermal Curve & Anatomical Stratification */}
          <div className="space-y-4 pt-2">
            {/* Animated Temperature Curve Graph Widget */}
            <div className="rounded-2xl border border-roasted-coffee/70 bg-espresso/80 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5 font-mono text-xs text-golden-caramel uppercase tracking-wider">
                  <Thermometer className="h-3.5 w-3.5 text-golden-caramel" />
                  <span>Thermal Curve</span>
                </div>

                <div className="flex items-center gap-1.5 font-mono text-xs text-milk-foam bg-chocolate/80 border border-golden-caramel/40 px-2.5 py-0.5 rounded-full">
                  <Flame className="h-3 w-3 text-golden-caramel" />
                  <span className="font-bold">{stage.temperatureC}°C</span>
                  <span className="text-warm-crema/60 text-[10px]">({stage.temperatureF}°F)</span>
                </div>
              </div>

              {/* Dynamic Mini SVG Temperature Curve */}
              <div className="relative w-full h-20">
                <svg viewBox="0 0 340 130" fill="none" className="w-full h-full overflow-visible">
                  <defs>
                    <linearGradient id={`grad-${stage.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#662C18" />
                      <stop offset="35%" stopColor="#CC975E" />
                      <stop offset="70%" stopColor="#DFBB87" />
                      <stop offset="100%" stopColor="#B16E3B" />
                    </linearGradient>
                  </defs>

                  {/* Reference dashed lines */}
                  <line x1="15" y1="22" x2="325" y2="22" stroke="#491C12" strokeWidth="1" strokeDasharray="3 3" />
                  <text x="330" y="25" fill="#DFBB87" fontSize="7" fontFamily="monospace" opacity="0.6">95°C</text>

                  <line x1="15" y1="62" x2="325" y2="62" stroke="#491C12" strokeWidth="1" strokeDasharray="3 3" />
                  <text x="330" y="65" fill="#DFBB87" fontSize="7" fontFamily="monospace" opacity="0.6">65°C</text>

                  <line x1="15" y1="110" x2="325" y2="110" stroke="#491C12" strokeWidth="1" strokeDasharray="3 3" />
                  <text x="330" y="113" fill="#DFBB87" fontSize="7" fontFamily="monospace" opacity="0.6">20°C</text>

                  {/* Full Process Bezier Spline */}
                  <path
                    d="M 30 110 C 65 110, 80 22, 105 22 C 145 22, 160 62, 180 62 C 220 62, 235 60, 255 60 C 285 60, 295 68, 310 68"
                    stroke={`url(#grad-${stage.id})`}
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />

                  {/* Passive Points */}
                  {CURVE_POINTS.map((pt, pIdx) => (
                    <circle
                      key={pIdx}
                      cx={pt.x}
                      cy={pt.y}
                      r="3.5"
                      fill={pIdx <= stage.curveActiveIndex ? '#DFBB87' : '#491C12'}
                      stroke="#CC975E"
                      strokeWidth="1.2"
                    />
                  ))}

                  {/* Glowing Active Marker on the Curve */}
                  <g transform={`translate(${currentPoint.x}, ${currentPoint.y})`}>
                    <circle r="10" fill="#CC975E" fillOpacity="0.3" className="animate-ping" />
                    <circle r="5" fill="#EEDDB7" stroke="#250F0C" strokeWidth="2" />
                  </g>
                </svg>
              </div>
            </div>

            {/* Anatomical Stratification Layers Cutaway */}
            <div className="rounded-2xl border border-roasted-coffee/60 bg-espresso/80 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between mb-2.5 font-mono text-[11px] text-golden-caramel uppercase tracking-wider">
                <span className="flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5" />
                  <span>{stage.anatomyTitle}</span>
                </span>
                <span className="text-warm-crema/60">{stage.statusBadge}</span>
              </div>

              {/* Multi-Layer Stratum Bar */}
              <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-espresso border border-roasted-coffee/70 flex p-0.5 mb-2.5">
                {stage.anatomyLayers.map((layer) => (
                  <div
                    key={layer.name}
                    style={{
                      width: `${layer.percentage}%`,
                      backgroundColor: layer.color,
                    }}
                    className="h-full rounded-xs transition-all duration-500"
                    title={`${layer.name}: ${layer.percentage}%`}
                  />
                ))}
              </div>

              {/* Legend Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[10px] text-warm-crema/80">
                {stage.anatomyLayers.map((layer) => (
                  <div key={layer.name} className="flex flex-col border-l border-roasted-coffee/60 pl-2">
                    <span className="text-milk-foam font-semibold">
                      {layer.percentage}% • {layer.name}
                    </span>
                    <span className="text-warm-crema/55 text-[8.5px] truncate">{layer.description}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* PHOTOGRAPHIC MACRO VISUAL COLUMN (SAME LEVEL) */}
        <div
          data-protected-asset="true"
          className={`relative w-full min-h-[380px] sm:min-h-[460px] lg:min-h-full rounded-2xl overflow-hidden border border-golden-caramel/45 shadow-[0_20px_50px_rgba(0,0,0,0.85)] bg-espresso group select-none flex flex-col justify-end ${
            isEven
              ? 'order-2 lg:order-2 lg:col-span-6'
              : 'order-2 lg:order-1 lg:col-span-6'
          }`}
        >
          {/* Authentic High-Resolution Macro Photography */}
          <Image
            src={stage.image}
            alt={stage.title}
            fill
            draggable={false}
            sizes="(max-width: 1024px) 100vw, 50vw"
            style={{ objectPosition: stage.imagePosition || 'center center' }}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 pointer-events-none select-none"
          />

          {/* Vignette Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/25 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso/35 via-transparent to-espresso/35 pointer-events-none" />

          {/* Transparent Protective Shield */}
          <div aria-hidden="true" className="absolute inset-0 z-10 pointer-events-none select-none" />

          {/* Top Floating Badge */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2 rounded-full bg-espresso/90 border border-golden-caramel/40 px-3.5 py-1.5 font-mono text-xs text-golden-caramel backdrop-blur-md shadow-md">
            <span className="h-2 w-2 rounded-full bg-golden-caramel animate-ping" />
            <span>Stage {stage.stageNumber} Macro Visual</span>
          </div>

          {/* Top Right Calibration Pill */}
          <div className="absolute top-4 right-4 z-20 hidden sm:flex items-center gap-1.5 rounded-full bg-espresso/90 border border-roasted-coffee/80 px-3 py-1 font-mono text-xs text-warm-crema backdrop-blur-md">
            <Gauge className="h-3.5 w-3.5 text-golden-caramel" />
            <span>{stage.parameterValue}</span>
          </div>

          {/* Bottom Integrated Plate Legend */}
          <div className="relative z-20 m-4 p-3.5 rounded-xl bg-espresso/90 border border-golden-caramel/35 backdrop-blur-md flex items-center justify-between text-xs font-mono">
            <span className="text-milk-foam font-serif italic text-base tracking-wide">{stage.title}</span>
            <span className="text-golden-caramel text-[11px] uppercase tracking-wider">{stage.duration} • {stage.pressure}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
