'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { CoffeeItem } from '@/types/coffee';
import { X, Clock, Zap, Thermometer, Layers, CheckCircle2 } from 'lucide-react';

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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#120705]/85 backdrop-blur-md"
            aria-hidden="true"
          />

          {/* Modal Content Window */}
          <motion.div
            ref={modalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="coffee-modal-title"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-golden-caramel/40 bg-gradient-to-b from-[#2E120D] to-espresso text-milk-foam shadow-2xl p-6 sm:p-8 lg:p-10 scrollbar-thin scrollbar-thumb-golden-caramel"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              data-magnetic="true"
              aria-label="Close details"
              className="absolute right-6 top-6 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-golden-caramel/40 bg-chocolate/60 text-warm-crema transition-colors hover:border-golden-caramel hover:bg-chocolate hover:text-milk-foam focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-golden-caramel"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Visual & Composition */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div
                  data-protected-asset="true"
                  className="relative aspect-square w-full rounded-2xl overflow-hidden border border-golden-caramel/30 shadow-xl select-none"
                >
                  <Image
                    src={coffee.image}
                    alt={coffee.name}
                    fill
                    draggable={false}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover pointer-events-none select-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso via-transparent to-transparent pointer-events-none" />
                  
                  {/* Subtle Protective Watermark */}
                  <div
                    aria-hidden="true"
                    className="absolute top-3 right-3 z-10 font-mono text-[9px] uppercase tracking-widest text-warm-crema/40 bg-espresso/60 px-2 py-0.5 rounded backdrop-blur-xs select-none pointer-events-none"
                  >
                    CREMA Atelier ©
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <span className="rounded-full bg-espresso/80 px-3 py-1 font-mono text-xs uppercase tracking-wider text-golden-caramel border border-golden-caramel/30 backdrop-blur-sm">
                      {coffee.category}
                    </span>
                    <span className="font-mono text-xs text-warm-crema/90 bg-espresso/80 px-2.5 py-1 rounded border border-roasted-coffee">
                      {coffee.ratio}
                    </span>
                  </div>
                </div>

                {/* Composition Breakdown Bar */}
                <div className="rounded-2xl border border-roasted-coffee/60 bg-chocolate/40 p-5">
                  <div className="flex items-center justify-between mb-3 font-mono text-xs text-golden-caramel uppercase tracking-widest">
                    <span className="flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5" />
                      <span>Cup Composition</span>
                    </span>
                    <span className="text-[10px] text-warm-crema/60">Ratio Architecture</span>
                  </div>

                  {/* Multi-segment Progress Bar */}
                  <div className="flex h-3 w-full overflow-hidden rounded-full bg-espresso border border-roasted-coffee/60">
                    {coffee.composition.espresso > 0 && (
                      <div
                        style={{ width: `${coffee.composition.espresso}%` }}
                        className="bg-[#662C18] relative group"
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
                        title={`Milk Foam: ${coffee.composition.milkFoam}%`}
                      />
                    )}
                    {coffee.composition.hotWater && (
                      <div
                        style={{ width: `${coffee.composition.hotWater}%` }}
                        className="bg-[#914B25]"
                        title={`Hot Water: ${coffee.composition.hotWater}%`}
                      />
                    )}
                    {coffee.composition.chocolate && (
                      <div
                        style={{ width: `${coffee.composition.chocolate}%` }}
                        className="bg-[#491C12]"
                        title={`Artisanal Chocolate: ${coffee.composition.chocolate}%`}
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

                  {/* Legend */}
                  <div className="mt-3 flex flex-wrap gap-3 font-mono text-[10px] text-warm-crema/80">
                    {coffee.composition.espresso > 0 && (
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#662C18]" />
                        Espresso ({coffee.composition.espresso}%)
                      </span>
                    )}
                    {coffee.composition.steamedMilk && (
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#DFBB87]" />
                        Steamed Milk ({coffee.composition.steamedMilk}%)
                      </span>
                    )}
                    {coffee.composition.milkFoam && (
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#EEDDB7]" />
                        Microfoam ({coffee.composition.milkFoam}%)
                      </span>
                    )}
                    {coffee.composition.hotWater && (
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#914B25]" />
                        Spring Water ({coffee.composition.hotWater}%)
                      </span>
                    )}
                    {coffee.composition.chocolate && (
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#491C12]" />
                        Dark Chocolate ({coffee.composition.chocolate}%)
                      </span>
                    )}
                    {coffee.composition.iceCream && (
                      <span className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#EEDDB7]" />
                        Vanilla Gelato ({coffee.composition.iceCream}%)
                      </span>
                    )}
                  </div>
                </div>

                {/* Illustrative Price Card */}
                <div className="flex items-center justify-between rounded-2xl border border-golden-caramel/30 bg-chocolate/40 p-5">
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-golden-caramel">
                      Artisanal Atelier Price
                    </span>
                    <span className="font-serif text-3xl font-semibold text-milk-foam">
                      {coffee.priceTND.toFixed(1)} <span className="text-lg font-normal text-warm-crema">TND</span>
                    </span>
                  </div>
                  <span className="rounded-full bg-espresso px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-golden-caramel/90 border border-roasted-coffee">
                    Artisanal Standard
                  </span>
                </div>
              </div>

              {/* Right Column: Narrative, Parameters & Preparation Timeline */}
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-golden-caramel">
                    {coffee.subtitle}
                  </span>
                  <h3 id="coffee-modal-title" className="font-serif text-3xl sm:text-4xl text-milk-foam mt-1 mb-3">
                    {coffee.name}
                  </h3>
                  <p className="text-warm-crema/90 text-sm sm:text-base leading-relaxed font-light">
                    {coffee.longDescription}
                  </p>
                </div>

                {/* Key Technical Specs Grid */}
                <div className="grid grid-cols-3 gap-3 border-y border-roasted-coffee/40 py-4 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-golden-caramel" />
                    <div>
                      <span className="block text-[9px] uppercase text-warm-crema/60">Brew Time</span>
                      <span className="text-milk-foam font-semibold">{coffee.prepTime}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-golden-caramel" />
                    <div>
                      <span className="block text-[9px] uppercase text-warm-crema/60">Caffeine</span>
                      <span className="text-milk-foam font-semibold">~{coffee.caffeineMg} mg</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Thermometer className="h-4 w-4 text-golden-caramel" />
                    <div>
                      <span className="block text-[9px] uppercase text-warm-crema/60">Temperature</span>
                      <span className="text-milk-foam font-semibold">{coffee.temperature}</span>
                    </div>
                  </div>
                </div>

                {/* Flavor Notes */}
                <div>
                  <span className="block font-mono text-xs uppercase tracking-widest text-golden-caramel mb-2">
                    Flavor Notes & Terroir
                  </span>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {coffee.flavorNotes.map((note) => (
                      <span
                        key={note}
                        className="rounded-full border border-burnt-caramel/50 bg-espresso/70 px-3 py-1 font-mono text-xs text-milk-foam"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                  <p className="font-mono text-[11px] text-warm-crema/70 italic">
                    Recommended Terroir: {coffee.originRecommendation}
                  </p>
                </div>

                {/* Ingredients */}
                <div>
                  <span className="block font-mono text-xs uppercase tracking-widest text-golden-caramel mb-2">
                    Artisanal Ingredients
                  </span>
                  <ul className="flex flex-col gap-1.5 font-sans text-xs sm:text-sm text-warm-crema/90">
                    {coffee.ingredients.map((ing) => (
                      <li key={ing} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-golden-caramel flex-shrink-0" />
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Preparation Process Timeline */}
                <div className="border-t border-roasted-coffee/40 pt-5">
                  <span className="block font-mono text-xs uppercase tracking-widest text-golden-caramel mb-4">
                    Preparation Process Timeline
                  </span>

                  <div className="relative border-l border-golden-caramel/40 pl-6 ml-3 flex flex-col gap-6">
                    {coffee.preparationSteps.map((step) => (
                      <div key={step.step} className="relative">
                        {/* Number Marker */}
                        <div className="absolute -left-[33px] top-0 flex h-6 w-6 items-center justify-center rounded-full border border-golden-caramel bg-espresso font-mono text-[10px] font-bold text-golden-caramel">
                          0{step.step}
                        </div>

                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-serif text-base text-milk-foam font-medium">
                              {step.title}
                            </h4>
                            {step.parameter && (
                              <span className="font-mono text-[10px] uppercase tracking-wider text-golden-caramel bg-chocolate px-2 py-0.5 rounded border border-roasted-coffee">
                                {step.parameter}
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-warm-crema/80 font-light mt-1">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
