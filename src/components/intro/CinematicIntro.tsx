'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Sparkles, Volume2, VolumeX, ArrowRight, RotateCcw } from 'lucide-react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  angle: number;
  angularSpeed: number;
  dist: number;
}

interface VortexBean {
  x: number;
  y: number;
  dist: number;
  angle: number;
  speed: number;
  size: number;
  tumble: number;
  vTumble: number;
  rotation: number;
  color: string;
  merged: boolean;
}

export default function CinematicIntro() {
  const [isVisible, setIsVisible] = useState(true);
  const [phase, setPhase] = useState<'vortex' | 'sealing' | 'opening' | 'dissolve'>('vortex');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [progress, setProgress] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const animFrameRef = useRef<number>(0);
  const startTimeRef = useRef<number>(0);

  // Sound Synthesizer via Web Audio API (100% native, zero external dependencies)
  const playSoundEffect = useCallback((type: 'swirl' | 'drop' | 'seal' | 'reveal') => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = audioCtxRef.current || new AudioCtx();
      audioCtxRef.current = ctx;

      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const now = ctx.currentTime;

      if (type === 'swirl') {
        // Deep warm harmonic drone
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(110, now);
        osc.frequency.exponentialRampToValueAtTime(165, now + 2.5);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.08, now + 1.2);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 2.5);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 2.6);
      } else if (type === 'drop') {
        // Crisp resonant droplet harmonic chime
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(680, now);
        osc.frequency.exponentialRampToValueAtTime(340, now + 0.35);

        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.55);
      } else if (type === 'seal') {
        // Mechanical velvet seal & steam compression
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(70, now + 0.4);

        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.5);
      } else if (type === 'reveal') {
        // Ethereal golden orchestral chord awakening
        const freqs = [220, 277.18, 329.63, 440, 554.37, 659.25]; // A major 9 luxury chord
        freqs.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(f, now);

          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.04 / (idx + 1), now + 0.3);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 2.3);
        });
      }
    } catch {
      // Audio autoplay policy fallback
    }
  }, [soundEnabled]);

  const completeIntro = useCallback(() => {
    setPhase('dissolve');
    setTimeout(() => {
      setIsVisible(false);
      try {
        sessionStorage.setItem('crema_intro_seen', 'true');
      } catch {
        // storage disabled fallback
      }
      // Re-enable smooth page scrolling
      document.body.style.overflow = '';
    }, 900);
  }, []);

  // Listen for replay request from anywhere in the app
  useEffect(() => {
    const handleReplay = () => {
      setIsVisible(true);
      setPhase('vortex');
      setProgress(0);
      startTimeRef.current = performance.now();
      document.body.style.overflow = 'hidden';
      if (soundEnabled) playSoundEffect('swirl');
    };

    window.addEventListener('crema:replay-intro', handleReplay);
    return () => window.removeEventListener('crema:replay-intro', handleReplay);
  }, [soundEnabled, playSoundEffect]);

  // Initial setup and phase orchestrator
  useEffect(() => {
    // Check if intro was already seen in this tab session
    const seen = typeof window !== 'undefined' ? sessionStorage.getItem('crema_intro_seen') : null;
    if (seen === 'true') {
      setIsVisible(false);
      return;
    }

    // Lock page scroll during the ritual
    document.body.style.overflow = 'hidden';
    startTimeRef.current = performance.now();

    // Keydown ESC to skip immediately
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') completeIntro();
    };
    window.addEventListener('keydown', handleKeyDown);

    // Timed choreography:
    // 0.0s - 2.8s : Vortex coalescence of beans & stardust
    // 2.8s - 4.5s : Droplet falls, luxury cup & lid seals with 9 bars
    // 4.5s - 6.2s : Lid elevates, golden light & steam blossom forth
    // 6.2s        : Seamless dissolve into Hero
    const t1 = setTimeout(() => {
      setPhase('sealing');
      playSoundEffect('seal');
    }, 2800);

    const t2 = setTimeout(() => {
      setPhase('opening');
      playSoundEffect('reveal');
    }, 4600);

    const t3 = setTimeout(() => {
      completeIntro();
    }, 6400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [completeIntro, playSoundEffect]);

  // Canvas Particle & Bean Vortex Engine
  useEffect(() => {
    if (!isVisible || phase === 'dissolve') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const centerX = width / 2;
    const centerY = height / 2 - 30;

    // 1. Swirling Roasted Coffee Beans
    const beanCount = width < 768 ? 26 : 48;
    const beans: VortexBean[] = [];
    const beanColors = ['#1C0B08', '#2C100B', '#3E1710', '#4E1F14', '#260E0A'];

    for (let i = 0; i < beanCount; i++) {
      const angle = (i / beanCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const dist = Math.min(width, height) * (0.35 + Math.random() * 0.45);
      beans.push({
        x: centerX + Math.cos(angle) * dist,
        y: centerY + Math.sin(angle) * dist,
        dist,
        angle,
        speed: 0.015 + Math.random() * 0.02,
        size: 14 + Math.random() * 12,
        tumble: Math.random() * Math.PI * 2,
        vTumble: (Math.random() - 0.5) * 0.04,
        rotation: Math.random() * Math.PI * 2,
        color: beanColors[Math.floor(Math.random() * beanColors.length)],
        merged: false,
      });
    }

    // 2. Swirling Golden Aroma Stardust & Embers
    const particleCount = width < 768 ? 70 : 130;
    const particles: Particle[] = [];
    const emberColors = ['#EEDDB7', '#DFBB87', '#CC975E', '#B16E3B'];

    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = Math.random() * Math.min(width, height) * 0.55;
      particles.push({
        x: centerX + Math.cos(angle) * dist,
        y: centerY + Math.sin(angle) * dist,
        dist,
        angle,
        angularSpeed: (0.01 + Math.random() * 0.03) * (Math.random() > 0.5 ? 1 : -1),
        vx: 0,
        vy: 0,
        radius: Math.random() * 2.2 + 0.8,
        color: emberColors[Math.floor(Math.random() * emberColors.length)],
        alpha: Math.random() * 0.7 + 0.3,
      });
    }

    // Draw realistic procedural coffee bean on Canvas
    const drawBean = (
      bCtx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      rot: number,
      tumble: number,
      color: string,
      alpha: number
    ) => {
      bCtx.save();
      bCtx.translate(x, y);
      bCtx.rotate(rot);
      bCtx.scale(Math.cos(tumble) * 0.8 + 0.2, 1);
      bCtx.globalAlpha = Math.max(0, Math.min(1, alpha));

      // Bean Body
      bCtx.beginPath();
      bCtx.ellipse(0, 0, size * 0.55, size, 0, 0, Math.PI * 2);
      bCtx.fillStyle = color;
      bCtx.shadowColor = '#000000';
      bCtx.shadowBlur = 8;
      bCtx.fill();

      // Golden Sheen reflection
      const grad = bCtx.createLinearGradient(-size * 0.3, -size, size * 0.3, size);
      grad.addColorStop(0, 'rgba(223, 187, 135, 0.3)');
      grad.addColorStop(0.5, 'transparent');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0.4)');
      bCtx.fillStyle = grad;
      bCtx.fill();

      // Central Crease (Cleft)
      bCtx.beginPath();
      bCtx.moveTo(0, -size * 0.85);
      bCtx.bezierCurveTo(size * 0.18, -size * 0.3, -size * 0.18, size * 0.3, 0, size * 0.85);
      bCtx.lineWidth = Math.max(1.2, size * 0.1);
      bCtx.strokeStyle = '#100504';
      bCtx.stroke();

      bCtx.restore();
    };

    let animationStart = performance.now();

    const render = (time: number) => {
      const elapsed = time - animationStart;
      const progressRatio = Math.min(1, elapsed / 6400);
      setProgress(Math.round(progressRatio * 100));

      ctx.clearRect(0, 0, width, height);

      // Vortex Phase: Beans and Stardust gravitating inward
      if (elapsed < 3200) {
        const pullProgress = Math.min(1, elapsed / 2600);
        // Exponential suction curve
        const pullFactor = Math.pow(pullProgress, 2.5);

        // 1. Draw Stardust particles
        particles.forEach((p) => {
          p.angle += p.angularSpeed;
          p.dist = Math.max(15, p.dist * (1 - 0.007 * (1 + pullFactor * 4)));
          p.x = centerX + Math.cos(p.angle) * p.dist;
          p.y = centerY + Math.sin(p.angle) * p.dist;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.alpha * (1 - pullProgress * 0.3);
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 6;
          ctx.fill();
        });

        // 2. Draw Roasted Beans spiraling inward
        beans.forEach((b) => {
          b.angle += b.speed * (1 + pullFactor * 3);
          b.tumble += b.vTumble;
          b.rotation += 0.02;

          // Spiral radius shrinking inward
          b.dist = Math.max(8, b.dist * (1 - 0.012 * (1 + pullFactor * 5)));
          b.x = centerX + Math.cos(b.angle) * b.dist;
          b.y = centerY + Math.sin(b.angle) * b.dist;

          // As beans approach the epicenter (<30px), they fuse into the core
          const alpha = b.dist < 35 ? Math.max(0, b.dist / 35) : 1;
          const currentSize = b.size * (b.dist < 40 ? b.dist / 40 : 1);

          drawBean(ctx, b.x, b.y, Math.max(4, currentSize), b.rotation, b.tumble, b.color, alpha);
        });

        // 3. Central Molten Crema Core (Grows as beans coalesce)
        const coreRadius = 14 + pullProgress * 28;
        const coreGradient = ctx.createRadialGradient(
          centerX,
          centerY,
          0,
          centerX,
          centerY,
          coreRadius * 2.2
        );
        coreGradient.addColorStop(0, 'rgba(238, 221, 183, 0.95)'); // milk-foam
        coreGradient.addColorStop(0.35, 'rgba(204, 151, 94, 0.85)'); // golden-caramel
        coreGradient.addColorStop(0.7, 'rgba(145, 75, 37, 0.4)'); // coffee-brown
        coreGradient.addColorStop(1, 'transparent');

        ctx.save();
        ctx.beginPath();
        ctx.arc(centerX, centerY, coreRadius * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = coreGradient;
        ctx.shadowColor = '#CC975E';
        ctx.shadowBlur = 30;
        ctx.fill();
        ctx.restore();
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', handleResize);
    };
  }, [isVisible, phase]);

  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Cinematic Experience Intro"
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden transition-opacity duration-1000 ${
        phase === 'dissolve' ? 'opacity-0 pointer-events-none' : 'opacity-100 bg-[#140806]'
      }`}
    >
      {/* Dynamic Canvas Background: Gravitational Beans & Golden Stardust */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full pointer-events-none"
      />

      {/* Atmospheric Ambient Glow & Shadow Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(20,8,6,0.85)_80%,rgba(15,5,4,0.98)_100%)]" />

      {/* Top Bar: Brand Monogram + Audio Sound Toggle + Skip Experience */}
      <div className="absolute top-6 left-6 right-6 z-50 flex items-center justify-between text-milk-foam font-mono text-xs">
        <div className="flex items-center gap-2 tracking-[0.3em] uppercase text-warm-crema/80">
          <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-ping" />
          <span>CREMA • RITUEL D&apos;ÉVEIL</span>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              if (next) playSoundEffect(phase === 'vortex' ? 'swirl' : 'reveal');
            }}
            data-magnetic="true"
            className="flex items-center gap-2 rounded-full border border-golden-caramel/30 bg-chocolate/40 px-3.5 py-1.5 text-[11px] uppercase tracking-wider text-warm-crema hover:border-golden-caramel hover:text-milk-foam transition-colors backdrop-blur-md"
            title="Activer l'ambiance sonore"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="h-3.5 w-3.5 text-golden-caramel" />
                <span>Son Actif</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3.5 w-3.5 text-warm-crema/60" />
                <span>Activer le Son</span>
              </>
            )}
          </button>

          <button
            onClick={completeIntro}
            data-magnetic="true"
            className="group flex items-center gap-2 rounded-full border border-golden-caramel/50 bg-gradient-to-r from-burnt-caramel/80 to-golden-caramel/80 px-4 py-1.5 font-bold text-espresso uppercase tracking-wider hover:shadow-[0_0_15px_rgba(204,151,94,0.4)] transition-all hover:scale-105"
          >
            <span>Passer [Esc]</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Central Visual Stage: Cup, Droplet, and Luxury Sealing/Opening Lid */}
      <div className="relative z-40 flex flex-col items-center justify-center text-center px-4">
        {/* SVG Cup & Animated Lid Container */}
        <div className="relative w-72 h-72 sm:w-84 sm:h-84 flex items-center justify-center">
          {/* Phase 1: Coalescence Headline & Monogram */}
          <AnimatePresence>
            {phase === 'vortex' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.15 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
              >
                <div className="h-20 w-20 rounded-full border border-golden-caramel/40 flex items-center justify-center bg-espresso/60 backdrop-blur-md shadow-[0_0_40px_rgba(204,151,94,0.3)] animate-pulse">
                  <span className="font-serif text-3xl font-bold tracking-widest text-golden-caramel">
                    C
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Phase 2 & 3: The Photorealistic Luxury Glass Vessel & Handcrafted Metallic Lid */}
          <AnimatePresence>
            {(phase === 'sealing' || phase === 'opening') && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.25 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full h-full flex items-center justify-center"
              >
                {/* 1. Volumetric Golden Light Beam & Aroma Bloom (Erupts on phase === 'opening') */}
                {phase === 'opening' && (
                  <>
                    <motion.div
                      initial={{ opacity: 0, scaleY: 0, scaleX: 0.6 }}
                      animate={{ opacity: [0, 0.95, 0.8], scaleY: 1, scaleX: 1.2 }}
                      transition={{ duration: 1.1, ease: 'easeOut' }}
                      className="absolute -top-44 w-60 h-80 bg-gradient-to-t from-golden-caramel/80 via-warm-crema/35 to-transparent blur-2xl pointer-events-none"
                      style={{ transformOrigin: 'bottom center' }}
                    />

                    {/* Ethereal Rising Steam Wisps */}
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: -20, scale: 0.6 }}
                        animate={{
                          opacity: [0, 0.7, 0],
                          y: [-30, -110 - i * 18],
                          x: [(i % 2 === 0 ? -1 : 1) * (i * 8), (i % 2 === 0 ? 1 : -1) * (i * 14)],
                          scale: [0.6, 1.4, 2],
                        }}
                        transition={{
                          duration: 1.8 + i * 0.3,
                          repeat: Infinity,
                          ease: 'easeOut',
                          delay: i * 0.15,
                        }}
                        className="absolute -top-16 h-8 w-8 rounded-full bg-milk-foam/20 blur-md pointer-events-none"
                      />
                    ))}
                  </>
                )}

                {/* 2. The Photorealistic Handcrafted Metallic Lid */}
                <motion.div
                  initial={{ y: -130, rotate: -12, opacity: 0, scale: 0.92 }}
                  animate={
                    phase === 'sealing'
                      ? {
                          y: -36,
                          rotate: 0,
                          x: 0,
                          opacity: 1,
                          scale: 1,
                          transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
                        }
                      : {
                          y: -140,
                          rotate: -18,
                          x: 32,
                          opacity: 1,
                          scale: 1.04,
                          transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] },
                        }
                  }
                  className="absolute z-30 -top-6 w-56 sm:w-68 filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.95)]"
                >
                  <Image
                    src="/images/intro/realistic-lid-clean.png"
                    alt="CREMA Handcrafted Golden Lid"
                    width={855}
                    height={692}
                    priority
                    className="w-full h-auto object-contain select-none pointer-events-none"
                  />

                  {/* 9 Bars Pressure Sealing Pulse & Flare */}
                  {phase === 'sealing' && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: [0, 0.9, 0], scale: [0.95, 1.15, 1.35] }}
                      transition={{ duration: 1.3, repeat: Infinity, ease: 'easeOut' }}
                      className="absolute inset-0 rounded-full border border-golden-caramel/70 blur-xs pointer-events-none"
                    />
                  )}
                </motion.div>

                {/* 3. The Photorealistic Double-Walled Coffee Glass */}
                <div className="relative z-20 top-4 w-60 sm:w-72 filter drop-shadow-[0_25px_50px_rgba(0,0,0,0.95)]">
                  <Image
                    src="/images/intro/realistic-cup-clean.png"
                    alt="CREMA Artisanal Coffee Glass"
                    width={946}
                    height={888}
                    priority
                    className="w-full h-auto object-contain select-none pointer-events-none"
                  />

                  {/* Concentric Golden Crema Flare Reflection on the Brim */}
                  <motion.div
                    animate={{ opacity: [0.3, 0.8, 0.3] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-2 left-1/2 -translate-x-1/2 w-44 h-8 rounded-full bg-golden-caramel/15 blur-md pointer-events-none"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Cinematic Editorial Captions with Subconscious Resonance */}
        <div className="mt-8 max-w-lg min-h-[90px]">
          <AnimatePresence mode="wait">
            {phase === 'vortex' && (
              <motion.div
                key="vortex"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5 }}
              >
                <p className="font-mono text-xs uppercase tracking-[0.35em] text-golden-caramel mb-2">
                  01 • L&apos;Assemblage Primordial
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-milk-foam font-light tracking-wide">
                  Chaque grain de café converge pour donner naissance à l&apos;or liquide.
                </h2>
              </motion.div>
            )}

            {phase === 'sealing' && (
              <motion.div
                key="sealing"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5 }}
              >
                <p className="font-mono text-xs uppercase tracking-[0.35em] text-golden-caramel mb-2">
                  02 • La Pression des 9 Bars
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-milk-foam font-light tracking-wide">
                  Le couvercle scelle l&apos;arôme. Le temps et la chaleur opèrent.
                </h2>
              </motion.div>
            )}

            {phase === 'opening' && (
              <motion.div
                key="opening"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5 }}
              >
                <p className="font-mono text-xs uppercase tracking-[0.35em] text-golden-caramel mb-2">
                  03 • L&apos;Éveil des Sens
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl text-milk-foam font-light tracking-wide italic">
                  &ldquo;Every Drop Tells a Story.&rdquo;
                </h2>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Progress Timeline Conduit */}
        <div className="mt-6 flex flex-col items-center gap-2">
          <div className="w-56 h-1 rounded-full bg-roasted-coffee/50 overflow-hidden border border-roasted-coffee">
            <motion.div
              className="h-full bg-gradient-to-r from-burnt-caramel via-golden-caramel to-milk-foam"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-warm-crema/60">
            Immersion Sensorielle • {progress}%
          </span>
        </div>
      </div>
    </div>
  );
}
