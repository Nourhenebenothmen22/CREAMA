'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { CoffeeItem } from '@/types/coffee';
import { X, Clock, Zap, Thermometer, Layers, Compass, Sparkles, ShieldCheck } from 'lucide-react';

interface CoffeeDetailModalProps {
  coffee: CoffeeItem | null;
  onClose: () => void;
}

export default function CoffeeDetailModal({ coffee, onClose }: CoffeeDetailModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const previouslyFocusedElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      // Accessible Modal Focus Trap (WCAG 2.4.3)
      if (e.key === 'Tab' && modalRef.current) {
        const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    if (coffee) {
      previouslyFocusedElementRef.current = document.activeElement as HTMLElement | null;
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);

      // Focus first actionable element inside modal
      requestAnimationFrame(() => {
        if (modalRef.current) {
          const firstFocusable = modalRef.current.querySelector<HTMLElement>(
            'button, [href], [tabindex]:not([tabindex="-1"])'
          );
          firstFocusable?.focus();
        }
      });
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocusedElementRef.current) {
        previouslyFocusedElementRef.current.focus();
      }
    };
  }, [coffee, onClose]);

  return (
    <AnimatePresence>
      {coffee && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8 lg:p-12 overflow-hidden">
          {/* Backdrop with ultra-deep luxury blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#080201]/94 backdrop-blur-2xl"
            aria-hidden="true"
          />

          {/* Ambient Warm Golden Aura */}
          <div className="absolute w-[700px] h-[700px] bg-[#CC975E]/15 blur-[180px] rounded-full pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#662C18]/25 blur-[150px] rounded-full pointer-events-none" />

          {/* Modal Container: High Contrast, Crisp Typography, Zero Inner Scroll */}
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="coffee-modal-title"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-5xl max-h-[94vh] overflow-y-auto sm:overflow-hidden rounded-3xl border-2 border-golden-caramel/50 bg-gradient-to-br from-[#2A0E08]/98 via-espresso/98 to-[#120402]/98 text-milk-foam shadow-[0_30px_90px_rgba(0,0,0,0.9),0_0_50px_rgba(204,151,94,0.15)] p-5 sm:p-7 md:p-8 backdrop-blur-2xl flex flex-col justify-between gap-5 sm:gap-6"
          >
            {/* ================================================================= */}
            {/* 1. TOP HEADER: High-Contrast Universal Horizontal Anchor          */}
            {/* ================================================================= */}
            <div className="flex items-start sm:items-center justify-between gap-4 border-b border-golden-caramel/30 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-espresso border border-golden-caramel/50 text-golden-caramel shadow-md">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#E5AA70] font-semibold">
                      CREMA SENSORY ARCHIVE
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel" />
                    <span className="font-mono text-xs uppercase tracking-wider text-[#DFBB87] font-medium">
                      {coffee.subtitle}
                    </span>
                  </div>
                  <h3
                    id="coffee-modal-title"
                    className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#FFFDF7] font-medium tracking-tight leading-none mt-1 drop-shadow-sm"
                  >
                    {coffee.name}
                  </h3>
                </div>
              </div>

              {/* Price & Floating Close Button */}
              <div className="flex items-center gap-3 sm:gap-5 flex-shrink-0">
                <div className="hidden sm:flex flex-col items-end text-right font-mono pr-2">
                  <span className="text-[11px] uppercase tracking-wider text-[#E5AA70] font-semibold">
                    Atelier Curation
                  </span>
                  <span className="font-serif text-3xl font-bold text-[#FFFDF7] leading-none mt-1">
                    {coffee.priceTND.toFixed(1)} <span className="text-sm font-semibold text-[#DFBB87]">TND</span>
                  </span>
                </div>

                <button
                  onClick={onClose}
                  data-magnetic="true"
                  aria-label="Close details"
                  className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border-2 border-golden-caramel/60 bg-chocolate/90 text-[#FFFDF7] transition-all hover:border-golden-caramel hover:bg-golden-caramel hover:text-espresso hover:rotate-90 hover:scale-105 active:scale-95 shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-caramel"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* ================================================================= */}
            {/* 2. MIDDLE CONTENT GRID: 2 Balanced, High-Legibility Columns       */}
            {/* ================================================================= */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 md:gap-8 items-stretch">
              {/* --------------------------------------------------------------- */}
              {/* LEFT COLUMN: Visual Showcase, Narrative & Terroir               */}
              {/* --------------------------------------------------------------- */}
              <div className="md:col-span-6 flex flex-col justify-between gap-4 border-b md:border-b-0 md:border-r border-golden-caramel/25 pb-5 md:pb-0 md:pr-8">
                {/* Visual Porcelain Showcase with Cinematic Ratio */}
                <div
                  data-protected-asset="true"
                  className="relative aspect-[16/10] sm:aspect-[16/9] md:aspect-[16/10] w-full rounded-2xl overflow-hidden border-2 border-golden-caramel/40 bg-espresso/90 shadow-2xl select-none group"
                >
                  <Image
                    src={coffee.image}
                    alt={coffee.name}
                    fill
                    priority
                    draggable={false}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover pointer-events-none select-none transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A0A08]/95 via-transparent to-transparent pointer-events-none" />

                  {/* Overlaid Category Pill */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-full bg-espresso/95 px-3.5 py-1 font-mono text-xs uppercase tracking-wider text-[#FFFDF7] font-semibold border border-golden-caramel/60 backdrop-blur-md shadow-lg">
                      {coffee.category}
                    </span>
                  </div>

                  {/* Ratio Pill */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-xs text-[#FFFDF7] font-medium">
                    <span className="bg-espresso/95 px-3 py-1 rounded-full border border-golden-caramel/40 backdrop-blur-md shadow-md">
                      {coffee.ratio}
                    </span>
                    <span className="text-xs text-[#E5AA70] tracking-wider uppercase font-semibold">
                      9.2-BAR EMULSION
                    </span>
                  </div>
                </div>

                {/* Poetic & Sensory Narrative (High Contrast, Readable Size) */}
                <div className="rounded-2xl border border-golden-caramel/30 bg-[#1A0A08]/90 p-4 shadow-sm">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5AA70] font-semibold block mb-1.5">
                    Sensory Essence
                  </span>
                  <p className="text-[#F4E3C7] text-sm sm:text-base font-normal leading-relaxed">
                    {coffee.description}
                  </p>
                </div>

                {/* Terroir & Origin Micro-Lot */}
                <div className="flex items-center justify-between p-3.5 rounded-2xl border border-golden-caramel/35 bg-[#1A0A08]/90 font-mono">
                  <div className="flex items-center gap-3">
                    <Compass className="h-5 w-5 text-golden-caramel flex-shrink-0" />
                    <div>
                      <span className="block text-[11px] uppercase tracking-wider text-[#E5AA70] font-semibold">
                        Origin Micro-Lot
                      </span>
                      <span className="text-[#FFFDF7] text-xs sm:text-sm font-semibold block truncate max-w-[210px] sm:max-w-[280px]">
                        {coffee.originRecommendation}
                      </span>
                    </div>
                  </div>
                  <span className="rounded-full bg-espresso px-3 py-1 text-xs uppercase tracking-wider text-[#DFBB87] font-semibold border border-golden-caramel/40 flex-shrink-0">
                    High-Altitude
                  </span>
                </div>
              </div>

              {/* --------------------------------------------------------------- */}
              {/* RIGHT COLUMN: Flavor Profile, Architecture & Metrics            */}
              {/* --------------------------------------------------------------- */}
              <div className="md:col-span-6 flex flex-col justify-between gap-4">
                {/* 1. Sensory Aromatic Notes */}
                <div>
                  <div className="flex items-center justify-between mb-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#E5AA70] font-semibold">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-golden-caramel" />
                      <span>Aromatic Flavor Profile</span>
                    </span>
                    <span className="text-[#DFBB87] text-[11px] font-medium">Cupping Notes</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {coffee.flavorNotes.map((note) => (
                      <span
                        key={note}
                        className="rounded-full border border-golden-caramel/50 bg-[#280F0A] px-3.5 py-1.5 font-mono text-xs sm:text-sm font-medium text-[#FFFDF7] shadow-sm backdrop-blur-sm transition-colors hover:border-golden-caramel hover:bg-chocolate"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 2. Cup Composition Architecture Bar */}
                <div className="rounded-2xl border border-golden-caramel/30 bg-[#1A0A08]/90 p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-2.5 font-mono text-xs text-[#E5AA70] font-semibold uppercase tracking-widest">
                    <span className="flex items-center gap-1.5">
                      <Layers className="h-4 w-4 text-golden-caramel" />
                      <span>Liquid Composition</span>
                    </span>
                    <span className="text-[#DFBB87] text-xs font-medium">{coffee.ratio.split('(')[0]}</span>
                  </div>

                  {/* Multi-segment Colored Liquid Bar */}
                  <div className="flex h-3 w-full overflow-hidden rounded-full bg-espresso border border-roasted-coffee/80 mb-3 shadow-inner">
                    {coffee.composition.espresso > 0 && (
                      <div
                        style={{ width: `${coffee.composition.espresso}%` }}
                        className="bg-[#662C18] transition-all duration-500"
                        title={`Espresso: ${coffee.composition.espresso}%`}
                      />
                    )}
                    {coffee.composition.steamedMilk && (
                      <div
                        style={{ width: `${coffee.composition.steamedMilk}%` }}
                        className="bg-[#DFBB87] transition-all duration-500"
                        title={`Steamed Milk: ${coffee.composition.steamedMilk}%`}
                      />
                    )}
                    {coffee.composition.milkFoam && (
                      <div
                        style={{ width: `${coffee.composition.milkFoam}%` }}
                        className="bg-[#EEDDB7] transition-all duration-500"
                        title={`Microfoam: ${coffee.composition.milkFoam}%`}
                      />
                    )}
                    {coffee.composition.hotWater && (
                      <div
                        style={{ width: `${coffee.composition.hotWater}%` }}
                        className="bg-[#914B25] transition-all duration-500"
                        title={`Spring Water: ${coffee.composition.hotWater}%`}
                      />
                    )}
                    {coffee.composition.chocolate && (
                      <div
                        style={{ width: `${coffee.composition.chocolate}%` }}
                        className="bg-[#491C12] transition-all duration-500"
                        title={`Dark Chocolate: ${coffee.composition.chocolate}%`}
                      />
                    )}
                    {coffee.composition.iceCream && (
                      <div
                        style={{ width: `${coffee.composition.iceCream}%` }}
                        className="bg-[#EEDDB7] transition-all duration-500"
                        title={`Gelato: ${coffee.composition.iceCream}%`}
                      />
                    )}
                    {coffee.composition.coldMilk && (
                      <div
                        style={{ width: `${coffee.composition.coldMilk}%` }}
                        className="bg-[#EEDDB7] transition-all duration-500"
                        title={`Cold Milk: ${coffee.composition.coldMilk}%`}
                      />
                    )}
                  </div>

                  {/* Composition Percentages Pill List */}
                  <div className="flex flex-wrap gap-2.5 font-mono text-xs text-[#FFFDF7] font-medium">
                    {coffee.composition.espresso > 0 && (
                      <span className="flex items-center gap-1.5 bg-espresso/80 px-2.5 py-0.5 rounded border border-roasted-coffee/60">
                        <span className="h-2 w-2 rounded-full bg-[#662C18]" />
                        Espresso ({coffee.composition.espresso}%)
                      </span>
                    )}
                    {coffee.composition.steamedMilk && (
                      <span className="flex items-center gap-1.5 bg-espresso/80 px-2.5 py-0.5 rounded border border-roasted-coffee/60">
                        <span className="h-2 w-2 rounded-full bg-[#DFBB87]" />
                        Steamed Milk ({coffee.composition.steamedMilk}%)
                      </span>
                    )}
                    {coffee.composition.milkFoam && (
                      <span className="flex items-center gap-1.5 bg-espresso/80 px-2.5 py-0.5 rounded border border-roasted-coffee/60">
                        <span className="h-2 w-2 rounded-full bg-[#EEDDB7]" />
                        Microfoam ({coffee.composition.milkFoam}%)
                      </span>
                    )}
                    {coffee.composition.hotWater && (
                      <span className="flex items-center gap-1.5 bg-espresso/80 px-2.5 py-0.5 rounded border border-roasted-coffee/60">
                        <span className="h-2 w-2 rounded-full bg-[#914B25]" />
                        Spring Water ({coffee.composition.hotWater}%)
                      </span>
                    )}
                  </div>
                </div>

                {/* 3. Extraction Precision Metrics (2x2 Grid) */}
                <div className="grid grid-cols-2 gap-2.5 font-mono">
                  <div className="flex items-center gap-3 p-3 rounded-xl border border-golden-caramel/30 bg-[#1A0A08]/90 shadow-sm">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-espresso border border-golden-caramel/50 text-golden-caramel flex-shrink-0">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="block text-[11px] uppercase tracking-wider text-[#E5AA70] font-semibold truncate">
                        Brew Time
                      </span>
                      <span className="text-[#FFFDF7] font-bold text-sm sm:text-base truncate block">
                        {coffee.prepTime}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl border border-golden-caramel/30 bg-[#1A0A08]/90 shadow-sm">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-espresso border border-golden-caramel/50 text-golden-caramel flex-shrink-0">
                      <Zap className="h-4 w-4" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="block text-[11px] uppercase tracking-wider text-[#E5AA70] font-semibold truncate">
                        Caffeine
                      </span>
                      <span className="text-[#FFFDF7] font-bold text-sm sm:text-base truncate block">
                        ~{coffee.caffeineMg} mg
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl border border-golden-caramel/30 bg-[#1A0A08]/90 shadow-sm">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-espresso border border-golden-caramel/50 text-golden-caramel flex-shrink-0">
                      <Thermometer className="h-4 w-4" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="block text-[11px] uppercase tracking-wider text-[#E5AA70] font-semibold truncate">
                        Temperature
                      </span>
                      <span className="text-[#FFFDF7] font-bold text-sm sm:text-base truncate block">
                        {coffee.temperature.split(' ')[0]}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-xl border border-golden-caramel/30 bg-[#1A0A08]/90 shadow-sm">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-espresso border border-golden-caramel/50 text-golden-caramel flex-shrink-0">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="block text-[11px] uppercase tracking-wider text-[#E5AA70] font-semibold truncate">
                        Standard
                      </span>
                      <span className="text-[#FFFDF7] font-bold text-sm sm:text-base truncate block">
                        SCA Calibrated
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ================================================================= */}
            {/* 3. BOTTOM FOOTER: High-Contrast Attribution & Return Button       */}
            {/* ================================================================= */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-golden-caramel/30 font-mono text-xs">
              <div className="flex items-center gap-3">
                <span className="text-xs sm:text-sm text-[#F4E3C7] font-medium">
                  Single-Estate Arabica • Extracted at 9.2 Bar
                </span>
                <span className="hidden sm:inline text-golden-caramel/60">•</span>
                <span className="hidden sm:inline text-xs sm:text-sm text-[#E5AA70] font-bold">
                  {coffee.priceTND.toFixed(1)} TND
                </span>
              </div>

              <button
                onClick={onClose}
                data-magnetic="true"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-burnt-caramel via-golden-caramel to-warm-crema py-3 px-8 font-sans text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#1A0A08] transition-all duration-300 hover:shadow-[0_0_30px_rgba(204,151,94,0.55)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-caramel shadow-lg"
              >
                <span>Return to Archive</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
