'use client';

import { type ReactNode, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  animation?: 'fade' | 'slide' | 'scale';
  delay?: number;
  duration?: number;
}

const animationPresets: Record<
  string,
  { from: gsap.TweenVars; to: gsap.TweenVars }
> = {
  fade: {
    from: { opacity: 0, y: 30 },
    to: { opacity: 1, y: 0 },
  },
  slide: {
    from: { opacity: 0, x: -60 },
    to: { opacity: 1, x: 0 },
  },
  scale: {
    from: { opacity: 0, scale: 0.85 },
    to: { opacity: 1, scale: 1 },
  },
};

export default function ScrollReveal({
  children,
  className,
  animation = 'fade',
  delay = 0,
  duration = 0.8,
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      const preset = animationPresets[animation];

      gsap.fromTo(el, preset.from, {
        ...preset.to,
        duration,
        delay,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'bottom 20%',
          toggleActions: 'play none none none',
        },
      });
    },
    { scope: containerRef, dependencies: [animation, delay, duration] }
  );

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ willChange: 'opacity, transform' }}
    >
      {children}
    </div>
  );
}
