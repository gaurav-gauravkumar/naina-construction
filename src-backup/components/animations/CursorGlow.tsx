'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

interface CursorGlowProps {
  size?: number;
  color?: string;
  opacity?: number;
}

export default function CursorGlow({
  size = 400,
  color = '#D4AF37',
  opacity = 0.15,
}: CursorGlowProps) {
  const [isDesktop, setIsDesktop] = useState(false);

  const cursorX = useMotionValue(-size);
  const cursorY = useMotionValue(-size);

  const springX = useSpring(cursorX, { stiffness: 80, damping: 25, mass: 0.5 });
  const springY = useSpring(cursorY, { stiffness: 80, damping: 25, mass: 0.5 });

  useEffect(() => {
    // Check for fine pointer (mouse)
    const hasPointer = window.matchMedia('(pointer: fine)').matches;
    setIsDesktop(hasPointer);

    if (!hasPointer) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX - size / 2);
      cursorY.set(e.clientY - size / 2);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [cursorX, cursorY, size]);

  if (!isDesktop) return null;

  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        x: springX,
        y: springY,
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        opacity,
        pointerEvents: 'none',
        zIndex: 9999,
        filter: `blur(${size * 0.15}px)`,
        willChange: 'transform',
        mixBlendMode: 'screen',
      }}
      aria-hidden="true"
    />
  );
}
