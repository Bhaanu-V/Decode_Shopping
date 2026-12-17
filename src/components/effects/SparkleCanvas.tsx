import React, { useEffect, useRef } from 'react';

interface SparkleCanvasProps {
  /** 'gold' for pink/ivory surfaces; 'ivory-rose' for deep burgundy/dark surfaces */
  variant?: 'gold' | 'ivory-rose';
  /** Density preset so hero is richer than subtle editorial accents */
  density?: 'hero' | 'section' | 'subtle';
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  phase: number;
  twinkleSpeed: number;
  life: number;
  maxLife: number;
  isStar: boolean;
  flashTimer: number;
  color: string;
  glowColor: string;
}

const GOLD_PALETTE = [
  { color: 'rgba(214, 180, 106, 1)', glow: 'rgba(214, 180, 106, 0.75)' },
  { color: 'rgba(234, 211, 156, 1)', glow: 'rgba(234, 211, 156, 0.7)' },
  { color: 'rgba(255, 248, 240, 0.95)', glow: 'rgba(214, 180, 106, 0.65)' },
  { color: 'rgba(201, 141, 131, 0.9)', glow: 'rgba(201, 141, 131, 0.55)' },
];

const IVORY_ROSE_PALETTE = [
  { color: 'rgba(255, 248, 240, 0.95)', glow: 'rgba(255, 248, 240, 0.7)' },
  { color: 'rgba(244, 199, 211, 0.95)', glow: 'rgba(232, 174, 187, 0.65)' },
  { color: 'rgba(214, 180, 106, 0.95)', glow: 'rgba(214, 180, 106, 0.7)' },
  { color: 'rgba(201, 141, 131, 0.9)', glow: 'rgba(201, 141, 131, 0.6)' },
];

export const SparkleCanvas: React.FC<SparkleCanvasProps> = ({
  variant = 'gold',
  density = 'section',
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = motionQuery.matches;

    let width = 0;
    let height = 0;
    let animationFrameId = 0;
    let isVisible = true;
    let isTabVisible = document.visibilityState === 'visible';
    let lastTime = performance.now();

    const palette = variant === 'gold' ? GOLD_PALETTE : IVORY_ROSE_PALETTE;

    const getParticleCount = (w: number): number => {
      const isMobile = w < 768;
      if (density === 'hero') return isMobile ? 28 : 56;
      if (density === 'section') return isMobile ? 16 : 32;
      return isMobile ? 10 : 20;
    };

    const createParticle = (w: number, h: number, randomLife = false): Particle => {
      const swatch = palette[Math.floor(Math.random() * palette.length)];
      const isStar = Math.random() < (density === 'hero' ? 0.22 : 0.14);
      const maxLife = 6 + Math.random() * 8;
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        radius: isStar ? 2.2 + Math.random() * 2.4 : 1 + Math.random() * 2.4,
        vx: (Math.random() - 0.5) * 10,
        vy: -(8 + Math.random() * 16),
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 1.4 + Math.random() * 2.4,
        life: randomLife ? Math.random() * maxLife : 0,
        maxLife,
        isStar,
        flashTimer: Math.random() < 0.25 ? Math.random() * 6 : -1,
        color: swatch.color,
        glowColor: swatch.glow,
      };
    };

    let particles: Particle[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = getParticleCount(width);
      if (particles.length === 0) {
        particles = Array.from({ length: targetCount }, () =>
          createParticle(width, height, true)
        );
      } else if (particles.length > targetCount) {
        particles = particles.slice(0, targetCount);
      } else {
        while (particles.length < targetCount) {
          particles.push(createParticle(width, height, true));
        }
      }
    };

    const drawFourPointStar = (
      x: number,
      y: number,
      size: number,
      alpha: number,
      color: string,
      glowColor: string
    ) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(x, y);
      ctx.shadowBlur = size * 3.5;
      ctx.shadowColor = glowColor;
      ctx.fillStyle = color;

      ctx.beginPath();
      const outer = size * 1.9;
      const inner = size * 0.36;
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? outer : inner;
        const angle = (i * Math.PI) / 4;
        const px = Math.cos(angle) * r;
        const py = Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const drawOrb = (
      x: number,
      y: number,
      radius: number,
      alpha: number,
      color: string,
      glowColor: string
    ) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.shadowBlur = radius * 4.2;
      ctx.shadowColor = glowColor;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const renderFrame = (dt: number, timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion) {
          p.life += dt;
          if (p.life >= p.maxLife || p.y < -20) {
            particles[i] = createParticle(width, height, false);
            particles[i].y = height * (0.3 + Math.random() * 0.72);
            continue;
          }
          const drift = Math.sin(timeSec * 0.75 + p.phase) * 6;
          p.x += (p.vx + drift) * dt;
          p.y += p.vy * dt;

          if (p.x < -15) p.x = width + 15;
          if (p.x > width + 15) p.x = -15;
        }

        // Smooth fade-in and fade-out lifecycle envelope
        const progress = p.life / p.maxLife;
        const envelope =
          progress < 0.2
            ? progress / 0.2
            : progress > 0.75
            ? Math.max(0, (1 - progress) / 0.25)
            : 1;

        const twinkle = prefersReducedMotion
          ? 0.55
          : 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(timeSec * p.twinkleSpeed + p.phase));

        let flashBoost = 0;
        if (!prefersReducedMotion && p.flashTimer >= 0) {
          p.flashTimer += dt;
          const flashWindow = p.flashTimer % 7.5;
          if (flashWindow < 0.45) {
            flashBoost = Math.sin((flashWindow / 0.45) * Math.PI) * 0.55;
          }
        }

        const alpha = Math.min(0.95, Math.max(0, envelope * twinkle * 0.8 + flashBoost));
        if (alpha <= 0.02) continue;

        const dynamicRadius = p.radius * (1 + flashBoost * 0.65);

        if (p.isStar || flashBoost > 0.32) {
          drawFourPointStar(p.x, p.y, dynamicRadius, alpha, p.color, p.glowColor);
        } else {
          drawOrb(p.x, p.y, dynamicRadius, alpha, p.color, p.glowColor);
        }
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (isVisible && isTabVisible) {
        renderFrame(dt, now / 1000);
      }

      if (!prefersReducedMotion && isVisible && isTabVisible) {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      cancelAnimationFrame(animationFrameId);
      lastTime = performance.now();
      if (prefersReducedMotion) {
        renderFrame(0, 1);
      } else if (isVisible && isTabVisible) {
        animationFrameId = requestAnimationFrame(tick);
      }
    };

    resize();
    startLoop();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion) renderFrame(0, 1);
    });
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible && isTabVisible) startLoop();
        else cancelAnimationFrame(animationFrameId);
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(canvas);

    const onVisibilityChange = () => {
      isTabVisible = document.visibilityState === 'visible';
      if (isVisible && isTabVisible) startLoop();
      else cancelAnimationFrame(animationFrameId);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
      startLoop();
    };
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, [variant, density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
};
