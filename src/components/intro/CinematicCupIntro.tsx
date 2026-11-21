'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import gsap from 'gsap';

interface CinematicCupIntroProps {
  onComplete?: () => void;
}

export default function CinematicCupIntro({ onComplete }: CinematicCupIntroProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimating, setIsAnimating] = useState(true);

  // DOM Refs
  const overlayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const leftHalfRef = useRef<HTMLDivElement>(null);
  const rightHalfRef = useRef<HTMLDivElement>(null);
  const riftGlowRef = useRef<HTMLDivElement>(null);
  const seamGlowRef = useRef<SVGPathElement>(null);
  const impactFlashRef = useRef<HTMLDivElement>(null);
  const unitedCupRef = useRef<HTMLDivElement>(null);
  const espressoLiquidRef = useRef<HTMLDivElement>(null);
  const cremaLayerRef = useRef<HTMLDivElement>(null);
  const steamCanvasRef = useRef<HTMLCanvasElement>(null);

  // Animation timeline reference
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const steamAnimIdRef = useRef<number | null>(null);

  // Play subtle warm harmonic resonance at contact (Web Audio API)
  const playHarmonicPulse = useCallback(() => {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      if (ctx.state === 'suspended') ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(432, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(216, ctx.currentTime + 1.0);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 1.0);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.1);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 1.2);
    } catch {
      // Audio autoplay policy failsafe
    }
  }, []);

  // Dismiss intro and transition seamlessly to hero
  const dismissIntro = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.kill();
    }
    if (steamAnimIdRef.current) {
      cancelAnimationFrame(steamAnimIdRef.current);
    }

    try {
      sessionStorage.setItem('crema_cinematic_intro_seen', 'true');
    } catch {
      // Storage failsafe
    }

    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        scale: 1.02,
        duration: 0.8,
        ease: 'power2.inOut',
        onComplete: () => {
          setIsVisible(false);
          setIsAnimating(false);
          document.body.style.overflow = '';
          if (onComplete) onComplete();
        },
      });
    } else {
      setIsVisible(false);
      setIsAnimating(false);
      document.body.style.overflow = '';
      if (onComplete) onComplete();
    }
  }, [onComplete]);

  // Listen for replay event
  useEffect(() => {
    const handleReplay = () => {
      try {
        sessionStorage.removeItem('crema_cinematic_intro_seen');
      } catch {
        // Storage failsafe
      }
      setIsVisible(true);
      setIsAnimating(true);
      document.body.style.overflow = 'hidden';
    };

    window.addEventListener('replay-crema-intro', handleReplay);
    return () => window.removeEventListener('replay-crema-intro', handleReplay);
  }, []);

  // Keyboard shortcut (Escape or Space to skip)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ') {
        dismissIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dismissIntro]);

  // Check initial visibility state on mount
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem('crema_cinematic_intro_seen') === 'true';
    } catch {
      alreadySeen = false;
    }

    if (prefersReducedMotion || alreadySeen) {
      setIsVisible(false);
      setIsAnimating(false);
      document.body.style.overflow = '';
      if (onComplete) onComplete();
    } else {
      setIsVisible(true);
      setIsAnimating(true);
      document.body.style.overflow = 'hidden';
    }
  }, [onComplete]);

  // Main GSAP Animation Sequence (Strictly 4 to 5 seconds total, No Container)
  useEffect(() => {
    if (!isVisible || !isAnimating) return;

    // Generous distance across the screen: one coming from the left, one from the right
    const windowWidth = typeof window !== 'undefined' ? window.innerWidth : 1200;
    const isMobile = windowWidth < 768;
    const separationDistance = isMobile
      ? Math.min(windowWidth * 0.35, 140)
      : Math.min(windowWidth * 0.28, 360);

    // Initial GSAP states: Left half on the left, Right half on the right
    gsap.set(leftHalfRef.current, {
      x: -separationDistance,
      rotation: -1.2,
      opacity: 1,
    });
    gsap.set(rightHalfRef.current, {
      x: separationDistance,
      rotation: 1.2,
      opacity: 1,
    });
    gsap.set(riftGlowRef.current, { opacity: 0.95, scaleX: 1 });
    gsap.set(seamGlowRef.current, { opacity: 0.85, strokeWidth: 2.5 });
    gsap.set(impactFlashRef.current, { opacity: 0, scale: 0.9 });
    gsap.set(unitedCupRef.current, { opacity: 0 });
    gsap.set(espressoLiquidRef.current, { scaleY: 0, transformOrigin: 'bottom' });
    gsap.set(cremaLayerRef.current, { scale: 0, opacity: 0, rotation: -15 });

    // Master Timeline: Total 4.5 seconds duration
    const tl = gsap.timeline({
      onComplete: () => {
        dismissIntro();
      },
    });
    timelineRef.current = tl;

    // Phase 1 (0.0s -> 0.3s): Atmospheric presence
    tl.to(
      riftGlowRef.current,
      {
        opacity: 1,
        duration: 0.3,
        ease: 'power2.inOut',
      },
      0
    );

    // Phase 2 (0.3s -> 2.2s): Both halves glide across screen and reunite at center
    // Left half glides in from the left, Right half glides in from the right
    tl.to(
      leftHalfRef.current,
      {
        x: 0,
        rotation: 0,
        duration: 1.9,
        ease: 'power3.inOut',
      },
      0.3
    );

    tl.to(
      rightHalfRef.current,
      {
        x: 0,
        rotation: 0,
        duration: 1.9,
        ease: 'power3.inOut',
      },
      0.3
    );

    // Central rift glow compresses as halves meet
    tl.to(
      riftGlowRef.current,
      {
        scaleX: 0.1,
        opacity: 1.4,
        duration: 1.6,
        ease: 'power2.in',
      },
      0.3
    );

    // Phase 3 (2.2s): Reunion & Golden Fusion Moment
    tl.add(() => {
      playHarmonicPulse();
    }, 2.2);

    // Instantaneous golden kintsugi flash of contact
    tl.to(
      impactFlashRef.current,
      {
        opacity: 0.95,
        scale: 1.15,
        duration: 0.16,
        ease: 'power2.out',
      },
      2.2
    );
    tl.to(
      impactFlashRef.current,
      {
        opacity: 0,
        scale: 1.3,
        duration: 0.45,
        ease: 'power2.inOut',
      },
      2.36
    );

    // Golden seam flare along the organic fracture
    tl.to(
      seamGlowRef.current,
      {
        opacity: 1,
        strokeWidth: 4.5,
        duration: 0.22,
        ease: 'power1.out',
      },
      2.2
    );

    // Micro camera settle impact
    tl.to(
      stageRef.current,
      {
        scale: 1.012,
        duration: 0.08,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut',
      },
      2.22
    );

    // Phase 4 (2.4s -> 3.2s): Seam line melts away into seamless ceramic
    tl.to(
      seamGlowRef.current,
      {
        opacity: 0,
        strokeWidth: 1,
        filter: 'blur(5px)',
        duration: 0.8,
        ease: 'power2.inOut',
      },
      2.4
    );

    tl.to(
      riftGlowRef.current,
      {
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
      },
      2.3
    );

    // Seamless united ceramic cup revealed
    tl.to(
      unitedCupRef.current,
      {
        opacity: 1,
        duration: 0.7,
        ease: 'power2.inOut',
      },
      2.5
    );

    // Phase 5 (2.7s -> 3.6s): Espresso fills & golden crema blooms
    tl.to(
      espressoLiquidRef.current,
      {
        scaleY: 1,
        duration: 0.8,
        ease: 'power2.out',
      },
      2.7
    );

    tl.to(
      cremaLayerRef.current,
      {
        scale: 1,
        opacity: 1,
        rotation: 0,
        duration: 0.9,
        ease: 'power2.out',
      },
      2.9
    );

    // Phase 6 (3.7s -> 4.5s): Camera breath and smooth dissolution into landing page
    tl.to(
      stageRef.current,
      {
        scale: 1.015,
        duration: 0.8,
        ease: 'power1.out',
      },
      3.7
    );

    return () => {
      if (tl) tl.kill();
    };
  }, [isVisible, isAnimating, dismissIntro, playHarmonicPulse]);

  // Delicate Steam Particle Canvas System
  useEffect(() => {
    if (!isVisible) return;
    const canvas = steamCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 1024);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 576);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    interface SteamParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      maxRadius: number;
      alpha: number;
      maxAlpha: number;
      life: number;
      maxLife: number;
      oscillationSpeed: number;
      oscillationOffset: number;
    }

    const particles: SteamParticle[] = [];
    const maxParticles = 30;

    const createParticle = (): SteamParticle => {
      const originX = width * 0.5 + (Math.random() - 0.5) * (width * 0.2);
      const originY = height * 0.36 + (Math.random() - 0.5) * (height * 0.05);

      return {
        x: originX,
        y: originY,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -(0.6 + Math.random() * 0.6),
        radius: 6 + Math.random() * 6,
        maxRadius: 26 + Math.random() * 18,
        alpha: 0,
        maxAlpha: 0.16 + Math.random() * 0.14,
        life: 0,
        maxLife: 80 + Math.random() * 40,
        oscillationSpeed: 0.02 + Math.random() * 0.02,
        oscillationOffset: Math.random() * Math.PI * 2,
      };
    };

    let frame = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      frame++;

      if (particles.length < maxParticles && frame % 4 === 0) {
        particles.push(createParticle());
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;

        p.x += p.vx + Math.sin(frame * p.oscillationSpeed + p.oscillationOffset) * 0.4;
        p.y += p.vy;

        const progress = p.life / p.maxLife;
        p.radius += (p.maxRadius - p.radius) * 0.02;

        if (progress < 0.25) {
          p.alpha = (progress / 0.25) * p.maxAlpha;
        } else if (progress > 0.55) {
          p.alpha = ((1 - progress) / 0.45) * p.maxAlpha;
        }

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, Math.max(1, p.radius));
        grad.addColorStop(0, `rgba(238, 221, 183, ${Math.max(0, p.alpha)})`);
        grad.addColorStop(0.5, `rgba(223, 187, 135, ${Math.max(0, p.alpha * 0.4)})`);
        grad.addColorStop(1, 'rgba(238, 221, 183, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, p.radius), 0, Math.PI * 2);
        ctx.fill();

        if (p.life >= p.maxLife || p.y < height * 0.08) {
          particles[i] = createParticle();
        }
      }

      steamAnimIdRef.current = requestAnimationFrame(render);
    };

    const startTimeout = setTimeout(() => {
      steamAnimIdRef.current = requestAnimationFrame(render);
    }, 2500);

    return () => {
      clearTimeout(startTimeout);
      window.removeEventListener('resize', handleResize);
      if (steamAnimIdRef.current) cancelAnimationFrame(steamAnimIdRef.current);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      ref={overlayRef}
      onClick={dismissIntro}
      role="dialog"
      aria-modal="true"
      aria-label="Introduction Cinématique CREMA"
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso text-milk-foam select-none overflow-hidden cursor-pointer"
    >
      {/* Fullscreen Atmospheric Background (Edge-to-edge, NO CONTAINER) */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/scenes/cinematic-bg.jpg"
          alt="Cinematic luxury table background"
          fill
          priority
          draggable={false}
          className="object-cover object-center filter brightness-95 contrast-105 pointer-events-none"
        />
        {/* Soft radial and vignette lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[650px] bg-golden-caramel/10 blur-[180px] rounded-full" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-espresso/60" />
      </div>

      {/* Central Visual Focus: Direct Cup Stage (NO BOX, NO BORDERS, NO SHADOW CONTAINER) */}
      <div
        ref={stageRef}
        className="relative w-full h-full max-w-[1400px] max-h-[90vh] aspect-[16/9] flex items-center justify-center pointer-events-none"
      >
        {/* Central Vertical Luminous Rift (Between the two separated halves) */}
        <div
          ref={riftGlowRef}
          className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-40 sm:w-64 pointer-events-none z-10 flex items-center justify-center"
        >
          {/* Vertical golden energy beam */}
          <div className="w-full h-full bg-gradient-to-r from-transparent via-golden-caramel/40 to-transparent blur-2xl" />
          {/* Radiant vertical core */}
          <div className="absolute inset-y-12 w-4 sm:w-8 bg-gradient-to-b from-transparent via-milk-foam/80 to-transparent blur-sm" />
          {/* Amber floating sparks in the rift */}
          <div className="absolute inset-0 flex flex-col items-center justify-around opacity-75">
            <span className="h-1.5 w-1.5 rounded-full bg-milk-foam shadow-[0_0_12px_#EEDDB7] animate-pulse" />
            <span className="h-2 w-2 rounded-full bg-golden-caramel shadow-[0_0_14px_#CC975E] animate-ping" />
            <span className="h-1 w-1 rounded-full bg-warm-crema shadow-[0_0_8px_#DFBB87] animate-pulse" />
          </div>
        </div>

        {/* Left Ceramic Half (Comes from the LEFT) */}
        <div
          ref={leftHalfRef}
          className="absolute inset-0 z-20 pointer-events-none will-change-transform"
        >
          <div className="relative w-full h-full filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)]">
            <Image
              src="/images/scenes/cup-left-half.png"
              alt="Artisanal ceramic cup left half"
              fill
              priority
              draggable={false}
              className="object-contain object-center pointer-events-none"
            />
          </div>
        </div>

        {/* Right Ceramic Half (Comes from the RIGHT) */}
        <div
          ref={rightHalfRef}
          className="absolute inset-0 z-20 pointer-events-none will-change-transform"
        >
          <div className="relative w-full h-full filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)]">
            <Image
              src="/images/scenes/cup-right-half.png"
              alt="Artisanal ceramic cup right half"
              fill
              priority
              draggable={false}
              className="object-contain object-center pointer-events-none"
            />
          </div>
        </div>

        {/* Organic Fracture Seam SVG (Kintsugi Gold Welding Line along the exact irregular crack) */}
        <svg
          className="absolute inset-0 w-full h-full z-25 pointer-events-none"
          viewBox="0 0 1024 576"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="kintsugiGold" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#DFBB87" />
              <stop offset="25%" stopColor="#CC975E" />
              <stop offset="50%" stopColor="#EEDDB7" />
              <stop offset="75%" stopColor="#CC975E" />
              <stop offset="100%" stopColor="#B16E3B" />
            </linearGradient>
            <filter id="goldGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            ref={seamGlowRef}
            d="M 546 180 L 480 186 L 483 192 L 549 198 L 548 204 L 484 210 L 488 216 L 548 222 L 542 228 L 544 234 L 545 240 L 548 246 L 545 252 L 543 258 L 539 264 L 536 270 L 532 276 L 527 282 L 529 288 L 531 294 L 506 300 L 501 306 L 502 312 L 506 318 L 542 324 L 540 330 L 538 336 L 536 342 L 495 348 L 532 354 L 529 360 L 492 366 L 503 372 L 527 378 L 532 384 L 523 390 L 531 396 L 519 402 L 510 408 L 513 414 L 527 420 L 513 426 L 529 432 L 508 438 L 518 444 L 510 450"
            fill="none"
            stroke="url(#kintsugiGold)"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#goldGlow)"
          />
        </svg>

        {/* Contact Impact Energy Flash (Instantaneous pulse when halves reunite) */}
        <div
          ref={impactFlashRef}
          className="absolute inset-0 z-28 pointer-events-none flex items-center justify-center"
        >
          <div className="w-80 h-80 rounded-full bg-gradient-radial from-milk-foam via-golden-caramel/60 to-transparent blur-2xl" />
        </div>

        {/* Seamless United Cup Overlay (Seamless ceramic wall revealed as seam dissolves) */}
        <div
          ref={unitedCupRef}
          className="absolute inset-0 z-30 pointer-events-none will-change-opacity"
        >
          <Image
            src="/images/scenes/united-cup-closed.jpg"
            alt="Seamless united ceramic espresso cup"
            fill
            draggable={false}
            className="object-contain object-center pointer-events-none"
          />
        </div>

        {/* Cup Opening Viewport: Authentic Espresso Filling & Golden Crema Bloom */}
        <div
          className="absolute z-32 pointer-events-none overflow-hidden rounded-[50%]"
          style={{
            left: '33.2%',
            top: '32.1%',
            width: '33.6%',
            height: '9.2%',
            transform: 'translateZ(0)',
          }}
        >
          {/* Base interior shadow */}
          <div className="absolute inset-0 bg-espresso" />

          {/* Liquid Espresso Filling Layer (Rises from bottom to rim) */}
          <div
            ref={espressoLiquidRef}
            className="absolute inset-0 bg-gradient-to-t from-espresso via-chocolate to-roasted-coffee origin-bottom"
          >
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-golden-caramel/60 to-transparent blur-[1px]" />
          </div>

          {/* Velvety Golden Crema Swirl Layer (Blooms and expands outwards across the espresso) */}
          <div
            ref={cremaLayerRef}
            className="absolute inset-0 rounded-[50%] overflow-hidden pointer-events-none"
          >
            <Image
              src="/images/scenes/crema-swirl-surface.jpg"
              alt="Velvety golden crema swirl"
              fill
              draggable={false}
              className="object-cover object-center filter saturate-110 contrast-105"
            />
            <div className="absolute inset-0 rounded-[50%] shadow-[inset_0_2px_6px_rgba(0,0,0,0.85)]" />
          </div>
        </div>

        {/* Rising Delicate Steam Canvas */}
        <canvas
          ref={steamCanvasRef}
          className="absolute inset-0 z-35 pointer-events-none w-full h-full mix-blend-screen"
        />
      </div>
    </div>
  );
}
