'use client';

import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

// SVG Coffee Bean Asset with warm roasted gradients and characteristic longitudinal crevice
function CoffeeBeanSVG({
  width = 44,
  height = 58,
  glow = false,
}: {
  width?: number;
  height?: number;
  glow?: boolean;
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 44 58"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={glow ? 'drop-shadow-[0_8px_25px_rgba(204,151,94,0.4)]' : 'drop-shadow-lg'}
    >
      <defs>
        <radialGradient id="beanBody" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#914B25" />
          <stop offset="45%" stopColor="#662C18" />
          <stop offset="85%" stopColor="#3A150D" />
          <stop offset="100%" stopColor="#250F0C" />
        </radialGradient>
        <linearGradient id="beanSheen" x1="0" y1="0" x2="44" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DFBB87" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#CC975E" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Main bean ellipsoid body */}
      <ellipse cx="22" cy="29" rx="20" ry="27" fill="url(#beanBody)" />
      {/* Specular gloss highlight */}
      <path
        d="M10 14C14 8 26 8 32 14C28 12 16 12 10 14Z"
        fill="#DFBB87"
        fillOpacity="0.45"
      />

      {/* Characteristic S-curved central roast crease */}
      <path
        d="M22 4C23 14 26 22 22 29C18 36 21 44 22 54"
        stroke="#1A0A08"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Crease warm amber highlight edge */}
      <path
        d="M23.5 5C24.5 15 27.5 22 23.5 29C19.5 36 22.5 44 23.5 53"
        stroke="#CC975E"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.75"
      />
    </svg>
  );
}

export default function FloatingBeans3D() {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 30, stiffness: 120 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Foreground parallax (Fastest movement, closest to camera)
  const fgX = useTransform(smoothX, [0, 1], [-26, 26]);
  const fgY = useTransform(smoothY, [0, 1], [-20, 20]);

  // Midground parallax
  const mgX = useTransform(smoothX, [0, 1], [16, -16]);
  const mgY = useTransform(smoothY, [0, 1], [14, -14]);

  // Background parallax (Subtle movement, deep layer)
  const bgX = useTransform(smoothX, [0, 1], [-8, 8]);
  const bgY = useTransform(smoothY, [0, 1], [-8, 8]);

  useEffect(() => {
    // Disable listener on touch or reduced-motion
    if (typeof window === 'undefined') return;
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none overflow-hidden z-15"
    >
      {/* Bean 1: Foreground Right (Sharp, tactile, high presence) */}
      <motion.div
        style={{ x: fgX, y: fgY }}
        animate={{
          y: [0, -14, 0],
          rotate: [-15, -8, -15],
        }}
        transition={{
          duration: 6.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[32%] right-[5%] sm:right-[10%] hidden md:block"
      >
        <CoffeeBeanSVG width={54} height={70} glow={true} />
      </motion.div>

      {/* Bean 2: Midground Top Left (Gentle float) */}
      <motion.div
        style={{ x: mgX, y: mgY }}
        animate={{
          y: [0, 12, 0],
          rotate: [25, 34, 25],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 1.2,
        }}
        className="absolute top-[18%] left-[6%] sm:left-[12%] hidden lg:block opacity-85"
      >
        <CoffeeBeanSVG width={40} height={52} />
      </motion.div>

      {/* Bean 3: Deep Background Bottom Right (Small, slight blur) */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        animate={{
          y: [0, -10, 0],
          rotate: [-40, -48, -40],
        }}
        transition={{
          duration: 9.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.6,
        }}
        className="absolute bottom-[24%] right-[22%] hidden md:block opacity-65 blur-[0.6px]"
      >
        <CoffeeBeanSVG width={32} height={42} />
      </motion.div>

      {/* Bean 4: Subtle Midground Lower Left */}
      <motion.div
        style={{ x: mgX, y: mgY }}
        animate={{
          y: [0, 10, 0],
          rotate: [12, 5, 12],
        }}
        transition={{
          duration: 7.2,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        className="absolute bottom-[28%] left-[8%] hidden lg:block opacity-75"
      >
        <CoffeeBeanSVG width={36} height={48} />
      </motion.div>
    </div>
  );
}
