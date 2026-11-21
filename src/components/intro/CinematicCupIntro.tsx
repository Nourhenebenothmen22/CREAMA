'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { Sparkles, ChevronRight, Play } from 'lucide-react';

interface CinematicCupIntroProps {
  onComplete?: () => void;
}

export default function CinematicCupIntro({ onComplete }: CinematicCupIntroProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimating, setIsAnimating] = useState(true);
  const [currentStep, setCurrentStep] = useState<string>('Preparation');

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
  const brandRevealRef = useRef<HTMLDivElement>(null);
  const skipButtonRef = useRef<HTMLButtonElement>(null);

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
      osc.frequency.setValueAtTime(432, ctx.currentTime); // Warm harmonic frequency
      osc.frequency.exponentialRampToValueAtTime(216, ctx.currentTime + 1.2);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 1.2);

      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.4);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 1.5);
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
        scale: 1.03,
        duration: 0.9,
        ease: 'power3.inOut',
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

  // Check initial visibility state on mount
  useEffect(() => {
    // Respect user's motion preferences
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

  // Main GSAP Animation Sequence
  useEffect(() => {
    if (!isVisible || !isAnimating) return;

    // Responsive horizontal separation offset
    const isMobile = window.innerWidth < 768;
    const separationDistance = isMobile ? 85 : 155;

    // Set initial GSAP states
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
    gsap.set(riftGlowRef.current, { opacity: 0.9, scaleX: 1 });
    gsap.set(seamGlowRef.current, { opacity: 0.8, strokeWidth: 2.5 });
    gsap.set(impactFlashRef.current, { opacity: 0, scale: 0.9 });
    gsap.set(unitedCupRef.current, { opacity: 0 });
    gsap.set(espressoLiquidRef.current, { scaleY: 0, transformOrigin: 'bottom' });
    gsap.set(cremaLayerRef.current, { scale: 0, opacity: 0, rotation: -20 });
    gsap.set(brandRevealRef.current, { opacity: 0, y: 25 });

    // Build the Master Timeline
    const tl = gsap.timeline({
      onComplete: () => {
        // Subtle delay before auto-transitioning into hero
        gsap.delayedCall(1.6, dismissIntro);
      },
    });
    timelineRef.current = tl;

    // Step 1: Initial suspense and atmospheric rift pulse (0s -> 0.8s)
    tl.to(
      riftGlowRef.current,
      {
        opacity: 1,
        duration: 0.8,
        ease: 'power2.inOut',
      },
      0
    );

    // Step 2 & 3 & 4: Left & Right halves glide symmetrically to center (0.8s -> 3.0s)
    tl.add(() => setCurrentStep('Convergence'), 0.8);

    tl.to(
      leftHalfRef.current,
      {
        x: 0,
        rotation: 0,
        duration: 2.2,
        ease: 'power3.inOut',
      },
      0.8
    );

    tl.to(
      rightHalfRef.current,
      {
        x: 0,
        rotation: 0,
        duration: 2.2,
        ease: 'power3.inOut',
      },
      0.8
    );

    // Rift compresses and intensifies as gap closes
    tl.to(
      riftGlowRef.current,
      {
        scaleX: 0.15,
        opacity: 1.5,
        duration: 1.8,
        ease: 'power2.in',
      },
      0.8
    );

    // Step 5: Reunion & Golden Fusion Moment at 3.0s
    tl.add(() => {
      setCurrentStep('Reconnection');
      playHarmonicPulse();
    }, 3.0);

    // Immediate contact flash & golden kintsugi burst
    tl.to(
      impactFlashRef.current,
      {
        opacity: 0.95,
        scale: 1.15,
        duration: 0.18,
        ease: 'power2.out',
      },
      3.0
    );
    tl.to(
      impactFlashRef.current,
      {
        opacity: 0,
        scale: 1.3,
        duration: 0.5,
        ease: 'power2.inOut',
      },
      3.18
    );

    // Golden seam flare along the organic fracture
    tl.to(
      seamGlowRef.current,
      {
        opacity: 1,
        strokeWidth: 4.5,
        duration: 0.25,
        ease: 'power1.out',
      },
      3.0
    );

    // Micro camera settle impact
    tl.to(
      stageRef.current,
      {
        scale: 1.012,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut',
      },
      3.02
    );

    // Step 6: Progressive disappearance of separation line into seamless ceramic (3.3s -> 4.4s)
    tl.add(() => setCurrentStep('Harmonisation'), 3.3);

    tl.to(
      seamGlowRef.current,
      {
        opacity: 0,
        strokeWidth: 1,
        filter: 'blur(6px)',
        duration: 1.2,
        ease: 'power2.inOut',
      },
      3.3
    );

    tl.to(
      riftGlowRef.current,
      {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
      },
      3.2
    );

    // Smoothly reveal the unified seamless ceramic vessel
    tl.to(
      unitedCupRef.current,
      {
        opacity: 1,
        duration: 0.9,
        ease: 'power2.inOut',
      },
      3.4
    );

    // Step 7: Espresso gradually fills the cup (4.1s -> 5.2s)
    tl.add(() => setCurrentStep('Infusion Espresso'), 4.1);

    tl.to(
      espressoLiquidRef.current,
      {
        scaleY: 1,
        duration: 1.3,
        ease: 'power2.out',
      },
      4.1
    );

    // Step 8: Realistic Crema layer forms & blooms across the surface (4.8s -> 6.2s)
    tl.add(() => setCurrentStep('Naissance de la Crema'), 4.8);

    tl.to(
      cremaLayerRef.current,
      {
        scale: 1,
        opacity: 1,
        rotation: 0,
        duration: 1.5,
        ease: 'power2.out',
      },
      4.8
    );

    // Step 9: Delicate steam starts rising naturally (triggered at 5.5s via canvas)
    tl.add(() => {
      setCurrentStep('Aura & Vapeur');
    }, 5.5);

    // Step 10: Reveal CREMA luxury brand logo & typography (5.8s -> 7.2s)
    tl.add(() => setCurrentStep('CREMA'), 5.8);

    tl.to(
      brandRevealRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
      },
      5.8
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

    // Steam particle definition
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
    const maxParticles = 38;

    const createParticle = (): SteamParticle => {
      // Cup rim opening center in stage percentage: cx=50%, cy=36.5%
      const originX = width * 0.5 + (Math.random() - 0.5) * (width * 0.22);
      const originY = height * 0.36 + (Math.random() - 0.5) * (height * 0.05);

      return {
        x: originX,
        y: originY,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -(0.55 + Math.random() * 0.65), // Gentle upward drift
        radius: 6 + Math.random() * 8,
        maxRadius: 28 + Math.random() * 22,
        alpha: 0,
        maxAlpha: 0.18 + Math.random() * 0.16,
        life: 0,
        maxLife: 100 + Math.random() * 60,
        oscillationSpeed: 0.02 + Math.random() * 0.02,
        oscillationOffset: Math.random() * Math.PI * 2,
      };
    };

    let frame = 0;
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      frame++;

      // Gradually spawn particles after Step 8
      if (particles.length < maxParticles && frame % 4 === 0) {
        particles.push(createParticle());
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;

        // Curving sine-wave turbulence mimicking soft warm air convection
        p.x += p.vx + Math.sin(frame * p.oscillationSpeed + p.oscillationOffset) * 0.45;
        p.y += p.vy;

        // Smooth growth as steam expands
        const progress = p.life / p.maxLife;
        p.radius += (p.maxRadius - p.radius) * 0.015;

        // Soft alpha bell curve (fade in, linger, gentle dissipation)
        if (progress < 0.25) {
          p.alpha = (progress / 0.25) * p.maxAlpha;
        } else if (progress > 0.6) {
          p.alpha = ((1 - progress) / 0.4) * p.maxAlpha;
        }

        // Draw soft volumetric radial puff
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, Math.max(1, p.radius));
        // Soft warm crema & milk foam tint
        grad.addColorStop(0, `rgba(238, 221, 183, ${Math.max(0, p.alpha)})`);
        grad.addColorStop(0.5, `rgba(223, 187, 135, ${Math.max(0, p.alpha * 0.45)})`);
        grad.addColorStop(1, 'rgba(238, 221, 183, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(1, p.radius), 0, Math.PI * 2);
        ctx.fill();

        // Respawn particle at cycle completion
        if (p.life >= p.maxLife || p.y < height * 0.08) {
          particles[i] = createParticle();
        }
      }

      steamAnimIdRef.current = requestAnimationFrame(render);
    };

    // Delay particle simulation until fusion completes
    const startTimeout = setTimeout(() => {
      steamAnimIdRef.current = requestAnimationFrame(render);
    }, 4500);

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
      role="dialog"
      aria-modal="true"
      aria-label="Introduction Cinématique CREMA"
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso text-milk-foam select-none overflow-hidden"
    >
      {/* Background Atmosphere: Deep Espresso & Subtle Procedural Film Grain */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[600px] bg-golden-caramel/10 blur-[160px] rounded-full" />
        <div className="absolute bottom-10 left-10 w-[450px] h-[350px] bg-roasted-coffee/25 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-espresso/60 to-espresso pointer-events-none" />
      </div>

      {/* Top Header Controls: Elegant Skip Button & Brand Indicator */}
      <div className="absolute top-6 left-6 right-6 z-40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-golden-caramel animate-ping" />
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-warm-crema/80">
            CREMA • {currentStep}
          </p>
        </div>

        <button
          ref={skipButtonRef}
          onClick={dismissIntro}
          className="group flex items-center gap-2 rounded-full border border-golden-caramel/40 bg-chocolate/60 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-warm-crema hover:text-milk-foam hover:border-golden-caramel transition-all duration-300 backdrop-blur-md shadow-[0_4px_20px_rgba(0,0,0,0.5)] focus:outline-none focus:ring-1 focus:ring-golden-caramel"
          data-magnetic="true"
        >
          <span>Passer l&apos;intro</span>
          <ChevronRight className="h-3 w-3 text-golden-caramel group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Central Cinematic Stage (16:9 Aspect Ratio Container) */}
      <div
        ref={stageRef}
        className="relative w-full max-w-5xl aspect-[16/9] mx-4 sm:mx-8 shadow-[0_25px_80px_rgba(0,0,0,0.9)] rounded-2xl overflow-hidden border border-roasted-coffee/30 bg-espresso/90"
      >
        {/* Base Background Plate: Cinematic Counter & Warm Studio Ambience */}
        <div className="absolute inset-0 pointer-events-none">
          <Image
            src="/images/scenes/cinematic-bg.jpg"
            alt="Cinematic luxury table background"
            fill
            priority
            draggable={false}
            className="object-cover object-center filter brightness-95 contrast-105 pointer-events-none"
          />
          {/* Subtle gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-espresso/60" />
        </div>

        {/* Central Vertical Luminous Rift (Behind the two separated halves) */}
        <div
          ref={riftGlowRef}
          className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-32 sm:w-48 pointer-events-none z-10 flex items-center justify-center"
        >
          {/* Vertical golden energy beam */}
          <div className="w-full h-full bg-gradient-to-r from-transparent via-golden-caramel/40 to-transparent blur-xl" />
          {/* Radiant vertical core */}
          <div className="absolute inset-y-12 w-3 sm:w-6 bg-gradient-to-b from-transparent via-milk-foam/80 to-transparent blur-sm" />
          {/* Amber floating sparks in the rift */}
          <div className="absolute inset-0 flex flex-col items-center justify-around opacity-75">
            <span className="h-1.5 w-1.5 rounded-full bg-milk-foam shadow-[0_0_12px_#EEDDB7] animate-pulse" />
            <span className="h-2 w-2 rounded-full bg-golden-caramel shadow-[0_0_14px_#CC975E] animate-ping" />
            <span className="h-1 w-1 rounded-full bg-warm-crema shadow-[0_0_8px_#DFBB87] animate-pulse" />
          </div>
        </div>

        {/* Left Ceramic Half (Includes left half of the cup, handle, saucer and organic jagged fracture) */}
        <div
          ref={leftHalfRef}
          className="absolute inset-0 z-20 pointer-events-none will-change-transform"
        >
          <div className="relative w-full h-full filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]">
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

        {/* Right Ceramic Half (Includes right half of the cup, handle, saucer and organic jagged fracture) */}
        <div
          ref={rightHalfRef}
          className="absolute inset-0 z-20 pointer-events-none will-change-transform"
        >
          <div className="relative w-full h-full filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]">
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
          <div className="w-72 h-72 rounded-full bg-gradient-radial from-milk-foam via-golden-caramel/60 to-transparent blur-2xl" />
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
        {/* Mathematically aligned to cup opening: center x=50%, y=36.5%, w=33.6%, h=9.2% */}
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
            {/* Liquid surface meniscus specular highlight */}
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
            {/* Soft inner radial shadow around cup rim */}
            <div className="absolute inset-0 rounded-[50%] shadow-[inset_0_2px_6px_rgba(0,0,0,0.85)]" />
          </div>
        </div>

        {/* Rising Delicate Steam Canvas */}
        <canvas
          ref={steamCanvasRef}
          className="absolute inset-0 z-35 pointer-events-none w-full h-full mix-blend-screen"
        />

        {/* Brand Reveal Overlay (Step 10: Editorial Monogram & Tagline) */}
        <div
          ref={brandRevealRef}
          className="absolute inset-x-0 bottom-6 sm:bottom-10 z-40 flex flex-col items-center justify-center text-center px-4 pointer-events-none"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-golden-caramel/30 bg-chocolate/70 px-3.5 py-1 text-[10px] font-mono tracking-widest text-golden-caramel backdrop-blur-md mb-3 shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
            <Sparkles className="h-3 w-3" />
            <span>CHAQUE GOUTTE RACONTE UNE HISTOIRE</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl tracking-[0.25em] font-normal text-milk-foam drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
            CREMA
          </h1>

          <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.3em] text-warm-crema/90 mt-2">
            The Art of Coffee • Est. 2026
          </p>

          <button
            onClick={dismissIntro}
            className="pointer-events-auto mt-5 inline-flex items-center gap-2 rounded-full border border-golden-caramel/60 bg-gradient-to-r from-burnt-caramel/80 to-golden-caramel/90 px-6 py-2 text-xs font-mono uppercase tracking-[0.2em] text-espresso font-semibold hover:shadow-[0_0_25px_rgba(204,151,94,0.6)] hover:scale-105 transition-all duration-300"
          >
            <span>Entrer dans l&apos;Atelier</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Progress Dots / Narrative Micro-Breadcrumb */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2">
        {['Preparation', 'Convergence', 'Reconnection', 'Harmonisation', 'Infusion Espresso', 'Naissance de la Crema', 'CREMA'].map((step, idx) => (
          <span
            key={idx}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              currentStep === step
                ? 'w-6 bg-golden-caramel shadow-[0_0_8px_#CC975E]'
                : 'w-1.5 bg-roasted-coffee/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
