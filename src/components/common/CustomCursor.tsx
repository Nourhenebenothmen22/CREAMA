'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useSpring } from 'framer-motion';

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const embersRef = useRef<Ember[]>([]);
  const isLoopRunningRef = useRef<boolean>(false);

  const cursorX = useSpring(0, { damping: 25, stiffness: 250 });
  const cursorY = useSpring(0, { damping: 25, stiffness: 250 });
  const followerX = useSpring(0, { damping: 18, stiffness: 120 });
  const followerY = useSpring(0, { damping: 18, stiffness: 120 });

  useEffect(() => {
    // Only enable on desktop pointer devices
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || reducedMotion) return;

    setIsVisible(true);

    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    window.addEventListener('resize', handleResize);

    const colors = ['#FFF5E1', '#EEDDB7', '#DFBB87', '#CC975E'];

    const startParticleLoop = () => {
      if (isLoopRunningRef.current) return;
      isLoopRunningRef.current = true;

      const loop = () => {
        const c = canvasRef.current;
        if (!c) {
          isLoopRunningRef.current = false;
          return;
        }
        const ctx = c.getContext('2d');
        if (!ctx) {
          isLoopRunningRef.current = false;
          return;
        }

        ctx.clearRect(0, 0, c.width, c.height);

        const embers = embersRef.current;
        for (let i = embers.length - 1; i >= 0; i--) {
          const p = embers[i];
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= p.decay;

          if (p.alpha <= 0) {
            embers.splice(i, 1);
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

        if (embers.length > 0) {
          requestAnimationFrame(loop);
        } else {
          isLoopRunningRef.current = false;
        }
      };

      requestAnimationFrame(loop);
    };

    let lastSpawn = 0;
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      followerX.set(e.clientX);
      followerY.set(e.clientY);

      // Spawn ephemeral golden crema micro-ember trail (throttled to ~40ms)
      const now = performance.now();
      if (now - lastSpawn > 35 && embersRef.current.length < 24) {
        lastSpawn = now;
        embersRef.current.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8 - 0.2, // subtle drift
          size: Math.random() * 1.8 + 0.8,
          alpha: Math.random() * 0.6 + 0.3,
          decay: Math.random() * 0.035 + 0.02,
          color: colors[Math.floor(Math.random() * colors.length)],
        });
        startParticleLoop();
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest('button') ||
        target?.closest('a') ||
        target?.closest('[data-magnetic="true"]') ||
        target?.getAttribute('role') === 'button'
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('resize', handleResize);
    };
  }, [cursorX, cursorY, followerX, followerY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Ephemeral golden crema glow ember trail canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9988]"
      />

      {/* Precision center dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9990] rounded-full bg-golden-caramel/90 shadow-[0_0_8px_rgba(204,151,94,0.45)]"
        style={{
          x: cursorX,
          y: cursorY,
          width: 6,
          height: 6,
          translateX: '-50%',
          translateY: '-50%',
        }}
      />

      {/* Trailing amber aura */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9989] rounded-full border border-warm-crema/40 bg-golden-caramel/10 backdrop-blur-[1px] transition-[width,height,background-color] duration-300"
        style={{
          x: followerX,
          y: followerY,
          width: isHovered ? 48 : 28,
          height: isHovered ? 48 : 28,
          translateX: '-50%',
          translateY: '-50%',
          borderColor: isHovered ? 'rgba(223, 187, 135, 0.8)' : 'rgba(204, 151, 94, 0.3)',
          backgroundColor: isHovered ? 'rgba(204, 151, 94, 0.2)' : 'rgba(204, 151, 94, 0.05)',
        }}
      />
    </>
  );
}
