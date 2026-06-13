'use client';

import { type ReactNode, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';

interface ParallaxWrapperProps {
  children: ReactNode;
  speed?: number;
  className?: string;
  direction?: 'vertical' | 'horizontal';
}

export default function ParallaxWrapper({
  children,
  speed = 0.5,
  className,
  direction = 'vertical',
}: ParallaxWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const range = 100 * speed;

  const rawTranslate = useTransform(
    scrollYProgress,
    [0, 1],
    [-range, range]
  );

  const smoothTranslate = useSpring(rawTranslate, {
    stiffness: 100,
    damping: 30,
    mass: 0.5,
  });

  const motionStyle =
    direction === 'vertical'
      ? { y: smoothTranslate }
      : { x: smoothTranslate };

  return (
    <div ref={ref} style={{ overflow: 'hidden' }} className={className}>
      <motion.div
        style={{
          ...motionStyle,
          willChange: 'transform',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
