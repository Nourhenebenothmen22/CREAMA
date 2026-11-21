'use client';

import { useEffect, useRef } from 'react';

interface AromaBubble {
  x: number;
  y: number;
  radius: number;
  vy: number;
  vx: number;
  wobbleSpeed: number;
  wobbleAmp: number;
  alpha: number;
  baseAlpha: number;
  color: string;
}

export default function CremaAromaCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let isVisible = true;

    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const isMobile = width < 768;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    // Mouse coordinates for interactive ripple
    let mouseX = -1000;
    let mouseY = -1000;
    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    window.addEventListener('mousemove', onMouseMove);

    // Pool of rising aroma micro-bubbles & golden crema particles
    const bubbleCount = isMobile ? 28 : 65;
    const bubbles: AromaBubble[] = [];
    const colors = ['#DFBB87', '#CC975E', '#EEDDB7', '#B16E3B'];

    for (let i = 0; i < bubbleCount; i++) {
      bubbles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 3.5 + 1.2,
        vy: -0.4 - Math.random() * 0.7, // gently rising upwards
        vx: (Math.random() - 0.5) * 0.3,
        wobbleSpeed: 0.02 + Math.random() * 0.03,
        wobbleAmp: 0.8 + Math.random() * 1.5,
        alpha: Math.random() * 0.5 + 0.15,
        baseAlpha: Math.random() * 0.5 + 0.15,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          isVisible = e.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    let t = 0;

    const render = () => {
      if (!isVisible) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      t += 0.02;

      for (let i = 0; i < bubbles.length; i++) {
        const b = bubbles[i];

        // Rising motion with subtle organic wobble
        b.y += b.vy;
        b.x += b.vx + Math.sin(t + i) * (b.wobbleAmp * 0.3);

        // Gentle mouse repulsion
        const dx = b.x - mouseX;
        const dy = b.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          const force = (110 - dist) / 110;
          b.x += (dx / dist) * force * 1.5;
          b.y += (dy / dist) * force * 1.5;
        }

        // Wrap around when rising off top
        if (b.y < -15) {
          b.y = height + 15;
          b.x = Math.random() * width;
        }
        if (b.x < -20) b.x = width + 20;
        if (b.x > width + 20) b.x = -20;

        // Draw soft glowing bubble
        ctx.save();
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);

        // Outer glow
        ctx.shadowColor = b.color;
        ctx.shadowBlur = 8;
        ctx.fillStyle = b.color;
        ctx.globalAlpha = b.alpha;
        ctx.fill();

        // Inner brighter core
        ctx.beginPath();
        ctx.arc(b.x - b.radius * 0.25, b.y - b.radius * 0.25, b.radius * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.globalAlpha = b.alpha * 0.6;
        ctx.fill();

        ctx.restore();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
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
