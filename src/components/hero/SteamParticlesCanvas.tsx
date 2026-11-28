'use client';

import { useEffect, useRef } from 'react';

interface SteamWisp {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  vy: number;
  drift: number;
}

export default function SteamParticlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;

    // Viewport dimensions
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const isMobile = width < 768;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) return;

    // Subtle atmospheric steam wisps rising naturally from hot coffee
    const wisps: SteamWisp[] = [];
    const maxWisps = isMobile ? 6 : 14;

    const spawnWisp = (): SteamWisp => {
      const originX = width * 0.55 + (Math.random() - 0.5) * (width * 0.25);
      const originY = height * 0.8 + Math.random() * 60;
      return {
        x: originX,
        y: originY,
        radius: 25 + Math.random() * 30,
        maxRadius: 120 + Math.random() * 70,
        alpha: 0.08 + Math.random() * 0.07,
        vy: -0.5 - Math.random() * 0.45,
        drift: (Math.random() - 0.5) * 0.3,
      };
    };

    for (let i = 0; i < maxWisps; i++) {
      const w = spawnWisp();
      w.y = height * 0.8 - Math.random() * (height * 0.5);
      wisps.push(w);
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    const render = () => {
      if (!isVisible) return;

      ctx.clearRect(0, 0, width, height);

      // Render soft volumetric steam wisps
      for (let i = 0; i < wisps.length; i++) {
        const w = wisps[i];
        w.y += w.vy;
        w.x += w.drift;
        w.radius += 0.22;

        const lifeFraction = (height * 0.8 - w.y) / (height * 0.55);
        const currentAlpha = Math.max(0, w.alpha * (1 - lifeFraction));

        if (currentAlpha > 0.003 && w.radius < w.maxRadius) {
          const grad = ctx.createRadialGradient(w.x, w.y, 0, w.x, w.y, w.radius);
          grad.addColorStop(0, `rgba(238, 221, 183, ${currentAlpha * 0.7})`);
          grad.addColorStop(0.5, `rgba(223, 187, 135, ${currentAlpha * 0.3})`);
          grad.addColorStop(1, 'rgba(37, 15, 12, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          wisps[i] = spawnWisp();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const wasVisible = isVisible;
          isVisible = entry.isIntersecting;
          if (!wasVisible && isVisible) {
            cancelAnimationFrame(animationFrameId);
            animationFrameId = requestAnimationFrame(render);
          }
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
    />
  );
}
