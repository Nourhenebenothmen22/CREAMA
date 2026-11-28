'use client';

import { useState, useRef, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { STORY_SCENES } from '@/data/coffeeCatalog';
import { ChevronLeft, ChevronRight, Sparkles, Activity } from 'lucide-react';

export default function FloatingBeansScene() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const containerRef = useRef<HTMLElement | null>(null);

  const currentScene = STORY_SCENES[activeStep];

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Smooth cinematic parallax on the authentic photography
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.06, 1, 1.04]);

  const handleNext = useCallback(() => {
    setActiveStep((prev) => (prev + 1) % STORY_SCENES.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveStep((prev) => (prev - 1 + STORY_SCENES.length) % STORY_SCENES.length);
  }, []);

  return (
    <section
      ref={containerRef}
      id="storytelling"
      className="relative min-h-screen w-full bg-espresso text-milk-foam overflow-hidden flex flex-col justify-between py-24 sm:py-28 px-6 md:px-12 lg:px-20 border-t border-roasted-coffee/30"
      aria-label="The Journey of Coffee Creation"
    >
      {/* Background Lighting & High-Resolution Macro Roasted Photography Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Soft radial warm glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[600px] bg-golden-caramel/10 blur-[160px] rounded-full" />
        <div className="absolute bottom-10 right-1/4 w-[500px] h-[400px] bg-roasted-coffee/20 blur-[130px] rounded-full" />

        {/* Real Chapter Photography with Cross-Fade & Smooth Parallax */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.45 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            style={{ y: imageY, scale: imageScale }}
            data-protected-asset="true"
            className="absolute inset-0 select-none pointer-events-none"
          >
            <Image
              src={currentScene.image}
              alt={`Artisanal coffee stage: ${currentScene.title} - ${currentScene.subtitle}`}
              fill
              draggable={false}
              sizes="100vw"
              className="object-cover object-center pointer-events-none select-none"
            />
            {/* Ambient gradients */}
            <div className="absolute inset-0 bg-gradient-to-b from-espresso via-espresso/70 to-espresso pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-r from-espresso/80 via-transparent to-espresso/80 pointer-events-none" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Top Stepper Navigation (6 Chapters of Coffee Alchemy) */}
      <div className="relative z-20 max-w-5xl mx-auto w-full pt-4 mb-10">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-golden-caramel/30 bg-chocolate/50 px-4 py-1.5 text-xs font-mono tracking-widest text-golden-caramel backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-pulse" />
            <span>THE SIX ACTS OF LIQUID ALCHEMY</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-golden-caramel tracking-widest hidden sm:inline">
              STAGE 0{activeStep + 1} / 06
            </span>
            <div className="flex items-center gap-1.5">
              <button
                onClick={handlePrev}
                aria-label="Previous coffee alchemy chapter"
                className="p-2 rounded-full bg-espresso/80 border border-golden-caramel/40 text-warm-crema hover:text-golden-caramel hover:border-golden-caramel transition-all backdrop-blur-md active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next coffee alchemy chapter"
                className="p-2 rounded-full bg-espresso/80 border border-golden-caramel/40 text-warm-crema hover:text-golden-caramel hover:border-golden-caramel transition-all backdrop-blur-md active:scale-95"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Chapter Tab Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 font-mono text-[11px] uppercase tracking-wider">
          {STORY_SCENES.map((scene, idx) => {
            const isCurrent = activeStep === idx;
            return (
              <button
                key={scene.id}
                onClick={() => setActiveStep(idx)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all text-left ${
                  isCurrent
                    ? 'border-golden-caramel bg-golden-caramel/20 text-milk-foam font-bold shadow-[0_0_15px_rgba(204,151,94,0.3)]'
                    : 'border-roasted-coffee/40 bg-espresso/60 text-warm-crema/75 hover:border-golden-caramel/50 hover:text-milk-foam'
                }`}
              >
                <span className="text-golden-caramel">{scene.number}</span>
                <span className="truncate">{scene.title.replace('The ', '')}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Editorial Narrative Display */}
      <div className="relative z-20 max-w-4xl mx-auto text-center my-auto py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-golden-caramel mb-3">
              Act {currentScene.number} • {currentScene.subtitle}
            </p>

            <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-milk-foam font-normal tracking-tight leading-[1.08] mb-6">
              {currentScene.title}.{' '}
              <span className="italic text-warm-crema font-light block mt-2 text-3xl sm:text-5xl md:text-6xl">
                {currentScene.subtitle.split('&')[0]}
              </span>
            </h2>

            <p className="text-warm-crema/90 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-3xl mx-auto mb-8">
              {currentScene.description}
            </p>

            {/* Sensory Aromatics Tags */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
              <span className="font-mono text-xs uppercase tracking-widest text-golden-caramel flex items-center gap-1.5 mr-2">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Sensory Notes:</span>
              </span>
              {currentScene.sensoryNotes.map((note) => (
                <span
                  key={note}
                  className="rounded-full border border-burnt-caramel/40 bg-chocolate/60 px-3.5 py-1 font-mono text-xs text-milk-foam backdrop-blur-sm"
                >
                  {note}
                </span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Terroir & Extraction Telemetry Grid */}
      <div className="relative z-20 max-w-5xl mx-auto w-full pt-8 border-t border-roasted-coffee/40 font-mono text-xs text-warm-crema/85">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            {currentScene.parameters.map((param, i) => (
              <div
                key={i}
                className="flex items-center gap-3.5 bg-chocolate/45 p-4 rounded-2xl border border-roasted-coffee/50 backdrop-blur-sm shadow-sm"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-espresso border border-golden-caramel/30 text-golden-caramel flex-shrink-0">
                  <Activity className="h-4 w-4" />
                </div>
                <div className="overflow-hidden">
                  <span className="block text-[10px] uppercase text-golden-caramel tracking-wider truncate">
                    {param.label}
                  </span>
                  <span className="text-milk-foam font-sans text-sm font-medium truncate block">
                    {param.value}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
