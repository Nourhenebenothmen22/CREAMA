'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { Volume2, VolumeX } from 'lucide-react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

export default function CinematicIntro() {
  const [isVisible, setIsVisible] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // References for animated DOM elements
  const dropRef = useRef<SVGSVGElement | null>(null);
  const flashRef = useRef<HTMLDivElement | null>(null);
  const ripplesGroupRef = useRef<SVGGElement | null>(null);
  const logoTextRef = useRef<HTMLDivElement | null>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const taglineRef = useRef<HTMLParagraphElement | null>(null);
  const signatureRingRef = useRef<SVGCircleElement | null>(null);
  const miniDropRef = useRef<SVGCircleElement | null>(null);
  const miniRippleRef = useRef<SVGCircleElement | null>(null);
  const gleamRef = useRef<HTMLDivElement | null>(null);
  const steamRef = useRef<HTMLDivElement | null>(null);
  const exitCurtainRef = useRef<HTMLDivElement | null>(null);

  // Particle simulation state
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  // Audio synthesis helper using Web Audio API
  const playProceduralSound = useCallback((type: 'drop' | 'impact' | 'shimmer' | 'mini-drop' | 'transition') => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const now = ctx.currentTime;

      if (type === 'drop') {
        // Soft atmospheric tone descending with silky filtered noise
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(420, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 1.05);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.045, now + 0.3);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 1.05);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.1);
      } else if (type === 'impact') {
        // Deep acoustic resonance + crystal harmonic
        const subOsc = ctx.createOscillator();
        const subGain = ctx.createGain();
        subOsc.type = 'triangle';
        subOsc.frequency.setValueAtTime(110, now);
        subOsc.frequency.exponentialRampToValueAtTime(42, now + 0.6);

        subGain.gain.setValueAtTime(0.18, now);
        subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

        subOsc.connect(subGain);
        subGain.connect(ctx.destination);
        subOsc.start(now);
        subOsc.stop(now + 0.65);

        // Warm harmonic snap
        const clickOsc = ctx.createOscillator();
        const clickGain = ctx.createGain();
        clickOsc.type = 'sine';
        clickOsc.frequency.setValueAtTime(850, now);
        clickOsc.frequency.exponentialRampToValueAtTime(220, now + 0.2);

        clickGain.gain.setValueAtTime(0.06, now);
        clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

        clickOsc.connect(clickGain);
        clickGain.connect(ctx.destination);
        clickOsc.start(now);
        clickOsc.stop(now + 0.25);
      } else if (type === 'shimmer') {
        // Delicate harmonic shimmer chime
        [1046.5, 1318.5, 1567.98, 2093].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);

          gain.gain.setValueAtTime(0.001, now + idx * 0.08);
          gain.gain.linearRampToValueAtTime(0.02, now + idx * 0.08 + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.8);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 0.85);
        });
      } else if (type === 'mini-drop') {
        // High delicate drip
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1200, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.15);

        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === 'transition') {
        // Soft warm ambient release
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 1.2);

        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 1.25);
      }
    } catch {
      // Audio context policy fallback
    }
  }, [soundEnabled]);

  // Complete / Skip handler
  const handleComplete = useCallback(() => {
    if (timelineRef.current) {
      timelineRef.current.kill();
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      try {
        audioCtxRef.current.close();
      } catch {
        // Ignore
      }
    }
    document.body.style.overflow = '';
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

  // Particle canvas animation loop (spawns 120 particles at impact)
  const triggerParticles = useCallback((cx: number, cy: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const particles: Particle[] = [];
    const colors = ['#FFF3D6', '#EEDDB7', '#DFBB87', '#CC975E', '#7E3A1A'];

    for (let i = 0; i < 110; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4.5 + 1.2;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.5,
        size: Math.random() * 2.4 + 0.8,
        alpha: Math.random() * 0.9 + 0.1,
        decay: Math.random() * 0.015 + 0.008,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    particlesRef.current = particles;

    const render = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let aliveCount = 0;
      for (const p of particlesRef.current) {
        if (p.alpha <= 0) continue;
        aliveCount++;

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04; // Gentle gravity
        p.vx *= 0.985;
        p.alpha -= p.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 6;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (aliveCount > 0) {
        animationFrameRef.current = requestAnimationFrame(render);
      }
    };

    render();
  }, []);

  // GSAP 5-Act Master Timeline
  useEffect(() => {
    // Respect user's reduced-motion preference
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      handleComplete();
      return;
    }

    // Set canvas dimensions
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;

    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      onComplete: () => {
        handleComplete();
      },
    });

    timelineRef.current = tl;

    // =========================================================================
    // ACT 1: LA DESCENTE GRAVITAIRE AU RALENTI (0.0s – 1.1s)
    // =========================================================================
    tl.add(() => {
      playProceduralSound('drop');
    }, 0.0);

    tl.fromTo(
      dropRef.current,
      {
        y: -190,
        scaleY: 1.4,
        scaleX: 0.75,
        opacity: 0,
      },
      {
        y: 0,
        scaleY: 1.15,
        scaleX: 0.9,
        opacity: 1,
        duration: 1.05,
        ease: 'power2.in', // Realistic gravitational acceleration
      },
      0.05
    );

    // =========================================================================
    // ACT 2: L'IMPACT & L'ONDE DE CHOC DORÉE (1.1s – 2.2s)
    // =========================================================================
    tl.add(() => {
      playProceduralSound('impact');
      triggerParticles(cx, cy);
    }, 1.1);

    // Impact squash of droplet
    tl.to(
      dropRef.current,
      {
        scaleY: 0.25,
        scaleX: 1.9,
        opacity: 0,
        duration: 0.15,
        ease: 'power3.out',
      },
      1.1
    );

    // Brilliant golden flash illumination
    tl.fromTo(
      flashRef.current,
      { scale: 0.2, opacity: 0 },
      {
        scale: 1.6,
        opacity: 0.9,
        duration: 0.2,
        ease: 'power2.out',
      },
      1.1
    );
    tl.to(
      flashRef.current,
      {
        scale: 2.4,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.in',
      },
      1.3
    );

    // Three concentric golden ripples expanding with realistic damping
    if (ripplesGroupRef.current) {
      const ripples = ripplesGroupRef.current.querySelectorAll('.ripple-ring');
      ripples.forEach((ring, index) => {
        const delay = 1.12 + index * 0.14;
        const targetRadius = 140 + index * 110;
        tl.fromTo(
          ring,
          {
            attr: { r: 0 },
            opacity: 0.9 - index * 0.15,
            strokeWidth: 3 - index * 0.5,
          },
          {
            attr: { r: targetRadius },
            opacity: 0,
            strokeWidth: 0.4,
            duration: 1.8,
            ease: 'power2.out',
          },
          delay
        );
      });
    }

    // =========================================================================
    // ACT 3: L'ÉMERGENCE TYPOGRAPHIQUE (1.5s – 2.8s)
    // =========================================================================
    tl.add(() => {
      playProceduralSound('shimmer');
    }, 1.55);

    // Letters C • R • E • M • A liquid-to-metal emergence
    const validLetters = lettersRef.current.filter(Boolean);
    if (validLetters.length > 0) {
      tl.fromTo(
        validLetters,
        {
          y: 28,
          opacity: 0,
          filter: 'blur(10px) brightness(1.8)',
          scale: 0.9,
        },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px) brightness(1)',
          scale: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
        },
        1.55
      );
    }

    // Tagline underneath
    tl.fromTo(
      taglineRef.current,
      { opacity: 0, y: 14, letterSpacing: '0.15em' },
      {
        opacity: 0.85,
        y: 0,
        letterSpacing: '0.22em',
        duration: 0.9,
        ease: 'power2.out',
      },
      1.95
    );

    // =========================================================================
    // ACT 4: LA SIGNATURE CREMA (2.8s – 3.7s)
    // =========================================================================
    // 4.1 Thin luminous espresso ring draws itself around the logo
    if (signatureRingRef.current) {
      const ringLength = 2 * Math.PI * 135;
      tl.fromTo(
        signatureRingRef.current,
        {
          strokeDasharray: ringLength,
          strokeDashoffset: ringLength,
          opacity: 0,
          rotate: -90,
        },
        {
          strokeDashoffset: 0,
          opacity: 1,
          rotate: 0,
          duration: 0.85,
          ease: 'power2.inOut',
        },
        2.75
      );
    }

    // 4.2 Delicate coffee steam rises behind typography
    tl.fromTo(
      steamRef.current,
      { opacity: 0, y: 20 },
      { opacity: 0.45, y: -25, duration: 1.1, ease: 'sine.out' },
      2.8
    );

    // 4.3 Small golden droplet condenses under letter A
    tl.fromTo(
      miniDropRef.current,
      { scale: 0, opacity: 0, y: 0 },
      { scale: 1, opacity: 1, y: 0, duration: 0.25, ease: 'back.out(1.5)' },
      2.9
    );

    // Mini drop falls
    tl.to(
      miniDropRef.current,
      {
        y: 42,
        opacity: 0,
        duration: 0.35,
        ease: 'power2.in',
      },
      3.15
    );

    // Mini drop impact on ring
    tl.add(() => {
      playProceduralSound('mini-drop');
    }, 3.5);

    // Miniature secondary ripple
    if (miniRippleRef.current) {
      tl.fromTo(
        miniRippleRef.current,
        { attr: { r: 0 }, opacity: 0.9 },
        {
          attr: { r: 24 },
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
        },
        3.5
      );
    }

    // 4.4 Final diagonal light gleam across the CREMA typography
    tl.fromTo(
      gleamRef.current,
      { x: '-120%', opacity: 0 },
      {
        x: '220%',
        opacity: 0.6,
        duration: 0.7,
        ease: 'power2.inOut',
      },
      3.35
    );

    // =========================================================================
    // ACT 5: LA TRANSITION CINÉMATIQUE VERS LE SITE (3.7s – 5.0s)
    // =========================================================================
    tl.add(() => {
      playProceduralSound('transition');
    }, 3.7);

    // The circular espresso ring expands beyond screen into the hero
    if (signatureRingRef.current) {
      tl.to(
        signatureRingRef.current,
        {
          scale: 18,
          opacity: 0,
          strokeWidth: 0.15,
          transformOrigin: 'center center',
          duration: 1.25,
          ease: 'power3.inOut',
        },
        3.7
      );
    }

    // Logo & tagline gracefully fade upward
    tl.to(
      logoTextRef.current,
      {
        opacity: 0,
        y: -18,
        filter: 'blur(6px)',
        duration: 0.8,
        ease: 'power2.in',
      },
      3.8
    );

    // Ambient dark curtain dissolves seamlessly into the website hero
    tl.to(
      exitCurtainRef.current,
      {
        opacity: 0,
        duration: 1.05,
        ease: 'power2.inOut',
      },
      3.95
    );

    return () => {
      tl.kill();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [handleComplete, playProceduralSound, triggerParticles]);

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#0C0403] text-milk-foam select-none overflow-hidden cursor-pointer"
      onClick={handleComplete}
      role="dialog"
      aria-label="Cinematic thermal drop coffee introduction"
    >
      {/* 5.1 The Dissolving Dark Backdrop Layer */}
      <div
        ref={exitCurtainRef}
        className="absolute inset-0 bg-gradient-to-b from-[#0A0302] via-[#0E0504] to-[#120705] pointer-events-none"
      >
        {/* Soft living amber glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[950px] h-[700px] sm:h-[950px] bg-[radial-gradient(circle,rgba(204,151,94,0.18)_0%,rgba(12,4,3,0)_70%)] blur-[130px] rounded-full pointer-events-none" />
      </div>

      {/* 5.2 Particle Canvas for Shockwave & Thermal Ember Physics */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-20"
      />

      {/* Top Bar: Minimalist Roastery Eyebrow & Controls */}
      <div className="relative z-30 w-full max-w-6xl mx-auto px-6 pt-7 sm:pt-10 flex items-center justify-between font-mono text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-golden-caramel/70 pointer-events-auto">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-pulse" />
          <span>CREMA ATELIER • 9.2 BAR THERMAL SYNC</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Sound Toggle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setSoundEnabled(!soundEnabled);
            }}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-golden-caramel/30 bg-chocolate/40 text-warm-crema/70 hover:text-golden-caramel hover:border-golden-caramel/60 transition-colors backdrop-blur-md"
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>

          {/* Skip Button */}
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
        </div>
      </div>

      {/* ================================================================= */}
      {/* MAIN VISUAL THEATER: DROPLET, SHOCKWAVE, STEAM & LOGO             */}
      {/* ================================================================= */}
      <div className="relative z-30 flex flex-col items-center justify-center my-auto w-full max-w-3xl">
        {/* Stage Wrapper */}
        <div className="relative w-80 h-80 sm:w-96 sm:h-96 flex items-center justify-center">
          {/* 1. Act 1 Droplet (SVG) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
            <svg
              ref={dropRef}
              width="32"
              height="46"
              viewBox="0 0 32 46"
              fill="none"
              className="drop-shadow-[0_4px_20px_rgba(204,151,94,0.6)]"
            >
              <defs>
                <linearGradient id="viscousCrema" x1="16" y1="0" x2="16" y2="46" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FFF5E1" />
                  <stop offset="25%" stopColor="#DFBB87" />
                  <stop offset="70%" stopColor="#CC975E" />
                  <stop offset="100%" stopColor="#7E3A1A" />
                </linearGradient>
                <radialGradient id="dropletSheen" cx="35%" cy="30%" r="45%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </radialGradient>
              </defs>
              {/* Organic Teardrop Viscosity */}
              <path
                d="M16 0C16 0 0 20 0 31C0 39.284 7.163 46 16 46C24.837 46 32 39.284 32 31C32 20 16 0 16 0Z"
                fill="url(#viscousCrema)"
              />
              {/* Surface Reflection Distortion */}
              <ellipse cx="11" cy="26" rx="4.5" ry="7" fill="url(#dropletSheen)" />
            </svg>
          </div>

          {/* 2. Act 2 Radiant Golden Flash */}
          <div
            ref={flashRef}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full bg-gradient-to-r from-[#FFF5E1] via-[#DFBB87] to-[#CC975E] blur-[18px] opacity-0 pointer-events-none z-10"
          />

          {/* 3. Act 2 & Act 4 Vector Geometry (Ripples, Signature Ring & Mini-Drop) */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
            viewBox="0 0 380 380"
          >
            <defs>
              <linearGradient id="ringGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#DFBB87" />
                <stop offset="50%" stopColor="#FFF5E1" />
                <stop offset="100%" stopColor="#CC975E" />
              </linearGradient>
            </defs>

            {/* Act 2: Concentric Golden Shockwave Ripples */}
            <g ref={ripplesGroupRef}>
              <circle
                className="ripple-ring"
                cx="190"
                cy="190"
                r="0"
                fill="none"
                stroke="#DFBB87"
                strokeWidth="3"
                opacity="0"
              />
              <circle
                className="ripple-ring"
                cx="190"
                cy="190"
                r="0"
                fill="none"
                stroke="#CC975E"
                strokeWidth="2.5"
                opacity="0"
              />
              <circle
                className="ripple-ring"
                cx="190"
                cy="190"
                r="0"
                fill="none"
                stroke="#EEDDB7"
                strokeWidth="2"
                opacity="0"
              />
            </g>

            {/* Act 4: Signature Luminous Espresso Ring around Logo */}
            <circle
              ref={signatureRingRef}
              cx="190"
              cy="190"
              r="135"
              fill="none"
              stroke="url(#ringGoldGrad)"
              strokeWidth="1.2"
              opacity="0"
              className="drop-shadow-[0_0_12px_rgba(204,151,94,0.5)]"
            />

            {/* Act 4: Mini Golden Droplet under letter A (approx at cx 238, cy 212) */}
            <circle
              ref={miniDropRef}
              cx="238"
              cy="214"
              r="2.5"
              fill="#FFF5E1"
              opacity="0"
              className="drop-shadow-[0_0_6px_#DFBB87]"
            />

            {/* Act 4: Miniature secondary ripple beneath logo at rim (cx 238, cy 256) */}
            <circle
              ref={miniRippleRef}
              cx="238"
              cy="256"
              r="0"
              fill="none"
              stroke="#DFBB87"
              strokeWidth="0.8"
              opacity="0"
            />
          </svg>

          {/* 4. Act 4 Delicate Coffee Steam Layer behind Typography */}
          <div
            ref={steamRef}
            className="absolute inset-0 pointer-events-none opacity-0 z-0 flex items-center justify-center"
          >
            <div className="w-48 h-36 bg-gradient-to-t from-transparent via-golden-caramel/15 to-transparent blur-[25px] rounded-full" />
          </div>

          {/* 5. Act 3 The Grand Typographic Emergence */}
          <div
            ref={logoTextRef}
            className="relative z-30 flex flex-col items-center justify-center text-center px-4"
          >
            {/* The Logo with Light Gleam Shimmer */}
            <div className="relative overflow-hidden py-2 px-4 mb-2">
              <div className="flex items-center justify-center gap-2 sm:gap-4">
                {'CREMA'.split('').map((char, index) => (
                  <span
                    key={index}
                    ref={(el) => {
                      lettersRef.current[index] = el;
                    }}
                    className="font-serif text-5xl sm:text-7xl md:text-8xl font-normal tracking-[0.25em] bg-gradient-to-b from-[#FFF5E1] via-[#EEDDB7] to-[#CC975E] bg-clip-text text-transparent opacity-0 drop-shadow-[0_4px_25px_rgba(204,151,94,0.4)]"
                  >
                    {char}
                  </span>
                ))}
              </div>

              {/* Diagonal Light Gleam across Typography */}
              <div
                ref={gleamRef}
                className="absolute inset-0 w-20 h-full bg-gradient-to-r from-transparent via-[#FFF5E1]/60 to-transparent skew-x-[-25deg] pointer-events-none opacity-0"
              />
            </div>

            {/* Tagline Whisper */}
            <p
              ref={taglineRef}
              className="font-serif text-sm sm:text-base md:text-lg italic font-light text-warm-crema/90 opacity-0 tracking-widest drop-shadow"
            >
              Every Drop Tells a Story.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Ambient Indicators & Entrance Invitation */}
      <div className="relative z-30 w-full max-w-xs mx-auto pb-8 sm:pb-12 flex flex-col items-center font-mono text-[9px] uppercase tracking-[0.25em] text-warm-crema/50 pointer-events-auto">
        <div className="flex items-center gap-3">
          <span>93.5°C EXTRACTION</span>
          <span className="h-1 w-1 rounded-full bg-golden-caramel" />
          <span>9.2 BAR PRECISION</span>
        </div>

        <span className="mt-2 text-golden-caramel/60 hover:text-golden-caramel transition-colors tracking-[0.2em]">
          Click anywhere to enter
        </span>
      </div>
    </div>
  );
}
