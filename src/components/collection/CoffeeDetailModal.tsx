'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { CoffeeItem } from '@/types/coffee';
import { X, Clock, Zap, Thermometer, Layers, Compass, Sparkles } from 'lucide-react';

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
            className="absolute inset-0 bg-[#0E0403]/90 backdrop-blur-2xl"
            aria-hidden="true"
          />

          {/* Ambient Warm Golden Glow */}
          <div className="absolute w-[600px] h-[600px] bg-golden-caramel/10 blur-[160px] rounded-full pointer-events-none" />

          {/* Modal Container: Balanced Two-Sided Luxury Layout, Zero Internal Scroll */}
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="coffee-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-5xl max-h-[96vh] overflow-hidden rounded-3xl border border-golden-caramel/40 bg-gradient-to-br from-[#2E120D]/98 via-espresso/95 to-[#150705]/98 text-milk-foam shadow-[0_25px_80px_rgba(0,0,0,0.85)] p-5 sm:p-7 md:p-8 backdrop-blur-xl"
          >
            {/* Top Right Floating Close Button */}
            <button
              onClick={onClose}
              data-magnetic="true"
              aria-label="Close details"
              className="absolute right-4 sm:right-6 top-4 sm:top-6 z-30 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-golden-caramel/40 bg-chocolate/80 text-warm-crema transition-all hover:border-golden-caramel hover:bg-golden-caramel hover:text-espresso hover:rotate-90 hover:scale-105 active:scale-95 shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-caramel"
            >
              <X className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            {/* Two-Sided Balanced Grid (Left Part & Right Part) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-7 md:gap-8 items-stretch">
              {/* ========================================================= */}
              {/* PARTIE GAUCHE (LEFT SIDE): Visual, Name, Narrative & Price */}
              {/* ========================================================= */}
              <div className="md:col-span-6 flex flex-col justify-between gap-4 border-b md:border-b-0 md:border-r border-roasted-coffee/40 pb-5 md:pb-0 md:pr-8">
                {/* Visual Porcelain Showcase with Cinematic Ratio */}
                <div
                  data-protected-asset="true"
                  className="relative aspect-[16/10] sm:aspect-[16/9] md:aspect-[16/10] w-full rounded-2xl overflow-hidden border border-golden-caramel/30 bg-espresso/80 shadow-xl select-none"
                >
                  <Image
                    src={coffee.image}
                    alt={coffee.name}
                    fill
                    priority
                    draggable={false}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover pointer-events-none select-none transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-transparent pointer-events-none" />

                  {/* Overlaid Category Badge */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-full bg-espresso/85 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-golden-caramel border border-golden-caramel/40 backdrop-blur-md shadow-md">
                      {coffee.category}
                    </span>
                  </div>

                  {/* Extraction Ratio Pill */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[11px] text-warm-crema/90">
                    <span className="bg-espresso/85 px-2.5 py-1 rounded-full border border-roasted-coffee/80 backdrop-blur-sm">
                      {coffee.ratio}
                    </span>
                    <span className="text-[10px] text-golden-caramel/90 tracking-wider uppercase">
                      CREMA ATELIER
                    </span>
                  </div>
                </div>

                {/* Identity, Title & Narrative Description */}
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-golden-caramel block mb-1">
                    {coffee.subtitle}
                  </span>
                  <h3
                    id="coffee-modal-title"
                    className="font-serif text-2xl sm:text-3xl lg:text-4xl text-milk-foam font-normal tracking-tight leading-[1.1]"
                  >
                    {coffee.name}
                  </h3>
                  <p className="mt-2 text-warm-crema/90 text-xs sm:text-sm leading-relaxed font-light">
                    {coffee.description}
                  </p>
                </div>

                {/* Artisanal Atelier Price Tag */}
                <div className="flex items-center justify-between p-3 rounded-2xl border border-golden-caramel/30 bg-chocolate/30">
                  <div>
                    <span className="block font-mono text-[9px] uppercase tracking-widest text-golden-caramel">
                      Artisanal Atelier Curation
                    </span>
                    <span className="font-serif text-2xl sm:text-3xl font-semibold text-milk-foam">
                      {coffee.priceTND.toFixed(1)} <span className="text-xs sm:text-sm font-normal text-warm-crema">TND</span>
                    </span>
                  </div>
                  <span className="rounded-full bg-espresso/80 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-golden-caramel border border-roasted-coffee">
                    Single-Estate
                  </span>
                </div>
              </div>

              {/* ========================================================= */}
              {/* PARTIE DROITE (RIGHT SIDE): Sensory, Architecture & Specs */}
              {/* ========================================================= */}
              <div className="md:col-span-6 flex flex-col justify-between gap-4">
                {/* 1. Sensory Aromatic Notes & Terroir */}
                <div>
                  <div className="flex items-center gap-2 mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-golden-caramel">
                    <Sparkles className="h-3 w-3" />
                    <span>Sensory Palette &amp; Terroir</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {coffee.flavorNotes.map((note) => (
                      <span
                        key={note}
                        className="rounded-full border border-golden-caramel/30 bg-chocolate/50 px-3 py-1 font-mono text-[10px] sm:text-[11px] text-milk-foam backdrop-blur-sm"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                  <p className="mt-2 font-mono text-[10px] sm:text-[11px] text-warm-crema/75 italic">
                    Origin Micro-Lot: {coffee.originRecommendation}
                  </p>
                </div>

                {/* 2. Cup Composition Architecture Bar */}
                <div className="rounded-2xl border border-roasted-coffee/60 bg-chocolate/30 p-3">
                  <div className="flex items-center justify-between mb-2 font-mono text-[10px] text-golden-caramel uppercase tracking-widest">
                    <span className="flex items-center gap-1.5">
                      <Layers className="h-3 w-3" />
                      <span>Composition Architecture</span>
                    </span>
                    <span className="text-warm-crema/70">{coffee.ratio.split('(')[0]}</span>
                  </div>

                  {/* Multi-segment Colored Liquid Bar */}
                  <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-espresso border border-roasted-coffee/60 mb-2">
                    {coffee.composition.espresso > 0 && (
                      <div
                        style={{ width: `${coffee.composition.espresso}%` }}
                        className="bg-[#662C18]"
                        title={`Espresso: ${coffee.composition.espresso}%`}
                      />
                    )}
                    {coffee.composition.steamedMilk && (
                      <div
                        style={{ width: `${coffee.composition.steamedMilk}%` }}
                        className="bg-[#DFBB87]"
                        title={`Steamed Milk: ${coffee.composition.steamedMilk}%`}
                      />
                    )}
                    {coffee.composition.milkFoam && (
                      <div
                        style={{ width: `${coffee.composition.milkFoam}%` }}
                        className="bg-[#EEDDB7]"
                        title={`Microfoam: ${coffee.composition.milkFoam}%`}
                      />
                    )}
                    {coffee.composition.hotWater && (
                      <div
                        style={{ width: `${coffee.composition.hotWater}%` }}
                        className="bg-[#914B25]"
                        title={`Spring Water: ${coffee.composition.hotWater}%`}
                      />
                    )}
                    {coffee.composition.chocolate && (
                      <div
                        style={{ width: `${coffee.composition.chocolate}%` }}
                        className="bg-[#491C12]"
                        title={`Dark Chocolate: ${coffee.composition.chocolate}%`}
                      />
                    )}
                    {coffee.composition.iceCream && (
                      <div
                        style={{ width: `${coffee.composition.iceCream}%` }}
                        className="bg-[#EEDDB7]"
                        title={`Gelato: ${coffee.composition.iceCream}%`}
                      />
                    )}
                    {coffee.composition.coldMilk && (
                      <div
                        style={{ width: `${coffee.composition.coldMilk}%` }}
                        className="bg-[#EEDDB7]"
                        title={`Cold Milk: ${coffee.composition.coldMilk}%`}
                      />
                    )}
                  </div>

                  {/* Composition Percentages Pill List */}
                  <div className="flex flex-wrap gap-2 font-mono text-[10px] text-warm-crema/80">
                    {coffee.composition.espresso > 0 && (
                      <span className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#662C18]" />
                        Espresso ({coffee.composition.espresso}%)
                      </span>
                    )}
                    {coffee.composition.steamedMilk && (
                      <span className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#DFBB87]" />
                        Steamed Milk ({coffee.composition.steamedMilk}%)
                      </span>
                    )}
                    {coffee.composition.milkFoam && (
                      <span className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#EEDDB7]" />
                        Microfoam ({coffee.composition.milkFoam}%)
                      </span>
                    )}
                    {coffee.composition.hotWater && (
                      <span className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#914B25]" />
                        Water ({coffee.composition.hotWater}%)
                      </span>
                    )}
                  </div>
                </div>

                {/* 3. Key Technical Precision Metrics (2x2 Grid) */}
                <div className="grid grid-cols-2 gap-2 sm:gap-2.5 font-mono text-xs">
                  <div className="flex items-center gap-2.5 p-2.5 rounded-xl border border-roasted-coffee/60 bg-chocolate/25">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-espresso border border-golden-caramel/30 text-golden-caramel flex-shrink-0">
                      <Clock className="h-3.5 w-3.5" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="block text-[8px] uppercase text-warm-crema/60 truncate">Brew Time</span>
                      <span className="text-milk-foam font-medium text-xs truncate block">{coffee.prepTime}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 p-2.5 rounded-xl border border-roasted-coffee/60 bg-chocolate/25">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-espresso border border-golden-caramel/30 text-golden-caramel flex-shrink-0">
                      <Zap className="h-3.5 w-3.5" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="block text-[8px] uppercase text-warm-crema/60 truncate">Caffeine</span>
                      <span className="text-milk-foam font-medium text-xs truncate block">~{coffee.caffeineMg} mg</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 p-2.5 rounded-xl border border-roasted-coffee/60 bg-chocolate/25">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-espresso border border-golden-caramel/30 text-golden-caramel flex-shrink-0">
                      <Thermometer className="h-3.5 w-3.5" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="block text-[8px] uppercase text-warm-crema/60 truncate">Extraction Temp</span>
                      <span className="text-milk-foam font-medium text-xs truncate block">{coffee.temperature.split(' ')[0]}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 p-2.5 rounded-xl border border-roasted-coffee/60 bg-chocolate/25">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-espresso border border-golden-caramel/30 text-golden-caramel flex-shrink-0">
                      <Compass className="h-3.5 w-3.5" />
                    </div>
                    <div className="overflow-hidden">
                      <span className="block text-[8px] uppercase text-warm-crema/60 truncate">Brew Ratio</span>
                      <span className="text-milk-foam font-medium text-xs truncate block">{coffee.ratio.split(' ')[0]}</span>
                    </div>
                  </div>
                </div>

                {/* 4. Action Button */}
                <button
                  onClick={onClose}
                  data-magnetic="true"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-burnt-caramel via-golden-caramel to-warm-crema py-3 px-6 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-espresso transition-all duration-300 hover:shadow-[0_0_25px_rgba(204,151,94,0.4)] hover:scale-[1.01] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-caramel"
                >
                  <span>Close Details</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
