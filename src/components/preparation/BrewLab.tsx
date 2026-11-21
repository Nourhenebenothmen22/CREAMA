'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COFFEE_COLLECTION } from '@/data/coffeeCatalog';
import { Beaker, Sparkles, ArrowRight, ArrowLeft, Clock, Thermometer, Gauge, Layers, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export default function BrewLab() {
  const featuredDrinks = COFFEE_COLLECTION.slice(0, 5); // Espresso, Double Espresso, Americano, Cappuccino, Caffè Latte
  const [activeDrinkId, setActiveDrinkId] = useState(featuredDrinks[3].id); // Default to Cappuccino
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const currentDrink = featuredDrinks.find((d) => d.id === activeDrinkId) || featuredDrinks[3];
  const steps = currentDrink.preparationSteps;
  const currentStep = steps[activeStepIndex] || steps[0];

  const handleDrinkChange = (id: string) => {
    setActiveDrinkId(id);
    setActiveStepIndex(0);
  };

  // Dynamically map each preparation step to its authentic macro imagery
  const getStepImage = (stepIndex: number, total: number) => {
    const text = (currentStep.title + ' ' + currentStep.description).toLowerCase();
    if (text.includes('grind') || text.includes('dose') || text.includes('tamp')) {
      return '/images/scenes/grinding.jpg';
    }
    if (text.includes('extract') || text.includes('pressure') || text.includes('shot') || text.includes('flow')) {
      return '/images/scenes/extraction.jpg';
    }
    if (text.includes('steam') || text.includes('aerate') || text.includes('froth') || text.includes('milk')) {
      return '/images/scenes/milk.jpg';
    }
    if (text.includes('art') || text.includes('tulip') || text.includes('rosetta') || text.includes('pour')) {
      return '/images/scenes/latte-art.jpg';
    }
    if (stepIndex === total - 1) {
      return currentDrink.image;
    }
    return currentDrink.image;
  };

  const currentStepImage = getStepImage(activeStepIndex, steps.length);

  // Calculate cup fill progress (from 25% at step 0 up to 100% at final step)
  const fillProgress = Math.min(100, Math.round(((activeStepIndex + 1) / steps.length) * 100));

  return (
    <section
      id="brew-lab"
      className="relative min-h-screen w-full bg-espresso text-milk-foam py-28 px-6 md:px-12 lg:px-20 border-t border-roasted-coffee/30 overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-roasted-coffee/20 blur-[180px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-golden-caramel/10 blur-[150px] rounded-full" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-golden-caramel/30 bg-chocolate/50 px-4 py-1.5 text-xs font-mono tracking-widest text-golden-caramel backdrop-blur-md mb-4">
            <Beaker className="h-3.5 w-3.5" />
            <span>THE BARISTA MASTERCLASS ATELIER</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl text-milk-foam font-normal tracking-tight">
            The Interactive{' '}
            <span className="italic text-warm-crema font-light">Brewing Timeline.</span>
          </h2>

          <p className="mt-4 text-warm-crema/85 font-light text-base sm:text-lg leading-relaxed">
            Follow the chronological sequence of artisanal preparation. Every stage unlocks its own authentic macro visual, temperature curve, and anatomical liquid layers.
          </p>
        </div>

        {/* 1. Drink Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {featuredDrinks.map((drink) => (
            <button
              key={drink.id}
              onClick={() => handleDrinkChange(drink.id)}
              data-magnetic="true"
              className={`rounded-full border px-5 py-2.5 font-mono text-xs uppercase tracking-wider transition-all duration-300 ${
                activeDrinkId === drink.id
                  ? 'border-golden-caramel bg-gradient-to-r from-burnt-caramel/90 to-golden-caramel/90 text-espresso font-bold shadow-[0_0_20px_rgba(204,151,94,0.3)] scale-[1.02]'
                  : 'border-roasted-coffee/60 bg-chocolate/40 text-warm-crema hover:border-golden-caramel hover:text-milk-foam'
              }`}
            >
              {drink.name}
            </button>
          ))}
        </div>

        {/* 2. Horizontal Barista Workflow Conduit Stepper */}
        <div className="relative mb-12 overflow-x-auto pb-4 scrollbar-none">
          <div className="flex items-center justify-between min-w-[650px] gap-2 bg-chocolate/40 border border-roasted-coffee/60 rounded-2xl p-3 backdrop-blur-md">
            {steps.map((step, idx) => {
              const isActive = activeStepIndex === idx;
              const isPast = activeStepIndex > idx;
              return (
                <button
                  key={step.step}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`group relative flex-1 flex items-center gap-3 p-3 rounded-xl transition-all duration-300 text-left ${
                    isActive
                      ? 'bg-espresso/90 border border-golden-caramel shadow-lg'
                      : 'hover:bg-chocolate/60 border border-transparent'
                  }`}
                >
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full font-mono text-xs font-bold transition-all duration-300 ${
                      isActive
                        ? 'bg-golden-caramel text-espresso shadow-md'
                        : isPast
                        ? 'bg-roasted-coffee/80 text-warm-crema'
                        : 'bg-espresso/60 text-warm-crema/50 border border-roasted-coffee/60'
                    }`}
                  >
                    {isPast ? <CheckCircle2 className="h-4 w-4 text-golden-caramel" /> : `0${idx + 1}`}
                  </div>

                  <div className="overflow-hidden">
                    <span className="block font-mono text-[9px] uppercase tracking-wider text-golden-caramel">
                      Stage 0{idx + 1}
                    </span>
                    <span
                      className={`block font-serif text-sm truncate transition-colors ${
                        isActive ? 'text-milk-foam font-medium' : 'text-warm-crema/70'
                      }`}
                    >
                      {step.title}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. The Grand Atelier Masterpiece Showcase */}
        <div className="relative rounded-3xl border border-golden-caramel/35 bg-gradient-to-b from-[#28110D] to-espresso backdrop-blur-2xl p-8 sm:p-12 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Big Editorial Story, Technical Readouts & Step Controls */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                {/* Large Watermark Step Number & Category */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-golden-caramel uppercase tracking-[0.25em]">
                    <span>{currentDrink.name}</span>
                    <span>•</span>
                    <span>Stage 0{activeStepIndex + 1} of 0{steps.length}</span>
                  </div>

                  <span className="font-serif text-5xl sm:text-6xl text-roasted-coffee/40 font-bold select-none">
                    0{activeStepIndex + 1}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${currentDrink.id}-${activeStepIndex}`}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35 }}
                  >
                    <h3 className="font-serif text-3xl sm:text-4xl text-milk-foam mb-4 font-normal">
                      {currentStep.title}
                    </h3>

                    <p className="text-warm-crema/90 text-base sm:text-lg leading-relaxed font-light mb-8">
                      {currentStep.description}
                    </p>

                    {currentStep.parameter && (
                      <div className="inline-flex items-center gap-2.5 rounded-xl bg-espresso/80 border border-golden-caramel/40 px-4 py-2 font-mono text-xs text-golden-caramel mb-8 shadow-sm">
                        <Sparkles className="h-4 w-4" />
                        <span>Barista Parameter: {currentStep.parameter}</span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Live Diagnostic Telemetry Grid */}
                <div className="grid grid-cols-3 gap-3 border-y border-roasted-coffee/40 py-5 font-mono text-xs text-warm-crema/85">
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-golden-caramel flex-shrink-0" />
                    <div>
                      <span className="block text-[9px] uppercase text-warm-crema/60">Brew Cycle</span>
                      <span className="text-milk-foam font-semibold">{currentDrink.prepTime}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Thermometer className="h-4 w-4 text-golden-caramel flex-shrink-0" />
                    <div>
                      <span className="block text-[9px] uppercase text-warm-crema/60">Extraction Temp</span>
                      <span className="text-milk-foam font-semibold">{currentDrink.temperature}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Gauge className="h-4 w-4 text-golden-caramel flex-shrink-0" />
                    <div>
                      <span className="block text-[9px] uppercase text-warm-crema/60">Target Ratio</span>
                      <span className="text-milk-foam font-semibold">{currentDrink.ratio.split(' ')[0]}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation Actions */}
              <div className="flex items-center justify-between border-t border-roasted-coffee/40 pt-8 mt-8">
                <button
                  disabled={activeStepIndex === 0}
                  onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                  data-magnetic="true"
                  className="flex items-center gap-2 rounded-full border border-golden-caramel/40 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-warm-crema disabled:opacity-30 hover:border-golden-caramel hover:text-milk-foam transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Previous Step</span>
                </button>

                <span className="font-mono text-xs text-warm-crema/70">
                  {activeStepIndex + 1} / {steps.length}
                </span>

                <button
                  onClick={() =>
                    setActiveStepIndex((prev) => (prev < steps.length - 1 ? prev + 1 : 0))
                  }
                  data-magnetic="true"
                  className="flex items-center gap-2 rounded-full bg-gradient-to-r from-burnt-caramel to-golden-caramel px-6 py-2.5 font-mono text-xs uppercase tracking-wider text-espresso font-bold hover:shadow-[0_0_20px_rgba(204,151,94,0.4)] transition-all hover:scale-105 active:scale-95"
                >
                  <span>{activeStepIndex === steps.length - 1 ? 'Start Over' : 'Next Step'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Column: Layered Architectural Visual Presentation */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              {/* Dynamic Macro Photography (changes per step with smooth cross-fade) */}
              <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden border border-golden-caramel/40 shadow-2xl bg-espresso">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStepImage}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={currentStepImage}
                      alt={currentStep.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/20 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Step indicator floating pill */}
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2 rounded-full bg-espresso/85 border border-golden-caramel/40 px-3.5 py-1 font-mono text-xs text-golden-caramel backdrop-blur-md">
                  <span className="flex h-2 w-2 rounded-full bg-golden-caramel animate-ping" />
                  <span>Stage 0{activeStepIndex + 1} • {currentStep.title}</span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between font-mono text-xs text-warm-crema bg-espresso/85 p-3 rounded-xl border border-roasted-coffee/70 backdrop-blur-md">
                  <div>
                    <span className="block text-[9px] uppercase text-golden-caramel tracking-wider">Preparation Status</span>
                    <span className="text-milk-foam font-semibold">{fillProgress}% Complete</span>
                  </div>
                  <div>
                    <span className="block text-[9px] uppercase text-golden-caramel tracking-wider">Illustrative Price</span>
                    <span className="text-milk-foam font-semibold">{currentDrink.priceTND.toFixed(1)} TND</span>
                  </div>
                </div>
              </div>

              {/* Interactive Cutaway Liquid Reservoir (Shows anatomical cup volume stacking) */}
              <div className="rounded-2xl border border-roasted-coffee/60 bg-espresso/70 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between mb-3 font-mono text-xs text-golden-caramel uppercase tracking-widest">
                  <span className="flex items-center gap-2">
                    <Layers className="h-3.5 w-3.5" />
                    <span>Vessel Fluid Anatomy</span>
                  </span>
                  <span className="text-warm-crema/70">{fillProgress}% Level</span>
                </div>

                {/* Liquid Level Stacking Meter */}
                <div className="relative h-4 w-full overflow-hidden rounded-full bg-espresso border border-roasted-coffee/70 p-0.5">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${fillProgress}%` }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="h-full rounded-full bg-gradient-to-r from-[#662C18] via-[#B16E3B] to-[#EEDDB7]"
                  />
                </div>

                {/* Sub-labels explaining the active layer */}
                <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-warm-crema/75">
                  <span>Base: {currentDrink.composition.espresso}% Espresso</span>
                  {currentDrink.composition.steamedMilk && (
                    <span>Layer: {currentDrink.composition.steamedMilk}% Milk</span>
                  )}
                  {currentDrink.composition.milkFoam && (
                    <span>Crown: {currentDrink.composition.milkFoam}% Microfoam</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
