'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowDownRight, Compass } from 'lucide-react';
import SteamParticlesCanvas from './SteamParticlesCanvas';
import FloatingBeans3D from './FloatingBeans3D';
import PressureGauge from './PressureGauge';

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-espresso text-milk-foam flex flex-col justify-between pt-28 pb-12 px-6 md:px-12 lg:px-20">
      {/* Background Lighting & Crema Texture */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Soft radial warm light */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-golden-caramel/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-10 right-10 w-[450px] h-[350px] bg-roasted-coffee/20 blur-[100px] rounded-full" />

        {/* Hero Macro Imagery Composition: full-bleed with seamless alpha mask */}
        <div
          data-protected-asset="true"
          className="absolute inset-0 w-full h-full opacity-45 lg:opacity-65 mix-blend-lighten pointer-events-none overflow-hidden select-none"
          style={{
            maskImage: 'linear-gradient(to right, transparent 0%, transparent 20%, rgba(0,0,0,0.4) 45%, rgba(0,0,0,1) 75%)',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, transparent 20%, rgba(0,0,0,0.4) 45%, rgba(0,0,0,1) 75%)',
          }}
        >
          <Image
            src="/images/scenes/hero-crema.jpg"
            alt="Macro texture of velvety golden espresso crema"
            fill
            priority
            draggable={false}
            sizes="100vw"
            className="object-cover object-right pointer-events-none select-none"
          />
          {/* Subtle ambient gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-espresso via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-espresso/50" />
        </div>
      </div>

      {/* Atmospheric Steam and Amber Particles Canvas */}
      <SteamParticlesCanvas />

      {/* Interactive 3D Floating Coffee Beans with Depth Parallax */}
      <FloatingBeans3D />

      {/* Header Eyebrow & Badges */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-b border-roasted-coffee/40 pb-6"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-2 w-2 rounded-full bg-golden-caramel animate-pulse" />
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-warm-crema/90">
            HAUTE ROASTERY &amp; SENSORY ATELIER
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-6 font-mono text-[11px] tracking-[0.2em] text-warm-crema/70 uppercase">
          <span>Est. 2026</span>
          <span className="h-3 w-px bg-roasted-coffee" />
          <span>Single-Origin Focus</span>
          <span className="h-3 w-px bg-roasted-coffee" />
          <span>9.2-Bar Precision</span>
        </div>
      </motion.div>

      {/* Main Editorial Hero Content */}
      <div className="relative z-20 max-w-4xl my-auto py-12 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-2 rounded-full border border-golden-caramel/30 bg-chocolate/40 px-3.5 py-1 text-xs font-mono tracking-widest text-golden-caramel backdrop-blur-md mb-8"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-pulse" />
          <span>EVERY DROP TELLS A STORY</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-milk-foam leading-[1.05] mb-8"
        >
          Where Heat Meets Hydrostatic Precision.{' '}
          <span className="italic text-warm-crema block mt-2 font-light">
            The Architecture of Pure Crema.
          </span>
        </motion.h1>

        {/* Supporting Narrative */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg md:text-xl text-warm-crema/90 font-light leading-relaxed max-w-2xl mb-12"
        >
          An uncompromising exploration of high-altitude volcanic terroirs, optical roasting curves, and stabilized 9.2-bar emulsion physics. Welcome to coffee elevated to liquid fine art.
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6"
        >
          <a
            href="#storytelling"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('storytelling');
            }}
            data-magnetic="true"
            className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-burnt-caramel via-golden-caramel to-warm-crema px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-espresso transition-all duration-300 hover:shadow-[0_0_30px_rgba(204,151,94,0.4)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-caramel"
          >
            <span className="relative z-10 font-bold">Enter The Journey</span>
            <ArrowDownRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <a
            href="#collection"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('collection');
            }}
            data-magnetic="true"
            className="group inline-flex items-center justify-center gap-3 rounded-full border border-golden-caramel/40 bg-chocolate/50 px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-warm-crema backdrop-blur-md transition-all duration-300 hover:border-golden-caramel hover:bg-roasted-coffee/60 hover:text-milk-foam focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-caramel"
          >
            <span>Inspect The Archive</span>
            <Compass className="h-4 w-4 text-golden-caramel transition-transform duration-300 group-hover:rotate-45" />
          </a>
        </motion.div>
      </div>

      {/* Hero Footnote / Sensory Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.7 }}
        className="relative z-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-6 border-t border-roasted-coffee/30 font-mono text-xs text-warm-crema/80"
      >
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-5 sm:gap-8">
          {/* Active 9.2 Bar Horology Pressure Gauge */}
          <PressureGauge size={54} targetBar={9.2} />

          <div className="h-8 w-px bg-roasted-coffee/60 hidden sm:block" />

          <div>
            <span className="block text-[10px] text-golden-caramel tracking-widest uppercase">Extraction Ratio</span>
            <span className="text-milk-foam font-sans text-sm font-medium">1:2 Standard Double</span>
          </div>

          <div className="h-8 w-px bg-roasted-coffee/60 hidden sm:block" />

          <div>
            <span className="block text-[10px] text-golden-caramel tracking-widest uppercase">Target Temperature</span>
            <span className="text-milk-foam font-sans text-sm font-medium">93.5°C Stabilized</span>
          </div>
        </div>

        <a
          href="#storytelling"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('storytelling');
          }}
          className="group flex items-center gap-2 text-warm-crema/80 hover:text-golden-caramel transition-colors"
        >
          <span className="text-[11px] tracking-[0.2em] uppercase">Begin The Journey</span>
          <span className="inline-block animate-bounce text-golden-caramel text-base">↓</span>
        </a>
      </motion.div>
    </section>
  );
}
