'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { STORY_SCENES } from '@/data/coffeeCatalog';
import { ChevronLeft, ChevronRight, Sparkles, Activity } from 'lucide-react';

export default function FloatingBeansScene() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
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

  // Smooth auto-play slider (7 seconds) with pause on hover
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      handleNext();
    }, 7000);
    return () => clearInterval(timer);
  }, [isPaused, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  return (
    <section
      ref={containerRef}
      id="storytelling"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-screen w-full bg-espresso text-milk-foam overflow-hidden flex flex-col justify-between py-24 sm:py-28 px-6 md:px-12 lg:px-20 border-t border-roasted-coffee/30 select-none"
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

      {/* Floating Desktop Side Chevrons */}
      <button
        onClick={handlePrev}
        aria-label="Previous coffee stage"
        className="hidden md:flex absolute left-4 lg:left-10 top-1/2 -translate-y-1/2 z-30 p-3.5 rounded-full bg-espresso/85 border border-golden-caramel/40 text-warm-crema hover:text-golden-caramel hover:border-golden-caramel hover:scale-110 transition-all backdrop-blur-md active:scale-95 shadow-2xl"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        onClick={handleNext}
        aria-label="Next coffee stage"
        className="hidden md:flex absolute right-4 lg:right-10 top-1/2 -translate-y-1/2 z-30 p-3.5 rounded-full bg-espresso/85 border border-golden-caramel/40 text-warm-crema hover:text-golden-caramel hover:border-golden-caramel hover:scale-110 transition-all backdrop-blur-md active:scale-95 shadow-2xl"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Main Editorial Narrative Display */}
      <div className="relative z-20 max-w-4xl mx-auto text-center my-auto py-8 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
          >
            {/* Elegant Stage Indicator */}
            <div className="flex items-center justify-center gap-3 mb-4 font-mono text-xs uppercase tracking-[0.25em] text-golden-caramel">
              <button
                onClick={handlePrev}
                aria-label="Previous stage"
                className="p-1 text-warm-crema/70 hover:text-golden-caramel md:hidden"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span>
                Stage 0{activeStep + 1} of 06 • {currentScene.subtitle.split('&')[0]}
              </span>
              <button
                onClick={handleNext}
                aria-label="Next stage"
                className="p-1 text-warm-crema/70 hover:text-golden-caramel md:hidden"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-milk-foam font-normal tracking-tight leading-[1.08] mb-6">
              {currentScene.title}.{' '}
              <span className="italic text-warm-crema font-light block mt-2 text-3xl sm:text-5xl md:text-6xl">
                {currentScene.subtitle}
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

            {/* Subtle Minimalist 6-Dash Slider Indicator */}
            <div className="flex items-center justify-center gap-2.5 mb-2">
              {STORY_SCENES.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => setActiveStep(i)}
                  aria-label={`Go to stage 0${i + 1} - ${s.title}`}
                  className={`transition-all duration-500 rounded-full ${
                    activeStep === i
                      ? 'w-8 h-1 bg-golden-caramel shadow-[0_0_8px_#DFBB87]'
                      : 'w-2 h-1 bg-roasted-coffee/60 hover:bg-golden-caramel/40'
                  }`}
                />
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
