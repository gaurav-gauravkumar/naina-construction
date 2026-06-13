'use client';

import { useEffect, useRef, useCallback } from 'react';

interface FloatingParticlesProps {
  count?: number;
  colors?: string[];
  className?: string;
  maxSize?: number;
  minSize?: number;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  opacity: number;
  color: string;
  swayOffset: number;
  swaySpeed: number;
}

export default function FloatingParticles({
  count = 50,
  colors = ['#D4AF37', '#FFFFFF', '#F5E6A3', '#C9A84C'],
  className,
  maxSize = 3,
  minSize = 1,
}: FloatingParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);
  const dimensionsRef = useRef({ width: 0, height: 0 });

  const createParticle = useCallback(
    (width: number, height: number, randomY = false): Particle => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + Math.random() * 20,
      size: minSize + Math.random() * (maxSize - minSize),
      speedY: -(0.2 + Math.random() * 0.6),
      speedX: 0,
      opacity: 0.1 + Math.random() * 0.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      swayOffset: Math.random() * Math.PI * 2,
      swaySpeed: 0.005 + Math.random() * 0.01,
    }),
    [colors, maxSize, minSize]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = parent.getBoundingClientRect();

      dimensionsRef.current = { width: rect.width, height: rect.height };

      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;

      ctx.scale(dpr, dpr);
    };

    resizeCanvas();

    // Initialize particles spread across the canvas
    const { width, height } = dimensionsRef.current;
    particlesRef.current = Array.from({ length: count }, () =>
      createParticle(width, height, true)
    );

    let frameCount = 0;

    const animate = () => {
      const { width: w, height: h } = dimensionsRef.current;
      ctx.clearRect(0, 0, w, h);

      frameCount++;

      for (const particle of particlesRef.current) {
        // Update position
        particle.y += particle.speedY;
        particle.swayOffset += particle.swaySpeed;
        particle.speedX = Math.sin(particle.swayOffset) * 0.3;
        particle.x += particle.speedX;

        // Reset particle when it goes off top
        if (particle.y < -10) {
          particle.x = Math.random() * w;
          particle.y = h + 10;
          particle.opacity = 0.1 + Math.random() * 0.5;
        }

        // Wrap horizontally
        if (particle.x < -10) particle.x = w + 10;
        if (particle.x > w + 10) particle.x = -10;

        // Fade near edges
        const fadeZone = h * 0.15;
        let alpha = particle.opacity;
        if (particle.y < fadeZone) {
          alpha *= particle.y / fadeZone;
        }
        if (particle.y > h - fadeZone) {
          alpha *= (h - particle.y) / fadeZone;
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });
    resizeObserver.observe(canvas.parentElement!);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      resizeObserver.disconnect();
    };
  }, [count, createParticle]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        willChange: 'contents',
      }}
      aria-hidden="true"
    />
  );
}
