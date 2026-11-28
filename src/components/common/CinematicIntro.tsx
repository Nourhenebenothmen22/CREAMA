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

  // References for animated elements (NO CIRCLES)
  const dropRef = useRef<SVGSVGElement | null>(null);
  const horizontalLineRef = useRef<HTMLDivElement | null>(null);
  const flareRef = useRef<HTMLDivElement | null>(null);
  const glowPulseRef = useRef<HTMLDivElement | null>(null);
  const logoTextRef = useRef<HTMLDivElement | null>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);
  const taglineRef = useRef<HTMLParagraphElement | null>(null);
  const gleamRef = useRef<HTMLDivElement | null>(null);
  const steamRef = useRef<HTMLDivElement | null>(null);
  const exitCurtainRef = useRef<HTMLDivElement | null>(null);

  // Particle simulation state (drifting thermal embers trailing the drop)
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  // Web Audio API procedural sound
  const playProceduralSound = useCallback(
    (type: 'condense' | 'drop' | 'ignite' | 'shimmer' | 'transition') => {
      if (!soundEnabled) return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') {
          ctx.resume();
        }

        const now = ctx.currentTime;

        if (type === 'condense') {
          // Delicate high crystal ping as droplet condenses at the top
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(880, now);
          osc.frequency.exponentialRampToValueAtTime(1100, now + 0.15);

          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.035, now + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.22);
        } else if (type === 'drop') {
          // Continuous descending pitch as droplet travels from top to bottom
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(440, now);
          osc.frequency.exponentialRampToValueAtTime(120, now + 1.2);

          gain.gain.setValueAtTime(0.001, now);
          gain.gain.linearRampToValueAtTime(0.04, now + 0.2);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 1.25);
        } else if (type === 'ignite') {
          // Warm harmonic resonance + sub-bass cinematic boom when droplet pierces the center plane
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(140, now);
          osc.frequency.exponentialRampToValueAtTime(70, now + 0.5);

          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

          // Deep cinematic sub-bass (55Hz boom)
          const subOsc = ctx.createOscillator();
          const subGain = ctx.createGain();
          subOsc.type = 'sine';
          subOsc.frequency.setValueAtTime(55, now);
          subOsc.frequency.exponentialRampToValueAtTime(32, now + 0.7);

          subGain.gain.setValueAtTime(0.22, now);
          subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);

          subOsc.connect(subGain);
          subGain.connect(ctx.destination);
          subOsc.start(now);
          subOsc.stop(now + 0.8);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.55);
        } else if (type === 'shimmer') {
          // Delicate crystal chime across letters
          [1046.5, 1318.5, 1567.98].forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + idx * 0.07);

            gain.gain.setValueAtTime(0.001, now + idx * 0.07);
            gain.gain.linearRampToValueAtTime(0.02, now + idx * 0.07 + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.6);

            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + idx * 0.07);
            osc.stop(now + idx * 0.07 + 0.65);
          });
        } else if (type === 'transition') {
          // Smooth ambient release
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(180, now);
          osc.frequency.exponentialRampToValueAtTime(90, now + 0.8);

          gain.gain.setValueAtTime(0.04, now);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.85);
        }
      } catch {
        // Audio policy fallback
      }
    },
    [soundEnabled]
  );

  // Complete / Skip handler
  const handleComplete = useCallback(() => {
    try {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('crema_intro_seen', 'true');
      }
    } catch {
      // Ignore storage restrictions
    }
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
    try {
      document.documentElement.classList.add('intro-bypassed');
    } catch {
      // Ignore
    }
    setIsVisible(false);
  }, []);

  // Check if prefers-reduced-motion is active (instant bypass for accessibility)
  useEffect(() => {
    try {
      if (typeof window === 'undefined') return;
      const prefersReduced =
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        handleComplete();
      }
    } catch {
      // Ignore storage restrictions
    }
  }, [handleComplete]);

  // Allow intentional re-triggering via custom event
  useEffect(() => {
    const handleReplay = () => {
      try {
        sessionStorage.removeItem('crema_intro_seen');
      } catch {
        // Ignore
      }
      document.documentElement.classList.remove('intro-bypassed');
      setIsVisible(true);
    };
    window.addEventListener('crema:replay-intro', handleReplay);
    return () => window.removeEventListener('crema:replay-intro', handleReplay);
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

  // Emit gentle golden ember particles along the droplet's path
  const emitTrailParticles = useCallback((x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const colors = ['#FFF3D6', '#EEDDB7', '#DFBB87', '#CC975E'];
    for (let i = 0; i < 4; i++) {
      particlesRef.current.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 0.8 - 0.3,
        size: Math.random() * 2 + 0.6,
        alpha: Math.random() * 0.7 + 0.3,
        decay: Math.random() * 0.02 + 0.015,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  }, []);

  // Emit liquid gold droplet splash when droplet pierces the horizontal center plane
  const emitImpactSplash = useCallback((x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const colors = ['#FFF5E1', '#EEDDB7', '#DFBB87', '#CC975E'];
    for (let i = 0; i < 32; i++) {
      const angle = (Math.PI * 2 * i) / 32 + (Math.random() - 0.5) * 0.3;
      const speed = Math.random() * 4.5 + 2.0;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed * 1.8, // lateral dispersion
        vy: Math.sin(angle) * speed * 0.7 - 1.5, // upward liquid spray
        size: Math.random() * 2.8 + 0.8,
        alpha: Math.random() * 0.85 + 0.2,
        decay: Math.random() * 0.018 + 0.012,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  }, []);

  // Particle canvas render loop
  useEffect(() => {
    if (!isVisible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const render = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.98; // gentle air drag
        p.vy += 0.04; // parabolic gravity
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 4;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  // Master GSAP Timeline: Flawless Senior UI/UX Calibration
  useEffect(() => {
    if (!isVisible) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      handleComplete();
      return;
    }

    const windowH = window.innerHeight;
    const windowW = window.innerWidth;
    const cx = windowW / 2;

    // Calculate exact landing position: resting right on the hairline above "Every Drop Tells a Story."
    const getLandingY = () => {
      const lineRect = horizontalLineRef.current?.getBoundingClientRect();
      if (lineRect && lineRect.top > 0) {
        return lineRect.top - 36;
      }
      return windowH / 2 - 25;
    };
    const targetLandingY = getLandingY();

    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      onComplete: () => {
        handleComplete();
      },
    });

    timelineRef.current = tl;

    // =========================================================================
    // 1. ACTE I : LA CHUTE & DÉCÉLÉRATION POÉTIQUE (0.0s – 1.0s)
    // The drop descends from top and gently lands on "Every Drop Tells a Story."
    // =========================================================================
    tl.add(() => {
      playProceduralSound('drop');
    }, 0.0);

    // Initial state: starts above viewport, fully formed, zero hesitation
    gsap.set(dropRef.current, {
      y: -60,
      scaleY: 1.25,
      scaleX: 0.88,
      opacity: 1,
    });

    // Falls from top and gracefully decelerates to land right above the tagline
    tl.to(
      dropRef.current,
      {
        y: targetLandingY,
        scaleY: 1.05,
        scaleX: 0.95,
        duration: 0.98,
        ease: 'power2.out',
        onUpdate: function () {
          const currentY = gsap.getProperty(dropRef.current, 'y') as number;
          emitTrailParticles(cx, currentY + 14);
        },
      },
      0.0
    );

    // =========================================================================
    // 2. ACTE II : L'IMPACT DOUX & L'ÉVEIL DE CREMA (0.50s – 1.1s)
    // As the droplet approaches the center, CREMA & the hairline awaken
    // =========================================================================
    // Dynamic amber glow pulse on impact
    tl.fromTo(
      glowPulseRef.current,
      { scale: 0.85, opacity: 0.12 },
      { scale: 1.35, opacity: 0.4, duration: 0.5, yoyo: true, repeat: 1, ease: 'power2.out' },
      0.55
    );

    // Anamorphic horizontal cinema lens flare flashes laterally across horizon
    tl.fromTo(
      flareRef.current,
      { scaleX: 0, opacity: 0 },
      { scaleX: 1, opacity: 1, duration: 0.32, ease: 'power3.out' },
      0.55
    );
    tl.to(
      flareRef.current,
      { scaleX: 1.8, opacity: 0, duration: 0.45, ease: 'power2.in' },
      0.72
    );

    // Horizontal golden hairline draws outward from center (NO CIRCLES)
    tl.fromTo(
      horizontalLineRef.current,
      { scaleX: 0, opacity: 0 },
      {
        scaleX: 1,
        opacity: 0.9,
        duration: 0.65,
        ease: 'power3.out',
      },
      0.55
    );

    // Letters C • R • E • M • A materialize vertically with liquid-to-gold clarity
    const validLetters = lettersRef.current.filter(Boolean);
    if (validLetters.length > 0) {
      tl.fromTo(
        validLetters,
        {
          y: 20,
          opacity: 0,
          filter: 'blur(10px) brightness(1.7)',
        },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px) brightness(1)',
          duration: 0.7,
          stagger: 0.06,
          ease: 'power3.out',
        },
        0.58
      );
    }

    // =========================================================================
    // 3. ACTE III : L'ATTERRISSAGE DU POINT & RÉVÉLATION DE LA TAGLINE (0.98s – 1.3s)
    // The drop settles into place with surface tension bounce, igniting the tagline
    // =========================================================================
    tl.add(() => {
      playProceduralSound('ignite');
      emitImpactSplash(cx, targetLandingY + 36);
    }, 0.98);

    // Surface tension liquid settle on impact
    tl.to(
      dropRef.current,
      {
        scaleY: 0.8,
        scaleX: 1.25,
        duration: 0.14,
        yoyo: true,
        repeat: 1,
        ease: 'sine.inOut',
      },
      0.98
    );

    // Tagline appears directly under the resting droplet
    tl.fromTo(
      taglineRef.current,
      { opacity: 0, y: 10, letterSpacing: '0.15em' },
      {
        opacity: 1,
        y: 0,
        letterSpacing: '0.24em',
        duration: 0.65,
        ease: 'power2.out',
      },
      1.05
    );

    tl.add(() => {
      playProceduralSound('shimmer');
    }, 1.25);

    // =========================================================================
    // 4. ACTE IV : LA GRANDE PAUSE CONTEMPLATIVE (1.2s – 3.1s)
    // 1.9 SECONDES D'IMMOBILITÉ SENSORIELLE SUR « Every Drop Tells a Story. »
    // =========================================================================
    // Gentle breathing pulse of the resting droplet
    tl.to(
      dropRef.current,
      {
        scale: 1.08,
        duration: 0.85,
        yoyo: true,
        repeat: 1,
        ease: 'sine.inOut',
      },
      1.35
    );

    // Thermal steam wisp rises gently behind CREMA during the pause
    tl.fromTo(
      steamRef.current,
      { opacity: 0, y: 18 },
      { opacity: 0.45, y: -25, duration: 1.4, ease: 'sine.out' },
      1.4
    );

    // Specular diagonal light sweep across CREMA while reading the tagline
    tl.fromTo(
      gleamRef.current,
      { x: '-120%', opacity: 0 },
      {
        x: '240%',
        opacity: 0.75,
        duration: 0.9,
        ease: 'power2.inOut',
      },
      1.75
    );

    // =========================================================================
    // 5. ACTE V : DISSOLUTION CINÉMATOGRAPHIQUE VERS LE HERO (3.1s – 3.9s)
    // Total timer regulated to exactly 3.9 seconds (< 5 seconds)
    // =========================================================================
    tl.add(() => {
      playProceduralSound('transition');
    }, 3.1);

    // Droplet dissolves softly with the hairline
    tl.to(
      dropRef.current,
      {
        scaleY: 0.4,
        scaleX: 1.8,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.inOut',
      },
      3.1
    );

    // Horizontal golden hairline gently expands and dissolves into hero
    tl.to(
      horizontalLineRef.current,
      {
        scaleX: 2.8,
        opacity: 0,
        duration: 0.7,
        ease: 'power2.inOut',
      },
      3.1
    );

    // Logo & tagline gracefully lift and blur slightly
    tl.to(
      logoTextRef.current,
      {
        opacity: 0,
        y: -16,
        filter: 'blur(6px)',
        duration: 0.65,
        ease: 'power2.in',
      },
      3.15
    );

    // Dark curtain dissolves seamlessly into the CREMA hero section
    tl.to(
      exitCurtainRef.current,
      {
        opacity: 0,
        duration: 0.75,
        ease: 'power2.inOut',
      },
      3.15
    );

    return () => {
      tl.kill();
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isVisible, handleComplete, playProceduralSound, emitTrailParticles, emitImpactSplash]);

  if (!isVisible) return null;

  return (
    <div
      ref={containerRef}
      id="cinematic-intro"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#0C0403] text-milk-foam select-none overflow-hidden cursor-pointer"
      onClick={handleComplete}
      role="dialog"
      aria-label="Cinematic coffee drop introduction"
    >
      {/* 1. Dissolving Dark Backdrop Layer */}
      <div
        ref={exitCurtainRef}
        className="absolute inset-0 bg-gradient-to-b from-[#0A0302] via-[#0E0504] to-[#120705] pointer-events-none"
      >
        {/* Soft living amber glow in the center (pulses on impact) */}
        <div
          ref={glowPulseRef}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] sm:w-[950px] h-[550px] sm:h-[700px] bg-[radial-gradient(ellipse,rgba(204,151,94,0.16)_0%,rgba(12,4,3,0)_70%)] blur-[120px] rounded-full pointer-events-none"
        />
      </div>

      {/* 2. Anamorphic Cinema Flare Streak Across Horizon (NO CIRCLES) */}
      <div
        ref={flareRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-screen h-[2px] bg-gradient-to-r from-transparent via-[#FFF5E1] to-transparent pointer-events-none opacity-0 z-20 shadow-[0_0_20px_#DFBB87,0_0_50px_rgba(204,151,94,0.7)]"
      />

      {/* 3. Particle Canvas for Trail Embers & Impact Splash */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-20"
      />

      {/* 3. The Continuous Top-to-Bottom Falling Droplet (Starts above screen, falls through) */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-0 z-30 pointer-events-none"
      >
        <svg
          ref={dropRef}
          width="26"
          height="38"
          viewBox="0 0 26 38"
          fill="none"
          style={{ transform: 'translateY(-60px)' }}
          className="drop-shadow-[0_4px_18px_rgba(204,151,94,0.7)]"
        >
          <defs>
            <linearGradient id="streamDropGold" x1="13" y1="0" x2="13" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF5E1" />
              <stop offset="30%" stopColor="#DFBB87" />
              <stop offset="75%" stopColor="#CC975E" />
              <stop offset="100%" stopColor="#7E3A1A" />
            </linearGradient>
            <radialGradient id="streamSheen" cx="35%" cy="30%" r="45%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path
            d="M13 0C13 0 0 16 0 25C0 32.18 5.82 38 13 38C20.18 38 26 32.18 26 25C26 16 13 0 13 0Z"
            fill="url(#streamDropGold)"
          />
          <ellipse cx="9" cy="22" rx="3.5" ry="5.5" fill="url(#streamSheen)" />
        </svg>
      </div>

      {/* Top Bar: Minimalist Roastery Header & Controls */}
      <div className="relative z-40 w-full max-w-6xl mx-auto px-6 pt-7 sm:pt-10 flex items-center justify-between font-mono text-[10px] sm:text-[11px] tracking-[0.25em] uppercase text-golden-caramel/70 pointer-events-auto">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 rounded-full bg-golden-caramel animate-pulse" />
          <span>CREMA ATELIER • 9.2 BAR EXTRACTION</span>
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
      {/* CENTER: CREMA REVEAL & HORIZONTAL HAIRLINE (NO CIRCLES)           */}
      {/* ================================================================= */}
      <div className="relative z-30 flex flex-col items-center justify-center my-auto w-full max-w-2xl">
        {/* Steam Wisp Layer behind Typography */}
        <div
          ref={steamRef}
          className="absolute inset-0 pointer-events-none opacity-0 z-0 flex items-center justify-center"
        >
          <div className="w-56 h-36 bg-gradient-to-t from-transparent via-golden-caramel/15 to-transparent blur-[30px] rounded-full" />
        </div>

        {/* The Typographic Block */}
        <div
          ref={logoTextRef}
          className="relative z-20 flex flex-col items-center justify-center text-center px-4"
        >
          {/* Logo with Light Gleam */}
          <div className="relative overflow-hidden py-2 px-6 mb-3">
            <div className="flex items-center justify-center gap-3 sm:gap-5">
              {'CREMA'.split('').map((char, index) => (
                <span
                  key={index}
                  ref={(el) => {
                    lettersRef.current[index] = el;
                  }}
                  className="font-serif text-5xl sm:text-7xl md:text-8xl font-normal tracking-[0.22em] bg-gradient-to-b from-[#FFF5E1] via-[#EEDDB7] to-[#CC975E] bg-clip-text text-transparent opacity-0 drop-shadow-[0_4px_25px_rgba(204,151,94,0.35)]"
                >
                  {char}
                </span>
              ))}
            </div>

            {/* Specular Diagonal Light Gleam across Typography */}
            <div
              ref={gleamRef}
              className="absolute inset-0 w-24 h-full bg-gradient-to-r from-transparent via-[#FFF5E1]/60 to-transparent skew-x-[-25deg] pointer-events-none opacity-0"
            />
          </div>

          {/* Sleek Horizontal Golden Hairline (NO CIRCLES) */}
          <div
            ref={horizontalLineRef}
            className="w-64 sm:w-80 h-[1.5px] bg-gradient-to-r from-transparent via-[#DFBB87] to-transparent opacity-0 mb-4 shadow-[0_0_12px_rgba(223,187,135,0.7)]"
          />

          {/* Editorial Tagline */}
          <p
            ref={taglineRef}
            className="font-serif text-sm sm:text-base md:text-lg italic font-light text-warm-crema/85 opacity-0 tracking-widest drop-shadow"
          >
            Every Drop Tells a Story.
          </p>
        </div>
      </div>

      {/* Bottom Bar: Extraction Telemetry & Click Guidance */}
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
