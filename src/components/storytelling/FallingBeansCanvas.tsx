'use client';

import { useEffect, useRef } from 'react';

interface Bean {
  x: number;
  y: number;
  z: number; // depth: 0.4 to 1.5
  vx: number;
  vy: number;
  angle: number;
  vAngle: number;
  tumble: number;
  vTumble: number;
  size: number;
  color: string;
}

export default function FallingBeansCanvas({ isActive = true }: { isActive?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const isMobile = width < 768;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const beanCount = isMobile ? 18 : 42;
    const beans: Bean[] = [];
    const colors = ['#250F0C', '#33150D', '#491C12', '#592314', '#1E0B09'];

    for (let i = 0; i < beanCount; i++) {
      const z = Math.random() * 1.1 + 0.4;
      beans.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (0.8 + Math.random() * 1.2) * z,
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 0.02,
        tumble: Math.random() * Math.PI,
        vTumble: (Math.random() - 0.5) * 0.03,
        size: (14 + Math.random() * 12) * z,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    const drawCoffeeBean = (
      bCtx: CanvasRenderingContext2D,
      x: number,
      y: number,
      size: number,
      angle: number,
      tumble: number,
      color: string,
      depth: number
    ) => {
      bCtx.save();
      bCtx.translate(x, y);
      bCtx.rotate(angle);
      // Tumble creates a 3D flipping perspective effect
      const scaleX = Math.cos(tumble);
      bCtx.scale(scaleX, 1);

      // Depth of field shadow
      bCtx.shadowColor = 'rgba(18, 7, 5, 0.6)';
      bCtx.shadowBlur = 8 * depth;
      bCtx.shadowOffsetY = 4 * depth;

      // Bean outer body (smooth rounded organic elliptical bean)
      bCtx.beginPath();
      const r = size * 0.6;
      bCtx.ellipse(0, 0, r, size, 0, 0, Math.PI * 2);

      // Roasted bean gradient
      const grad = bCtx.createRadialGradient(-r * 0.3, -size * 0.3, r * 0.1, 0, 0, size * 1.2);
      grad.addColorStop(0, '#662C18');
      grad.addColorStop(0.4, color);
      grad.addColorStop(1, '#1A0A08');
      bCtx.fillStyle = grad;
      bCtx.fill();

      // Golden bean highlight on the edge
      bCtx.strokeStyle = 'rgba(204, 151, 94, 0.25)';
      bCtx.lineWidth = 1 * depth;
      bCtx.stroke();

      // Characteristic curved center crease
      bCtx.beginPath();
      bCtx.moveTo(0, -size * 0.85);
      bCtx.bezierCurveTo(r * 0.2, -size * 0.3, -r * 0.2, size * 0.3, 0, size * 0.85);
      bCtx.strokeStyle = '#DFBB87';
      bCtx.lineWidth = Math.max(1, 1.6 * depth);
      bCtx.globalAlpha = 0.7;
      bCtx.stroke();

      bCtx.restore();
    };

    const render = () => {
      if (!isActive) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Sort by depth for correct z-indexing
      beans.sort((a, b) => a.z - b.z);

      for (let i = 0; i < beans.length; i++) {
        const b = beans[i];
        b.y += b.vy;
        b.x += b.vx;
        b.angle += b.vAngle;
        b.tumble += b.vTumble;

        if (b.y > height + 40) {
          b.y = -40;
          b.x = Math.random() * width;
        }

        drawCoffeeBean(ctx, b.x, b.y, b.size, b.angle, b.tumble, b.color, b.z);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isActive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
    />
  );
}
