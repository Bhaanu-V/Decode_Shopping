import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface KenBurnsSlide {
  src: string;
  alt: string;
  objectPosition?: string;
}

interface KenBurnsHeroProps {
  slides: KenBurnsSlide[];
  intervalMs?: number;
}

export const KenBurnsHero: React.FC<KenBurnsHeroProps> = ({
  slides,
  intervalMs = 8500,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [slides.length, intervalMs]);

  const currentSlide = slides[activeIndex] ?? slides[0];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#F8EFE5]">
      <AnimatePresence mode="sync">
        <motion.div
          key={currentSlide.src}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 2.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={currentSlide.src}
            alt={currentSlide.alt}
            style={{ objectPosition: currentSlide.objectPosition ?? 'center center' }}
            className="h-full w-full object-cover animate-ken-burns"
          />
        </motion.div>
      </AnimatePresence>

      {/* Editorial depth gradients preserving text legibility while showcasing the pink gift box */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(95deg, rgba(255, 248, 240, 0.90) 0%, rgba(255, 248, 240, 0.72) 38%, rgba(244, 199, 211, 0.16) 72%, rgba(104, 47, 67, 0.12) 100%)',
        }}
      />
      <div
        className="absolute inset-0 md:hidden"
        style={{
          background:
            'linear-gradient(180deg, rgba(255, 248, 240, 0.85) 0%, rgba(255, 248, 240, 0.65) 55%, rgba(244, 199, 211, 0.35) 100%)',
        }}
      />
      {/* Subtle champagne ambient vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 72% 45%, rgba(214, 180, 106, 0.15) 0%, transparent 55%)',
        }}
      />
    </div>
  );
};
