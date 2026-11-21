'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { STORY_SCENES } from '@/data/coffeeCatalog';
import CinematicCoffee3D from './CinematicCoffee3D';
import { ChevronRight, ChevronLeft, Sparkles, Box, Camera, Film } from 'lucide-react';

export default function StoryContainer() {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'3d' | 'macro'>('3d');
  const containerRef = useRef<HTMLDivElement | null>(null);

  const activeScene = STORY_SCENES[activeSceneIndex];

  // Auto progression or manual jump
  const nextScene = () => {
    setActiveSceneIndex((prev) => (prev < STORY_SCENES.length - 1 ? prev + 1 : 0));
  };

  const prevScene = () => {
    setActiveSceneIndex((prev) => (prev > 0 ? prev - 1 : STORY_SCENES.length - 1));
  };

  return (
    <section
      id="storytelling"
      ref={containerRef}
      className="relative min-h-screen w-full bg-espresso text-milk-foam overflow-hidden py-24 px-6 md:px-12 lg:px-20 border-t border-roasted-coffee/30"
    >
      {/* Background Ambience & Lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-roasted-coffee/15 blur-[160px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-golden-caramel/10 blur-[140px] rounded-full" />
      </div>

      {/* Section Header */}
      <div className="relative z-20 max-w-4xl mx-auto text-center mb-16">
        <div className="inline-flex items-center gap-2 rounded-full border border-golden-caramel/30 bg-chocolate/40 px-3.5 py-1 text-xs font-mono tracking-widest text-golden-caramel backdrop-blur-md mb-4">
          <Sparkles className="h-3 w-3" />
          <span>SCROLL-DRIVEN SENSORY ODYSSEY</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-milk-foam font-normal tracking-tight">
          How Coffee is Created,{' '}
          <span className="italic text-warm-crema font-light">One Stage at a Time.</span>
        </h2>
        <p className="mt-4 text-warm-crema/80 font-light max-w-xl mx-auto text-sm sm:text-base">
          Experience the thermodynamic journey from highland volcanic soils to the final velvety sip.
        </p>
      </div>

      {/* Interactive Stage Progress Stepper */}
      <div className="relative z-20 max-w-5xl mx-auto mb-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
          {STORY_SCENES.map((scene, idx) => (
            <button
              key={scene.id}
              onClick={() => setActiveSceneIndex(idx)}
              data-magnetic="true"
              className={`group relative flex flex-col p-3 rounded-xl border text-left transition-all duration-300 ${
                activeSceneIndex === idx
                  ? 'border-golden-caramel bg-chocolate/90 shadow-[0_0_20px_rgba(204,151,94,0.25)]'
                  : 'border-roasted-coffee/40 bg-espresso/60 hover:border-roasted-coffee hover:bg-chocolate/40'
              }`}
            >
              <span className="font-mono text-[10px] tracking-widest text-golden-caramel">
                SCENE {scene.number}
              </span>
              <span
                className={`font-serif text-sm font-medium mt-1 truncate transition-colors ${
                  activeSceneIndex === idx ? 'text-milk-foam' : 'text-warm-crema/70 group-hover:text-milk-foam'
                }`}
              >
                {scene.title}
              </span>
              <div
                className={`h-0.5 w-full mt-2 rounded-full transition-all duration-500 ${
                  activeSceneIndex === idx ? 'bg-gradient-to-r from-burnt-caramel to-golden-caramel' : 'bg-transparent'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Main Stage Presentation Showcase */}
      <div className="relative z-20 max-w-6xl mx-auto min-h-[580px] rounded-3xl border border-golden-caramel/25 bg-chocolate/40 backdrop-blur-xl p-6 sm:p-10 lg:p-12 shadow-2xl overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScene.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Left Column: Scene Narrative and Science */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 font-mono text-xs text-golden-caramel uppercase tracking-[0.2em] mb-3">
                  <span>Scene {activeScene.number} of 06</span>
                  <span className="h-1 w-1 rounded-full bg-golden-caramel" />
                  <span>{activeScene.subtitle}</span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-milk-foam mb-6 font-normal">
                  {activeScene.title}
                </h3>

                <p className="text-warm-crema/90 text-sm sm:text-base leading-relaxed font-light mb-8">
                  {activeScene.description}
                </p>

                {/* Sensory Notes */}
                <div className="mb-8">
                  <span className="block font-mono text-xs uppercase tracking-widest text-golden-caramel mb-2">
                    Sensory Profile
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeScene.sensoryNotes.map((note) => (
                      <span
                        key={note}
                        className="rounded-full border border-burnt-caramel/40 bg-espresso/60 px-3 py-1 font-mono text-xs text-milk-foam/90"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Technical Parameters */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-roasted-coffee/40 pt-6">
                  {activeScene.parameters.map((param) => (
                    <div key={param.label}>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-golden-caramel">
                        {param.label}
                      </span>
                      <span className="text-xs font-sans text-milk-foam font-medium">{param.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between border-t border-roasted-coffee/40 pt-6 mt-8">
                <button
                  onClick={prevScene}
                  data-magnetic="true"
                  aria-label="Previous scene"
                  className="flex items-center gap-2 rounded-full border border-golden-caramel/30 px-4 py-2 text-xs font-mono tracking-widest text-warm-crema hover:border-golden-caramel hover:text-milk-foam transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>PREV</span>
                </button>

                <span className="font-mono text-xs text-warm-crema/60">
                  {activeSceneIndex + 1} / {STORY_SCENES.length}
                </span>

                <button
                  onClick={nextScene}
                  data-magnetic="true"
                  aria-label="Next scene"
                  className="flex items-center gap-2 rounded-full border border-golden-caramel/30 px-4 py-2 text-xs font-mono tracking-widest text-warm-crema hover:border-golden-caramel hover:text-milk-foam transition-colors"
                >
                  <span>NEXT</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Right Column: High-Fidelity 3D Simulation & Cinematic Stream */}
            <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
              {/* View Mode Toggle Header */}
              <div className="w-full flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-golden-caramel">
                  <Film className="h-3.5 w-3.5" />
                  <span>Cinematic Production Stream</span>
                </div>

                <div className="flex items-center gap-1 rounded-full border border-roasted-coffee/60 bg-espresso/80 p-0.5 font-mono text-[10px]">
                  <button
                    onClick={() => setViewMode('3d')}
                    className={`flex items-center gap-1 px-3 py-1 rounded-full transition-colors ${
                      viewMode === '3d'
                        ? 'bg-golden-caramel text-espresso font-bold'
                        : 'text-warm-crema/70 hover:text-milk-foam'
                    }`}
                  >
                    <Box className="h-3 w-3" />
                    <span>Realtime 3D</span>
                  </button>
                  <button
                    onClick={() => setViewMode('macro')}
                    className={`flex items-center gap-1 px-3 py-1 rounded-full transition-colors ${
                      viewMode === 'macro'
                        ? 'bg-golden-caramel text-espresso font-bold'
                        : 'text-warm-crema/70 hover:text-milk-foam'
                    }`}
                  >
                    <Camera className="h-3 w-3" />
                    <span>Macro Shot</span>
                  </button>
                </div>
              </div>

              {viewMode === '3d' ? (
                <div className="w-full">
                  <CinematicCoffee3D sceneIndex={activeSceneIndex} />
                </div>
              ) : (
                <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden border border-golden-caramel/30 shadow-2xl">
                  <Image
                    src={activeScene.image}
                    alt={activeScene.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 z-30 font-mono text-[10px] tracking-widest uppercase bg-espresso/80 px-2.5 py-1 rounded text-golden-caramel border border-golden-caramel/30 backdrop-blur-sm">
                    {activeScene.title} • Macro Focus
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
