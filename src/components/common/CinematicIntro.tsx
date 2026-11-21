'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CinematicIntro() {
  const [isVisible, setIsVisible] = useState(true);
  const [impactTriggered, setImpactTriggered] = useState(false);

  // Skip / complete handler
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

  // Lock body scroll while intro is running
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

  // Sequence timing: Droplet falls (0 -> 1.1s), Impact ripple triggers at 1.1s, auto-dismiss at 3.6s
  useEffect(() => {
    if (!isVisible) return;

    // Trigger impact ripples at 1100ms
    const impactTimer = setTimeout(() => {
      setImpactTriggered(true);
    }, 1100);

    // Auto dismiss after 3600ms total
    const dismissTimer = setTimeout(() => {
      handleComplete();
    }, 3600);

    return () => {
      clearTimeout(impactTimer);
      clearTimeout(dismissTimer);
    };
  }, [isVisible, handleComplete]);

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          key="thermal-drop-intro"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#0E0504] text-milk-foam px-6 py-8 sm:py-12 select-none overflow-hidden cursor-pointer"
          onClick={handleComplete}
          role="dialog"
          aria-label="Cinematic thermal drop introduction"
        >
          {/* Ambient Warm Atmosphere & Deep Radial Vignette */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              animate={{
                scale: impactTriggered ? [1, 1.4, 1.2] : 1,
                opacity: impactTriggered ? [0.2, 0.45, 0.3] : 0.15,
              }}
              transition={{ duration: 2, ease: 'easeOut' }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[1000px] h-[700px] sm:h-[1000px] bg-[radial-gradient(circle,rgba(204,151,94,0.25)_0%,rgba(14,5,4,0)_70%)] blur-[120px] rounded-full"
            />
            {/* Fine grain overlay */}
            <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#DFBB87_1px,transparent_1px)] [background-size:28px_28px]" />
          </div>

          {/* Top Header: Atelier Badge & Skip Pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative z-20 w-full max-w-6xl mx-auto flex items-center justify-between font-mono text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-golden-caramel/70"
          >
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-pulse" />
              <span>CREMA SENSORY LAB • 9.2 BAR</span>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleComplete();
              }}
              aria-label="Skip intro"
              className="group flex items-center gap-2 px-3.5 py-1 rounded-full border border-golden-caramel/30 bg-chocolate/40 text-warm-crema/70 hover:text-golden-caramel hover:border-golden-caramel/60 transition-all backdrop-blur-md"
            >
              <span className="text-[9px] text-golden-caramel/80 group-hover:text-golden-caramel">ESC</span>
              <span>SKIP</span>
            </button>
          </motion.div>

          {/* ================================================================= */}
          {/* CENTER: THE FALLING THERMAL DROPLET & CONCENTRIC GOLDEN RIPPLE    */}
          {/* ================================================================= */}
          <div className="relative z-10 flex flex-col items-center justify-center my-auto w-full max-w-2xl">
            {/* Physics Stage Area */}
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
              {/* 1. The Falling Golden Droplet (0.0s -> 1.1s) */}
              {!impactTriggered && (
                <motion.div
                  initial={{ y: -160, scaleY: 1.3, scaleX: 0.8, opacity: 0 }}
                  animate={{
                    y: 0,
                    scaleY: [1.3, 1.15, 0.5],
                    scaleX: [0.8, 0.9, 1.6],
                    opacity: [0, 1, 1],
                  }}
                  transition={{
                    duration: 1.1,
                    ease: [0.32, 0, 0.67, 0], // Natural gravitational acceleration
                  }}
                  className="absolute z-20 flex flex-col items-center"
                >
                  {/* Viscous Droplet Vector with Internal Specular Sheen */}
                  <svg width="28" height="42" viewBox="0 0 28 42" fill="none">
                    <defs>
                      <linearGradient id="dropGold" x1="14" y1="0" x2="14" y2="42" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#FFF3D6" />
                        <stop offset="35%" stopColor="#DFBB87" />
                        <stop offset="85%" stopColor="#CC975E" />
                        <stop offset="100%" stopColor="#7E3A1A" />
                      </linearGradient>
                      <radialGradient id="dropHighlight" cx="30%" cy="30%" r="40%">
                        <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    {/* Organic Teardrop Silhouette */}
                    <path
                      d="M14 0C14 0 0 18 0 28C0 35.732 6.26801 42 14 42C21.732 42 28 35.732 28 28C28 18 14 0 14 0Z"
                      fill="url(#dropGold)"
                    />
                    {/* Surface Specular Highlight */}
                    <ellipse cx="10" cy="24" rx="4" ry="6" fill="url(#dropHighlight)" />
                  </svg>
                </motion.div>
              )}

              {/* 2. Concentric Golden Shockwave Ripples (Triggered at 1.1s) */}
              {impactTriggered && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  {/* Central Radiant Flash on Impact */}
                  <motion.div
                    initial={{ scale: 0.2, opacity: 1 }}
                    animate={{ scale: [0.2, 1.8, 0], opacity: [1, 0.8, 0] }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                    className="absolute w-12 h-12 rounded-full bg-gradient-to-r from-[#FFF3D6] to-[#DFBB87] blur-[6px]"
                  />

                  {/* Concentric Golden Wave 1 (Fast & Crisp) */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0.9, borderWidth: '3px' }}
                    animate={{
                      scale: [0, 2.6],
                      opacity: [0.9, 0],
                      borderWidth: ['3px', '0.5px'],
                    }}
                    transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute w-28 h-28 rounded-full border border-golden-caramel shadow-[0_0_20px_rgba(223,187,135,0.6)]"
                  />

                  {/* Concentric Golden Wave 2 (Expansive Body) */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0.75, borderWidth: '2.5px' }}
                    animate={{
                      scale: [0, 4.2],
                      opacity: [0.75, 0],
                      borderWidth: ['2.5px', '0.5px'],
                    }}
                    transition={{ duration: 2.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute w-28 h-28 rounded-full border border-warm-crema shadow-[0_0_30px_rgba(204,151,94,0.4)]"
                  />

                  {/* Concentric Golden Wave 3 (Wide Horizon) */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0.6, borderWidth: '2px' }}
                    animate={{
                      scale: [0, 6.0],
                      opacity: [0.6, 0],
                      borderWidth: ['2px', '0.2px'],
                    }}
                    transition={{ duration: 2.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute w-28 h-28 rounded-full border border-golden-caramel/60"
                  />

                  {/* Micro-Droplets Scattering at Impact */}
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
                    const rad = (angle * Math.PI) / 180;
                    const distance = 45 + (i % 2) * 15;
                    const x = Math.cos(rad) * distance;
                    const y = Math.sin(rad) * distance;

                    return (
                      <motion.div
                        key={i}
                        initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                        animate={{
                          x,
                          y,
                          scale: [0, 1, 0],
                          opacity: [1, 0.8, 0],
                        }}
                        transition={{
                          duration: 0.8,
                          delay: 0.05,
                          ease: 'easeOut',
                        }}
                        className="absolute h-1.5 w-1.5 rounded-full bg-[#FFF3D6] shadow-[0_0_8px_#DFBB87]"
                      />
                    );
                  })}
                </div>
              )}

              {/* 3. The Grand Typographic Awakening: C • R • E • M • A */}
              {impactTriggered && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center z-30">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.85, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center justify-center gap-2 sm:gap-4 overflow-hidden mb-3"
                  >
                    {'CREMA'.split('').map((char, index) => (
                      <motion.span
                        key={index}
                        initial={{ y: 25, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                          duration: 0.8,
                          delay: 0.15 + index * 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="font-serif text-5xl sm:text-7xl md:text-8xl font-normal tracking-[0.25em] bg-gradient-to-b from-[#FFF5E1] via-[#EEDDB7] to-[#CC975E] bg-clip-text text-transparent drop-shadow-[0_4px_25px_rgba(204,151,94,0.4)]"
                      >
                        {char}
                      </motion.span>
                    ))}
                  </motion.div>

                  {/* Sensual Whisper */}
                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
                    className="font-serif text-sm sm:text-lg italic font-light text-warm-crema/85 tracking-widest drop-shadow"
                  >
                    Every Drop Tells a Story.
                  </motion.p>
                </div>
              )}
            </div>
          </div>

          {/* ================================================================= */}
          {/* BOTTOM BAR: SENSUAL DISPATCH & MINIMALIST FOOTNOTE                */}
          {/* ================================================================= */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative z-20 w-full max-w-xs mx-auto flex flex-col items-center"
          >
            <div className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.25em] text-warm-crema/50">
              <span>93.5°C EXTRACTION</span>
              <span className="h-1 w-1 rounded-full bg-golden-caramel" />
              <span>PID THERMAL SYNC</span>
            </div>

            <span className="mt-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-golden-caramel/60 hover:text-golden-caramel transition-colors">
              Click anywhere to enter
            </span>
          </motion.div>

          {/* ================================================================= */}
          {/* HAUTE COUTURE IRIS LIGHT EXPANSION (Exit Transition)              */}
          {/* ================================================================= */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            exit={{
              scale: [0, 4.5],
              opacity: [0, 0.85, 0],
              transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-gradient-to-r from-golden-caramel/30 via-warm-crema/20 to-transparent blur-[60px] pointer-events-none -z-10"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}