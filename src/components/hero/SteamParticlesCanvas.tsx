'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  baseAlpha: number;
  life: number;
  maxLife: number;
  color: string;
}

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

    // Mouse coordinates for gentle interactive disturbance
    let mouseX = -1000;
    let mouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Particle pools
    const particleCount = isMobile ? 35 : 85;
    const particles: Particle[] = [];
    const colors = ['#DFBB87', '#CC975E', '#B16E3B', '#EEDDB7'];

    for (let i = 0; i < particleCount; i++) {
      const maxLife = 300 + Math.random() * 400;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.2 - Math.random() * 0.4,
        size: Math.random() * 2.5 + 0.8,
        alpha: Math.random() * 0.6 + 0.2,
        baseAlpha: Math.random() * 0.5 + 0.2,
        life: Math.random() * maxLife,
        maxLife,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // Steam wisps rising from bottom-center
    const wisps: SteamWisp[] = [];
    const maxWisps = isMobile ? 8 : 16;

    const spawnWisp = (): SteamWisp => {
      const originX = width * 0.5 + (Math.random() - 0.5) * 160;
      const originY = height * 0.72 + Math.random() * 80;
      return {
        x: originX,
        y: originY,
        radius: 20 + Math.random() * 25,
        maxRadius: 100 + Math.random() * 60,
        alpha: 0.12 + Math.random() * 0.08,
        vy: -0.6 - Math.random() * 0.5,
        drift: (Math.random() - 0.5) * 0.35,
      };
    };

    for (let i = 0; i < maxWisps; i++) {
      const w = spawnWisp();
      w.y = height * 0.72 - Math.random() * (height * 0.4);
      wisps.push(w);
    }

    // Resize handler
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // IntersectionObserver to pause when off-screen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    // Main render loop
    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Render Steam Wisps with soft radial gradient
      for (let i = 0; i < wisps.length; i++) {
        const w = wisps[i];
        w.y += w.vy;
        w.x += w.drift;
        w.radius += 0.25;

        // Fade out as it climbs
        const lifeFraction = (height * 0.75 - w.y) / (height * 0.5);
        const currentAlpha = Math.max(0, w.alpha * (1 - lifeFraction));

        if (currentAlpha > 0.005 && w.radius < w.maxRadius) {
          const grad = ctx.createRadialGradient(w.x, w.y, 0, w.x, w.y, w.radius);
          grad.addColorStop(0, `rgba(238, 221, 183, ${currentAlpha * 0.6})`);
          grad.addColorStop(0.5, `rgba(223, 187, 135, ${currentAlpha * 0.25})`);
          grad.addColorStop(1, 'rgba(37, 15, 12, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
          ctx.fill();
        } else {
          wisps[i] = spawnWisp();
        }
      }

      // Render Floating Amber Particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.life++;
        p.x += p.vx;
        p.y += p.vy;

        // Mouse gentle repulsion
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const force = (120 - dist) / 120;
          p.x += (dx / dist) * force * 1.5;
          p.y += (dy / dist) * force * 1.5;
        }

        // Fade in and fade out curve
        const progress = p.life / p.maxLife;
        let fade = 1;
        if (progress < 0.2) fade = progress / 0.2;
        else if (progress > 0.8) fade = (1 - progress) / 0.2;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.baseAlpha * fade));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Respawn when life expires or out of bounds
        if (p.life >= p.maxLife || p.y < -10 || p.x < -10 || p.x > width + 10) {
          p.x = Math.random() * width;
          p.y = height + 10;
          p.life = 0;
        }
      }

      ctx.globalAlpha = 1.0;
      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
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
