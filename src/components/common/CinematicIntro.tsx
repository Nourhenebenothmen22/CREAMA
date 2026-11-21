'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CinematicIntro() {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  // Skip handler
  const handleComplete = useCallback(() => {
    setIsVisible(false);
  }, []);

  // Keyboard shortcut (ESC to skip)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleComplete]);

  // Lock body scroll while intro is visible
  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isVisible]);

  // Smooth realistic counter (0% to 100% in ~2.0s)
  useEffect(() => {
    if (!isVisible) return;

    const startTime = performance.now();
    const duration = 2100; // ms

    let animationFrameId: number;

    const updateCounter = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progressRatio = Math.min(elapsed / duration, 1);
      
      // Luxury ease-out curve
      const easedProgress = Math.floor(
        (1 - Math.pow(1 - progressRatio, 3)) * 100
      );

      setProgress(easedProgress);

      if (progressRatio < 1) {
        animationFrameId = requestAnimationFrame(updateCounter);
      } else {
        // Auto-dismiss after dramatic pause
        const dismissTimer = setTimeout(() => {
          handleComplete();
        }, 1100);
        return () => clearTimeout(dismissTimer);
      }
    };

    animationFrameId = requestAnimationFrame(updateCounter);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isVisible, handleComplete]);

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          key="cinematic-intro"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#100504] text-milk-foam px-6 py-8 sm:py-12 select-none overflow-hidden"
          onClick={handleComplete}
          role="dialog"
          aria-label="Cinematic introduction"
        >
          {/* Deep Ambient Chiaroscuro Radial Glow */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{
                scale: [0.8, 1.2, 1],
                opacity: [0.15, 0.35, 0.25],
              }}
              transition={{ duration: 3, ease: 'easeInOut' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] sm:w-[900px] h-[650px] sm:h-[900px] bg-[radial-gradient(circle,rgba(204,151,94,0.22)_0%,rgba(16,5,4,0)_70%)] blur-[100px] rounded-full"
            />
            {/* Subtle background grain grid */}
            <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#DFBB87_1px,transparent_1px)] [background-size:24px_24px]" />
          </div>

          {/* Top Bar: Minimalist Atelier Header & Skip Button */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-10 w-full max-w-6xl mx-auto flex items-center justify-between font-mono text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-golden-caramel/70"
          >
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-ping" />
              <span>CREMA ATELIER • EST. 2026</span>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleComplete();
              }}
              aria-label="Skip intro"
              className="group flex items-center gap-2 px-3 py-1 rounded-full border border-golden-caramel/25 bg-chocolate/40 text-warm-crema/60 hover:text-golden-caramel hover:border-golden-caramel/50 transition-all backdrop-blur-md"
            >
              <span className="text-[9px] text-golden-caramel/70 group-hover:text-golden-caramel">ESC</span>
              <span>SKIP</span>
            </button>
          </motion.div>

          {/* ================================================================= */}
          {/* CENTER: THE GOLDEN MONOGRAM BLOOM & TYPOGRAPHIC REVEAL            */}
          {/* ================================================================= */}
          <div className="relative z-10 flex flex-col items-center justify-center my-auto">
            {/* Blooming Golden Emblem */}
            <div className="relative w-28 h-28 sm:w-36 sm:h-36 flex items-center justify-center mb-8">
              {/* Outer Pulsing Golden Rings */}
              <motion.div
                initial={{ scale: 0.3, opacity: 0 }}
                animate={{
                  scale: [0.8, 1.4, 1.1],
                  opacity: [0, 0.6, 0.2],
                }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-full border border-golden-caramel/30"
              />
              <motion.div
                initial={{ scale: 0.2, opacity: 0 }}
                animate={{
                  scale: [0.6, 1.8, 1.3],
                  opacity: [0, 0.4, 0],
                }}
                transition={{ duration: 2.5, delay: 0.4, repeat: Infinity, ease: 'easeOut' }}
                className="absolute inset-0 rounded-full border border-golden-caramel/20"
              />

              {/* The SVG Emblem: Liquid Gold Vector Bloom */}
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full drop-shadow-[0_0_25px_rgba(204,151,94,0.5)]"
                fill="none"
              >
                {/* Perfect Outer Circle Draw */}
                <motion.circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="#DFBB87"
                  strokeWidth="1.2"
                  strokeDasharray="283"
                  initial={{ strokeDashoffset: 283 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* Inner Concentric Fine Ring */}
                <motion.circle
                  cx="50"
                  cy="50"
                  r="38"
                  stroke="#CC975E"
                  strokeWidth="0.8"
                  strokeDasharray="238"
                  initial={{ strokeDashoffset: 238, rotate: -90 }}
                  animate={{ strokeDashoffset: 0, rotate: 0 }}
                  transition={{ duration: 2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* Geometric Coffee Bean Silhouette & Crema Droplet */}
                <motion.path
                  d="M50 22 C65 22 72 35 72 50 C72 65 65 78 50 78 C35 78 28 65 28 50 C28 35 35 22 50 22 Z"
                  stroke="#EEDDB7"
                  strokeWidth="1.2"
                  strokeDasharray="180"
                  initial={{ strokeDashoffset: 180 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.9, delay: 0.3, ease: 'easeOut' }}
                />

                {/* The S-Curve Natural Crema Seam */}
                <motion.path
                  d="M50 25 C56 38 42 62 50 75"
                  stroke="#DFBB87"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeDasharray="60"
                  initial={{ strokeDashoffset: 60 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.6, delay: 0.6, ease: 'easeInOut' }}
                />

                {/* Central Glistening Golden Ember */}
                <motion.circle
                  cx="50"
                  cy="50"
                  r="2.5"
                  fill="#FFF3D6"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: [0, 1.8, 1],
                    opacity: [0, 1, 0.8],
                  }}
                  transition={{ duration: 1, delay: 0.8 }}
                />
              </svg>
            </div>

            {/* Kinetic Letterforms: C • R • E • M • A */}
            <div className="flex items-center justify-center gap-2 sm:gap-4 overflow-hidden mb-4">
              {'CREMA'.split('').map((letter, index) => (
                <motion.span
                  key={index}
                  initial={{ y: 40, opacity: 0, filter: 'blur(8px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  transition={{
                    duration: 1,
                    delay: 0.7 + index * 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal tracking-[0.2em] bg-gradient-to-b from-[#FFF5E1] via-[#EEDDB7] to-[#CC975E] bg-clip-text text-transparent drop-shadow-[0_2px_15px_rgba(204,151,94,0.3)]"
                >
                  {letter}
                </motion.span>
              ))}
            </div>

            {/* Sensual Editorial Whisper */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.5, ease: 'easeOut' }}
              className="font-serif text-sm sm:text-base md:text-lg italic font-light text-warm-crema/80 tracking-widest text-center"
            >
              Every Drop Tells a Story.
            </motion.p>
          </div>

          {/* ================================================================= */}
          {/* BOTTOM BAR: DIGITAL COUNTER & KINETIC PROGRESS HAIRLINE           */}
          {/* ================================================================= */}
          <div className="relative z-10 w-full max-w-xs mx-auto flex flex-col items-center">
            {/* The Percentage Counter */}
            <div className="flex items-baseline justify-center gap-1 font-mono text-golden-caramel text-xs tracking-[0.25em] mb-2.5">
              <span className="font-semibold text-milk-foam">{progress.toString().padStart(2, '0')}</span>
              <span className="text-[10px] text-warm-crema/60">%</span>
            </div>

            {/* Hairline Golden Progress Bar */}
            <div className="w-full h-[1.5px] bg-roasted-coffee/40 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-burnt-caramel via-golden-caramel to-[#FFF3D6] shadow-[0_0_10px_#DFBB87]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'linear' }}
              />
            </div>

            {/* Subtle Guidance Note */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-warm-crema/40"
            >
              Click anywhere to enter
            </motion.span>
          </div>

          {/* ================================================================= */}
          {/* HAUTE COUTURE DUAL-CURTAIN SHUTTER REVEAL (Exit Animation)        */}
          {/* ================================================================= */}
          {/* Top Curtain */}
          <motion.div
            initial={{ y: '0%' }}
            exit={{
              y: '-100%',
              transition: { duration: 1, ease: [0.76, 0, 0.24, 1] },
            }}
            className="absolute top-0 left-0 right-0 h-1/2 bg-[#120705] pointer-events-none -z-10 border-b border-golden-caramel/30"
          />
          {/* Bottom Curtain */}
          <motion.div
            initial={{ y: '0%' }}
            exit={{
              y: '100%',
              transition: { duration: 1, ease: [0.76, 0, 0.24, 1] },
            }}
            className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#120705] pointer-events-none -z-10 border-t border-golden-caramel/30"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
