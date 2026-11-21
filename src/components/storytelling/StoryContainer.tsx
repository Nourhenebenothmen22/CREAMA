'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { STORY_SCENES } from '@/data/coffeeCatalog';
import CinemaTheater from './CinemaTheater';
import { ChevronRight, ChevronLeft, Sparkles, Award } from 'lucide-react';

export default function StoryContainer() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);

  const activeScene = STORY_SCENES[activeSceneIndex];

  const nextScene = () => {
    setActiveSceneIndex((prev) => (prev < STORY_SCENES.length - 1 ? prev + 1 : 0));
  };

  const prevScene = () => {
    setActiveSceneIndex((prev) => (prev > 0 ? prev - 1 : STORY_SCENES.length - 1));
  };

  return (
    <section
      id="storytelling"
      className="relative min-h-screen w-full bg-espresso text-milk-foam overflow-hidden py-24 px-6 md:px-12 lg:px-20 border-t border-roasted-coffee/30"
    >
      {/* Ambient Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[700px] h-[700px] bg-roasted-coffee/20 blur-[180px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-golden-caramel/15 blur-[160px] rounded-full" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 rounded-full border border-golden-caramel/30 bg-chocolate/50 px-4 py-1.5 text-xs font-mono tracking-widest text-golden-caramel backdrop-blur-md mb-5">
            <Sparkles className="h-3.5 w-3.5" />
            <span>CINEMATIC SENSORY ODYSSEY • 4K PROCESS</span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl text-milk-foam font-normal tracking-tight">
            How Coffee is Created,{' '}
            <span className="italic text-warm-crema font-light block sm:inline">One Stage at a Time.</span>
          </h2>

          <p className="mt-4 text-warm-crema/85 font-light max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Witness the complete, uninterrupted transformation from roasted highland cherry to pressurized golden extraction in an authentic cinematic commercial.
          </p>
        </div>

        {/* 1. Grand Widescreen Cinema Theater (Centerpiece of the Experience) */}
        <div className="mb-12">
          <CinemaTheater
            activeSceneIndex={activeSceneIndex}
            onSceneChange={(idx) => setActiveSceneIndex(idx)}
          />
        </div>

        {/* 2. Interactive Chapter Stepper Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-12">
          {STORY_SCENES.map((scene, idx) => (
            <button
              key={scene.id}
              onClick={() => setActiveSceneIndex(idx)}
              data-magnetic="true"
              className={`group relative flex flex-col p-4 rounded-2xl border text-left transition-all duration-300 ${
                activeSceneIndex === idx
                  ? 'border-golden-caramel bg-gradient-to-b from-chocolate/95 to-espresso shadow-[0_0_25px_rgba(204,151,94,0.3)] scale-[1.02]'
                  : 'border-roasted-coffee/50 bg-chocolate/30 hover:border-golden-caramel/60 hover:bg-chocolate/60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-widest text-golden-caramel font-semibold">
                  SCENE {scene.number}
                </span>
                {activeSceneIndex === idx && (
                  <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-ping" />
                )}
              </div>

              <span
                className={`font-serif text-base font-medium mt-1.5 truncate transition-colors ${
                  activeSceneIndex === idx ? 'text-milk-foam' : 'text-warm-crema/75 group-hover:text-milk-foam'
                }`}
              >
                {scene.title}
              </span>

              <div
                className={`h-0.5 w-full mt-3 rounded-full transition-all duration-500 ${
                  activeSceneIndex === idx
                    ? 'bg-gradient-to-r from-burnt-caramel via-golden-caramel to-warm-crema'
                    : 'bg-transparent'
                }`}
              />
            </button>
          ))}
        </div>

        {/* 3. Detailed Editorial Narrative Card for Active Stage */}
        <div className="rounded-3xl border border-golden-caramel/30 bg-chocolate/40 backdrop-blur-xl p-8 sm:p-12 shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScene.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              {/* Narrative & Craftsmanship Column */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs text-golden-caramel uppercase tracking-[0.2em] mb-2">
                    <span>Stage 0{activeScene.number} of 06</span>
                    <span>•</span>
                    <span>{activeScene.subtitle}</span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-5xl text-milk-foam mb-4 font-normal">
                    {activeScene.title}
                  </h3>

                  <p className="text-warm-crema/90 text-base sm:text-lg leading-relaxed font-light mb-8">
                    {activeScene.description}
                  </p>

                  {/* Sensory Profile Notes */}
                  <div>
                    <span className="block font-mono text-xs uppercase tracking-widest text-golden-caramel mb-3">
                      Sensory Resonance Notes
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {activeScene.sensoryNotes.map((note) => (
                        <span
                          key={note}
                          className="rounded-full border border-golden-caramel/40 bg-espresso/80 px-4 py-1.5 font-mono text-xs text-milk-foam shadow-sm"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Chapter Navigation Controls */}
                <div className="flex items-center justify-between border-t border-roasted-coffee/40 pt-6 mt-8">
                  <button
                    onClick={prevScene}
                    data-magnetic="true"
                    aria-label="Previous scene"
                    className="flex items-center gap-2 rounded-full border border-golden-caramel/40 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-warm-crema hover:border-golden-caramel hover:text-milk-foam transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>PREV STAGE</span>
                  </button>

                  <span className="font-mono text-xs text-golden-caramel tracking-widest uppercase">
                    CHAPTER {activeSceneIndex + 1} / {STORY_SCENES.length}
                  </span>

                  <button
                    onClick={nextScene}
                    data-magnetic="true"
                    aria-label="Next scene"
                    className="flex items-center gap-2 rounded-full border border-golden-caramel/40 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-warm-crema hover:border-golden-caramel hover:text-milk-foam transition-colors"
                  >
                    <span>NEXT STAGE</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Technical Specifications & Parameters Column */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="rounded-2xl border border-roasted-coffee/60 bg-espresso/60 p-6">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-golden-caramel mb-4">
                    <Award className="h-4 w-4" />
                    <span>Thermodynamic Parameters</span>
                  </div>

                  <div className="flex flex-col gap-4">
                    {activeScene.parameters.map((param) => (
                      <div
                        key={param.label}
                        className="flex items-center justify-between border-b border-roasted-coffee/40 pb-2.5 last:border-b-0 last:pb-0"
                      >
                        <span className="font-mono text-xs text-warm-crema/70 uppercase">
                          {param.label}
                        </span>
                        <span className="font-serif text-base text-milk-foam font-medium">
                          {param.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-golden-caramel/30 bg-chocolate/50 p-5 font-mono text-xs text-warm-crema/85">
                  <span className="text-golden-caramel font-semibold block mb-1">
                    Barista Director&apos;s Note
                  </span>
                  <p className="text-[11px] leading-relaxed font-light">
                    Observe how timing, fluid viscosity, and mechanical shear interplay to define tactile mouthfeel and aromatics before the crema seals the cup.
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
