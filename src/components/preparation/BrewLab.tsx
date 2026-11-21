'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COFFEE_COLLECTION } from '@/data/coffeeCatalog';
import { Beaker, Sparkles, ArrowRight, Play, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';

export default function BrewLab() {
  const featuredDrinks = COFFEE_COLLECTION.slice(0, 5);
  const [activeDrinkId, setActiveDrinkId] = useState(featuredDrinks[3].id); // Cappuccino default
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const currentDrink = featuredDrinks.find((d) => d.id === activeDrinkId) || featuredDrinks[3];
  const steps = currentDrink.preparationSteps;
  const currentStep = steps[activeStepIndex] || steps[0];

  const handleDrinkChange = (id: string) => {
    setActiveDrinkId(id);
    setActiveStepIndex(0);
  };

  return (
    <section
      id="brew-lab"
      className="relative min-h-screen w-full bg-espresso text-milk-foam py-28 px-6 md:px-12 lg:px-20 border-t border-roasted-coffee/30"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-1/3 left-1/3 w-[550px] h-[550px] bg-roasted-coffee/20 blur-[170px] rounded-full" />
      </div>

      <div className="relative z-20 max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-golden-caramel/30 bg-chocolate/40 px-3.5 py-1 text-xs font-mono tracking-widest text-golden-caramel backdrop-blur-md mb-4">
            <Beaker className="h-3 w-3" />
            <span>INTERACTIVE PREPARATION LAB</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-milk-foam font-normal tracking-tight">
            The Barista&apos;s{' '}
            <span className="italic text-warm-crema font-light">Brewing Timeline.</span>
          </h2>
          <p className="mt-3 text-warm-crema/80 font-light text-sm sm:text-base">
            Step through the precise chronological sequence of artisanal preparation for our signature drinks.
          </p>
        </div>

        {/* Drink Selector Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {featuredDrinks.map((drink) => (
            <button
              key={drink.id}
              onClick={() => handleDrinkChange(drink.id)}
              data-magnetic="true"
              className={`rounded-full border px-5 py-2 font-mono text-xs uppercase tracking-wider transition-all duration-300 ${
                activeDrinkId === drink.id
                  ? 'border-golden-caramel bg-golden-caramel text-espresso font-bold shadow-lg'
                  : 'border-roasted-coffee/60 bg-chocolate/40 text-warm-crema hover:border-golden-caramel hover:text-milk-foam'
              }`}
            >
              {drink.name}
            </button>
          ))}
        </div>

        {/* Interactive Lab Showcase Card */}
        <div className="rounded-3xl border border-golden-caramel/30 bg-chocolate/40 backdrop-blur-xl p-6 sm:p-10 lg:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Step Interactive Timeline */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-golden-caramel uppercase tracking-widest mb-2">
                  <span>{currentDrink.name}</span>
                  <span>•</span>
                  <span>Step 0{activeStepIndex + 1} of 0{steps.length}</span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${currentDrink.id}-${activeStepIndex}`}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 15 }}
                    transition={{ duration: 0.4 }}
                  >
                    <h3 className="font-serif text-2xl sm:text-3xl text-milk-foam mb-3">
                      {currentStep.title}
                    </h3>
                    <p className="text-warm-crema/90 text-sm sm:text-base leading-relaxed font-light mb-6">
                      {currentStep.description}
                    </p>

                    {currentStep.parameter && (
                      <div className="inline-flex items-center gap-2 rounded-lg bg-espresso/70 border border-golden-caramel/30 px-3.5 py-1.5 font-mono text-xs text-golden-caramel mb-8">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Parameter: {currentStep.parameter}</span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Step Navigation Dots & Buttons */}
              <div className="border-t border-roasted-coffee/40 pt-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {steps.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveStepIndex(idx)}
                      aria-label={`Go to step ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        activeStepIndex === idx
                          ? 'w-8 bg-golden-caramel'
                          : 'w-2.5 bg-roasted-coffee/80 hover:bg-warm-crema/50'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    disabled={activeStepIndex === 0}
                    onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                    className="rounded-full border border-golden-caramel/30 px-4 py-1.5 font-mono text-xs uppercase tracking-wider text-warm-crema disabled:opacity-30 hover:border-golden-caramel hover:text-milk-foam transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={() =>
                      setActiveStepIndex((prev) => (prev < steps.length - 1 ? prev + 1 : 0))
                    }
                    className="flex items-center gap-1.5 rounded-full bg-golden-caramel px-5 py-1.5 font-mono text-xs uppercase tracking-wider text-espresso font-semibold hover:bg-warm-crema transition-colors"
                  >
                    <span>{activeStepIndex === steps.length - 1 ? 'Restart' : 'Next Step'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Drink Visual & Step Visualization */}
            <div className="lg:col-span-6">
              <div className="relative aspect-square w-full max-w-md mx-auto rounded-2xl overflow-hidden border border-golden-caramel/30 shadow-2xl bg-espresso">
                <Image
                  src={currentDrink.image}
                  alt={currentDrink.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/20 to-transparent" />

                {/* Step badge overlay */}
                <div className="absolute top-4 left-4 rounded-full bg-espresso/85 border border-golden-caramel/40 px-3.5 py-1 font-mono text-xs text-golden-caramel backdrop-blur-sm">
                  Stage 0{activeStepIndex + 1} • {currentStep.title}
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono text-xs text-warm-crema/90 bg-espresso/80 p-3 rounded-xl border border-roasted-coffee/60 backdrop-blur-sm">
                  <div>
                    <span className="block text-[10px] text-golden-caramel uppercase">Target Ratio</span>
                    <span>{currentDrink.ratio}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-golden-caramel uppercase">Total Prep</span>
                    <span>{currentDrink.prepTime}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-golden-caramel uppercase">Demo Price</span>
                    <span>{currentDrink.priceTND.toFixed(1)} TND</span>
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
