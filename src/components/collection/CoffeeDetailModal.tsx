'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { CoffeeItem } from '@/types/coffee';
import { X, Clock, Zap, Thermometer, Layers } from 'lucide-react';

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

          {/* Ambient Warm Glow */}
          <div className="absolute w-[550px] h-[550px] bg-golden-caramel/10 blur-[150px] rounded-full pointer-events-none" />

          {/* Modal Container: Full viewport fitted, zero scroll, maximum luxury */}
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="coffee-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[96vh] overflow-hidden rounded-3xl border border-golden-caramel/40 bg-gradient-to-br from-[#2E120D]/95 via-espresso/95 to-[#150705]/98 text-milk-foam shadow-[0_25px_80px_rgba(0,0,0,0.85)] p-5 sm:p-7 md:p-8 backdrop-blur-xl"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              data-magnetic="true"
              aria-label="Close details"
              className="absolute right-4 sm:right-6 top-4 sm:top-6 z-30 flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-golden-caramel/40 bg-chocolate/80 text-warm-crema transition-all hover:border-golden-caramel hover:bg-golden-caramel hover:text-espresso hover:rotate-90 hover:scale-105 active:scale-95 shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-caramel"
            >
              <X className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            {/* Content Grid - 12 Columns */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-center">
              {/* Left Column: Macro Porcelain Cup Image & Ratio Bar */}
              <div className="md:col-span-5 flex flex-col gap-3">
                <div
                  data-protected-asset="true"
                  className="relative aspect-[4/3] md:aspect-square w-full rounded-2xl overflow-hidden border border-golden-caramel/30 bg-espresso/80 shadow-2xl select-none"
                >
                  <Image
                    src={coffee.image}
                    alt={coffee.name}
                    fill
                    priority
                    draggable={false}
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover pointer-events-none select-none transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-transparent pointer-events-none" />

                  {/* Badges on Image */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-full bg-espresso/85 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-golden-caramel border border-golden-caramel/40 backdrop-blur-md shadow-md">
                      {coffee.category}
                    </span>
                  </div>

                  {/* Origin & Ratio on Image Bottom */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[11px] text-warm-crema/90">
                    <span className="bg-espresso/85 px-2.5 py-1 rounded-full border border-roasted-coffee/80 backdrop-blur-sm">
                      {coffee.ratio}
                    </span>
                  </div>
                </div>

                {/* Sleek Minimalist Composition Bar */}
                <div className="rounded-xl border border-roasted-coffee/60 bg-chocolate/30 p-2.5 sm:p-3">
                  <div className="flex items-center justify-between mb-1.5 font-mono text-[10px] text-golden-caramel uppercase tracking-widest">
                    <span className="flex items-center gap-1.5">
                      <Layers className="h-3 w-3" />
                      <span>Architecture</span>
                    </span>
                    <span className="text-warm-crema/70">{coffee.ratio.split('(')[0]}</span>
                  </div>
                  {/* Multi-segment bar */}
                  <div className="flex h-2 w-full overflow-hidden rounded-full bg-espresso border border-roasted-coffee/60">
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
                </div>
              </div>

              {/* Right Column: Pure Luxury Editorial Essence */}
              <div className="md:col-span-7 flex flex-col justify-between gap-3.5 sm:gap-4">
                {/* Header Title & Subtitle */}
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

                {/* Sensory Notes Pills & Terroir */}
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-golden-caramel/90 block mb-1.5">
                    Sensory Notes &amp; Terroir
                  </span>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {coffee.flavorNotes.map((note) => (
                      <span
                        key={note}
                        className="rounded-full border border-golden-caramel/30 bg-chocolate/50 px-2.5 sm:px-3 py-0.5 sm:py-1 font-mono text-[10px] sm:text-[11px] text-milk-foam backdrop-blur-sm"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] sm:text-[11px] text-warm-crema/75 italic">
                    Single-Origin: {coffee.originRecommendation}
                  </p>
                </div>

                {/* Key Technical Precision Triad */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3 rounded-2xl border border-roasted-coffee/60 bg-chocolate/25 p-2.5 sm:p-3.5 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-espresso border border-golden-caramel/30 text-golden-caramel flex-shrink-0">
                      <Clock className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <span className="block text-[8px] sm:text-[9px] uppercase text-warm-crema/60">Brew Time</span>
                      <span className="text-milk-foam font-medium text-xs sm:text-sm">{coffee.prepTime}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-espresso border border-golden-caramel/30 text-golden-caramel flex-shrink-0">
                      <Zap className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <span className="block text-[8px] sm:text-[9px] uppercase text-warm-crema/60">Caffeine</span>
                      <span className="text-milk-foam font-medium text-xs sm:text-sm">~{coffee.caffeineMg} mg</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-espresso border border-golden-caramel/30 text-golden-caramel flex-shrink-0">
                      <Thermometer className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <span className="block text-[8px] sm:text-[9px] uppercase text-warm-crema/60">Extraction</span>
                      <span className="text-milk-foam font-medium text-xs sm:text-sm">{coffee.temperature.split(' ')[0]}</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Action & Price Bar */}
                <div className="flex items-center justify-between pt-2.5 border-t border-roasted-coffee/40">
                  <div>
                    <span className="block font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-golden-caramel">
                      Artisanal Atelier Curation
                    </span>
                    <span className="font-serif text-2xl sm:text-3xl font-semibold text-milk-foam">
                      {coffee.priceTND.toFixed(1)} <span className="text-xs sm:text-sm font-normal text-warm-crema">TND</span>
                    </span>
                  </div>

                  <button
                    onClick={onClose}
                    data-magnetic="true"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-burnt-caramel via-golden-caramel to-warm-crema px-5 sm:px-6 py-2.5 sm:py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-espresso transition-all duration-300 hover:shadow-[0_0_25px_rgba(204,151,94,0.4)] hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-caramel"
                  >
                    <span>Close Details</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
