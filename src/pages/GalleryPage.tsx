import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Play, Sparkles, X } from 'lucide-react';
import { galleryItems, reelHighlights } from '../data/gallery';
import { GalleryItem, ReelHighlight } from '../types';
import { PageTransition } from '../components/layout/PageTransition';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SparkleCanvas } from '../components/effects/SparkleCanvas';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const GALLERY_CATEGORIES = ['All', 'Hampers', 'Florals', 'Personalized', 'Celebrations', 'Decor'] as const;

export const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<(typeof GALLERY_CATEGORIES)[number]>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const [activeReel, setActiveReel] = useState<ReelHighlight | null>(null);

  useDocumentMeta({
    title: 'Gallery | DECODE SHOPPING — Visual Atelier & Reels',
    description:
      'Explore the Decode Shopping visual gallery featuring luxury blush gift boxes, satin ribbon craftsmanship, bouquets, and curated highlights.',
  });

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return galleryItems;
    return galleryItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const currentIdx = lightboxItem
    ? filteredItems.findIndex((i) => i.id === lightboxItem.id)
    : -1;

  const navigateLightbox = (dir: -1 | 1) => {
    if (filteredItems.length === 0 || currentIdx < 0) return;
    const nextIdx = (currentIdx + dir + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  };

  useEffect(() => {
    if (!lightboxItem && !activeReel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
        setActiveReel(null);
      } else if (lightboxItem && e.key === 'ArrowRight') {
        navigateLightbox(1);
      } else if (lightboxItem && e.key === 'ArrowLeft') {
        navigateLightbox(-1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <PageTransition>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4C7D3]/45 via-[#FFF8F0] to-[#FFF8F0] pb-12 pt-28 sm:pt-36">
        <SparkleCanvas variant="gold" density="subtle" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Visual Archive"
            title="Curated Moments & Craftsmanship"
            description="Every ribbon bow, floral wrap, and keepsake reveal photographed in our boutique aesthetic. Tap any photograph for a full-screen view."
          />

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {GALLERY_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-5 py-2 text-xs font-medium transition ${
                  selectedCategory === cat
                    ? 'bg-[#682F43] text-[#FFF8F0] shadow-sm'
                    : 'border border-[#E8AEBB]/70 bg-[#FFF8F0] text-[#795B52] hover:border-[#D6B46A] hover:text-[#682F43]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Masonry Layout */}
      <section className="bg-[#FFF8F0] pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
            {filteredItems.map((item) => (
              <motion.button
                key={item.id}
                layout
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group relative block w-full break-inside-avoid overflow-hidden rounded-3xl border border-[#E8AEBB]/50 bg-[#F8EFE5] text-left shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    item.aspect === 'portrait'
                      ? 'aspect-[3/4]'
                      : item.aspect === 'landscape'
                      ? 'aspect-[4/3]'
                      : 'aspect-square'
                  }`}
                />
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#4B1F2F]/80 via-[#4B1F2F]/15 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex justify-end">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF8F0]/90 text-[#682F43]">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#EAD39C]">
                      {item.category}
                    </span>
                    <h2 className="mt-1 font-display text-lg font-semibold text-[#FFF8F0]">
                      {item.title}
                    </h2>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Reels / Stories Section */}
      <section className="relative overflow-hidden bg-[#682F43] py-20 text-[#FFF8F0]">
        <SparkleCanvas variant="ivory-rose" density="subtle" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            light
            eyebrow="Atelier Stories"
            title="Reels & Unboxing Moments"
            description="Step behind the satin ribbon with curated motion stories from the Decode Shopping wrapping table."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reelHighlights.map((reel) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => setActiveReel(reel)}
                className="group relative overflow-hidden rounded-3xl border border-[#D6B46A]/40 bg-[#4B1F2F] text-left shadow-xl transition hover:-translate-y-1 hover:border-[#D6B46A]"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img
                    src={reel.coverImage}
                    alt={reel.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#4B1F2F]/90 via-[#4B1F2F]/25 to-transparent" />
                  <div className="absolute left-4 top-4 rounded-full bg-[#FFF8F0]/90 px-3 py-1 text-[11px] font-medium text-[#682F43]">
                    {reel.tag} · {reel.duration}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#EAD39C]/70 bg-[#682F43]/80 text-[#FFF8F0] backdrop-blur-sm transition group-hover:scale-110">
                      <Play className="ml-0.5 h-5 w-5 fill-current text-[#EAD39C]" />
                    </span>
                  </div>
                  <div className="absolute inset-x-5 bottom-5">
                    <h3 className="font-display text-xl font-semibold text-[#FFF8F0]">
                      {reel.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#F8EFE5]/80">
                      {reel.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2C101B]/90 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF8F0]/15 text-[#FFF8F0] transition hover:bg-[#FFF8F0]/30"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox(-1);
              }}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFF8F0]/15 text-[#FFF8F0] transition hover:bg-[#FFF8F0]/30"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox(1);
              }}
              aria-label="Next image"
              className="absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#FFF8F0]/15 text-[#FFF8F0] transition hover:bg-[#FFF8F0]/30"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              key={lightboxItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl overflow-hidden rounded-3xl border border-[#D6B46A]/45 bg-[#FFF8F0] shadow-2xl"
            >
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="max-h-[72vh] w-full object-contain bg-[#F8EFE5]"
              />
              <div className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center">
                <div>
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#C98D83]">
                    {lightboxItem.category}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#682F43]">
                    {lightboxItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#795B52]">{lightboxItem.caption}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reel Story Preview Modal */}
      <AnimatePresence>
        {activeReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveReel(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#2C101B]/85 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-[#D6B46A]/55 bg-[#682F43] text-[#FFF8F0] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label="Close reel preview"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#4B1F2F]/80 text-[#FFF8F0]"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={activeReel.coverImage}
                  alt={activeReel.title}
                  className="h-full w-full object-cover animate-ken-burns"
                />
                <SparkleCanvas variant="gold" density="hero" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#4B1F2F] via-transparent to-transparent" />
                <div className="absolute inset-x-6 bottom-6 z-10">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF8F0]/15 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#EAD39C] backdrop-blur-sm">
                    <Sparkles className="h-3 w-3" /> {activeReel.tag}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold">{activeReel.title}</h3>
                  <p className="mt-2 text-sm text-[#F8EFE5]/85">{activeReel.description}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
};
