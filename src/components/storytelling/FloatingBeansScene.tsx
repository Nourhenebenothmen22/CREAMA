'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, Compass, Flame } from 'lucide-react';

interface FloatingBean {
  x: number;
  y: number;
  z: number; // Depth factor: 0.4 to 1.6
  vx: number;
  vy: number;
  angle: number;
  vAngle: number;
  tumble: number;
  vTumble: number;
  size: number;
  color: string;
  highlightColor: string;
}

export default function FloatingBeansScene() {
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

    // Mouse coordinates for gentle wind deflection
    let mouseX = -1000;
    let mouseY = -1000;
    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };
    window.addEventListener('mousemove', onMouseMove);

    // Responsive pool of beans
    const beanCount = isMobile ? 24 : 52;
    const beans: FloatingBean[] = [];
    const roastColors = ['#1E0B09', '#2E110C', '#3E1710', '#4E1F14', '#280F0B'];

    for (let i = 0; i < beanCount; i++) {
      const z = Math.random() * 1.2 + 0.4; // variable depth
      beans.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z,
        vx: (Math.random() - 0.5) * 0.3,
        // Gentle slow downward descent
        vy: (0.45 + Math.random() * 0.55) * z,
        angle: Math.random() * Math.PI * 2,
        vAngle: (Math.random() - 0.5) * 0.015,
        tumble: Math.random() * Math.PI * 2,
        vTumble: (Math.random() - 0.5) * 0.02,
        size: (16 + Math.random() * 16) * z,
        color: roastColors[Math.floor(Math.random() * roastColors.length)],
        highlightColor: '#DFBB87',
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

    // Realistic procedural bean drawing with 3D tumble
    const drawBean = (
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

      // 3D perspective flip
      const scaleX = Math.cos(tumble);
      bCtx.scale(scaleX, 1);

      // Depth shadow
      bCtx.shadowColor = 'rgba(18, 7, 5, 0.7)';
      bCtx.shadowBlur = 10 * depth;
      bCtx.shadowOffsetY = 6 * depth;

      // Bean Body: organic curved ellipse
      bCtx.beginPath();
      const r = size * 0.62;
      bCtx.ellipse(0, 0, r, size, 0, 0, Math.PI * 2);

      // Roasted bean gradient (espresso core with warm caramel highlights)
      const grad = bCtx.createRadialGradient(-r * 0.35, -size * 0.3, r * 0.1, 0, 0, size * 1.1);
      grad.addColorStop(0, '#662C18');
      grad.addColorStop(0.35, color);
      grad.addColorStop(0.85, '#250F0C');
      grad.addColorStop(1, '#140605');

      bCtx.fillStyle = grad;
      bCtx.fill();

      // Outer golden-caramel specular rim
      bCtx.strokeStyle = 'rgba(204, 151, 94, 0.3)';
      bCtx.lineWidth = Math.max(0.8, 1.2 * depth);
      bCtx.stroke();

      // Characteristic curved center cleft (ventral fissure)
      bCtx.beginPath();
      bCtx.moveTo(0, -size * 0.88);
      bCtx.bezierCurveTo(r * 0.22, -size * 0.35, -r * 0.22, size * 0.35, 0, size * 0.88);
      bCtx.strokeStyle = '#DFBB87';
      bCtx.lineWidth = Math.max(1, 1.8 * depth);
      bCtx.globalAlpha = 0.75;
      bCtx.stroke();

      // Delicate inner crevice shadow
      bCtx.beginPath();
      bCtx.moveTo(-1, -size * 0.85);
      bCtx.bezierCurveTo(r * 0.22 - 1, -size * 0.35, -r * 0.22 - 1, size * 0.35, -1, size * 0.85);
      bCtx.strokeStyle = '#140605';
      bCtx.lineWidth = Math.max(0.5, 1.0 * depth);
      bCtx.globalAlpha = 0.9;
      bCtx.stroke();

      bCtx.restore();
    };

    const render = () => {
      if (!isVisible) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      // Sort by depth (far beans behind, close beans in front)
      beans.sort((a, b) => a.z - b.z);

      for (let i = 0; i < beans.length; i++) {
        const b = beans[i];

        if (!reducedMotion) {
          // Slow continuous descent
          b.y += b.vy;
          b.x += b.vx;
          b.angle += b.vAngle;
          b.tumble += b.vTumble;

          // Gentle mouse wind deflection
          const dx = b.x - mouseX;
          const dy = b.y - mouseY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            const force = (140 - dist) / 140;
            b.x += (dx / dist) * force * 1.2;
            b.y += (dy / dist) * force * 1.2;
          }

          // Respawn at top when drifting off the bottom
          if (b.y > height + 50) {
            b.y = -50;
            b.x = Math.random() * width;
          }
          if (b.x < -60) b.x = width + 60;
          if (b.x > width + 60) b.x = -60;
        }

        drawBean(ctx, b.x, b.y, b.size, b.angle, b.tumble, b.color, b.z);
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
    <section
      id="storytelling"
      className="relative min-h-[90vh] w-full bg-espresso text-milk-foam overflow-hidden flex flex-col justify-between py-24 px-6 md:px-12 lg:px-20 border-t border-roasted-coffee/30"
    >
      {/* Background Lighting & Soft Macro Texture Backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Soft radial caramel glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[550px] bg-golden-caramel/10 blur-[160px] rounded-full" />
        <div className="absolute bottom-10 right-1/4 w-[500px] h-[400px] bg-roasted-coffee/20 blur-[130px] rounded-full" />

        {/* Macro roasted beans photography backdrop with gentle fade */}
        <div data-protected-asset="true" className="absolute inset-0 opacity-25 mix-blend-luminosity select-none">
          <Image
            src="/images/scenes/beans.jpg"
            alt="High-altitude roasted coffee beans texture"
            fill
            draggable={false}
            sizes="100vw"
            className="object-cover object-center scale-105 pointer-events-none select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-espresso via-espresso/80 to-espresso pointer-events-none" />
        </div>
      </div>

      {/* The Animated Floating Coffee Beans Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      />

      {/* Top Eyebrow Badge */}
      <div className="relative z-20 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 rounded-full border border-golden-caramel/30 bg-chocolate/50 px-4 py-1.5 text-xs font-mono tracking-widest text-golden-caramel backdrop-blur-md mb-6"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>ORIGIN &amp; ROAST • SLOW DESCENT</span>
        </motion.div>

        {/* Editorial Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-milk-foam font-normal tracking-tight leading-[1.08] mb-6"
        >
          Every Bean Has a Soul.{' '}
          <span className="italic text-warm-crema font-light block mt-2">
            Descending into Perfection.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-warm-crema/85 text-base sm:text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto mb-10"
        >
          Slow-roasted at high altitude above 1,800 meters. Watch the noble Bourbon and Geisha beans drift through the roast chamber, releasing rich caramelized oils before meeting the extraction puck.
        </motion.p>
      </div>

      {/* Bottom Sensory Indicators */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        className="relative z-20 max-w-5xl mx-auto w-full grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-roasted-coffee/40 font-mono text-xs text-warm-crema/80"
      >
        <div className="flex items-center gap-3 bg-chocolate/40 p-4 rounded-2xl border border-roasted-coffee/50 backdrop-blur-sm">
          <Flame className="h-5 w-5 text-golden-caramel flex-shrink-0" />
          <div>
            <span className="block text-[10px] uppercase text-golden-caramel tracking-wider">Roast Calibration</span>
            <span className="text-milk-foam font-sans text-sm font-medium">Agtron 55 Medium-Dark</span>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-chocolate/40 p-4 rounded-2xl border border-roasted-coffee/50 backdrop-blur-sm">
          <Compass className="h-5 w-5 text-golden-caramel flex-shrink-0" />
          <div>
            <span className="block text-[10px] uppercase text-golden-caramel tracking-wider">Terroir Elevation</span>
            <span className="text-milk-foam font-sans text-sm font-medium">1,850m - 2,100m Volcanic</span>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-chocolate/40 p-4 rounded-2xl border border-roasted-coffee/50 backdrop-blur-sm">
          <Sparkles className="h-5 w-5 text-golden-caramel flex-shrink-0" />
          <div>
            <span className="block text-[10px] uppercase text-golden-caramel tracking-wider">Bean Movement</span>
            <span className="text-milk-foam font-sans text-sm font-medium">Gentle Atmospheric Drift</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
