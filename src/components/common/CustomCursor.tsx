'use client';

import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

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

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      followerX.set(e.clientX);
      followerY.set(e.clientY);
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

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, [cursorX, cursorY, followerX, followerY]);

  if (!isVisible) return null;

  return (
    <>
      {/* Precision center dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full bg-golden-caramel mix-blend-difference"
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
        className="pointer-events-none fixed top-0 left-0 z-[9998] rounded-full border border-warm-crema/40 bg-golden-caramel/10 backdrop-blur-[1px] transition-[width,height,background-color] duration-300"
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
