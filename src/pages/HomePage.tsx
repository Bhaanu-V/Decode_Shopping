import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Gift,
  Heart,
  Instagram,
  MessageCircle,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { SparkleCanvas } from '../components/effects/SparkleCanvas';
import { KenBurnsHero } from '../components/effects/KenBurnsHero';
import { Reveal } from '../components/ui/Reveal';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PageTransition } from '../components/layout/PageTransition';
import { categories } from '../data/categories';
import { galleryItems } from '../data/gallery';
import { siteConfig } from '../config/siteConfig';
import { formatGeneralEnquiryMessage } from '../utils/whatsapp';
import { useWhatsApp } from '../context/WhatsAppContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const HERO_SLIDES = [
  {
    src: '/images/hero-gift-box-1.jpg',
    alt: 'Blush pink luxury gift box tied with a champagne-gold satin ribbon bow surrounded by glowing golden sparkles',
    objectPosition: 'center center',
  },
  {
    src: '/images/hero-gift-box-2.jpg',
    alt: 'Soft rose velvet keepsake gift box resting on cream silk with shimmering champagne-gold particles',
    objectPosition: 'center center',
  },
  {
    src: '/images/hero-gift-box-3.jpg',
    alt: 'Stacked blush pink and ivory textured gift boxes with satin ribbons and soft golden bokeh',
    objectPosition: 'center center',
  },
];

const SIGNATURE_CREATIONS = [
  {
    title: 'Luxury Gift Hampers',
    subtitle: 'Satin-Lined Keepsake Boxes',
    description:
      'Layered silk-lined hampers bringing together artisanal treats, botanical scents, and timeless keepsakes wrapped in blush and champagne gold.',
    image: '/images/hero-gift-box-1.jpg',
    link: '/collections/luxury-gift-hampers',
  },
  {
    title: 'Personalized Gifts',
    subtitle: 'Monograms & Wax-Sealed Notes',
    description:
      'Thoughtfully tailored keepsakes featuring recipient initials, bespoke ribbon colors, and hand-stamped wax seals that honor their story.',
    image: '/images/brand-story.jpg',
    link: '/collections/personalized-gifts',
  },
  {
    title: 'Special Arrangements',
    subtitle: 'Garden Blooms & Gold Truffles',
    description:
      'Romantic flower bouquets wrapped in textured ivory paper paired seamlessly with gold-dusted confections and curated gift boxes.',
    image: '/images/flower-bouquet.jpg',
    link: '/collections/flower-bouquets',
  },
];

export const HomePage: React.FC = () => {
  const { sendEnquiry } = useWhatsApp();
  const featuredCategories = categories.filter((c) => c.featured).slice(0, 6);
  const previewGallery = galleryItems.slice(0, 6);

  useDocumentMeta({
    title: 'DECODE SHOPPING | Every Gift Has a Story — Luxury Gift Boutique',
    description:
      'Thoughtfully chosen gifts, luxury hampers, bespoke gift boxes, floral bouquets, and curated decor. Experience the art of gifting at Decode Shopping.',
  });

  return (
    <PageTransition>
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative flex min-h-[94vh] items-center overflow-hidden pt-20">
        <KenBurnsHero slides={HERO_SLIDES} intervalMs={8500} />
        <SparkleCanvas variant="gold" density="hero" className="z-10" />

        <div className="relative z-20 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D6B46A]/60 bg-[#FFF8F0]/85 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-[#682F43] shadow-sm backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D6B46A]" />
              <span>Bespoke Gift Boutique &amp; Decor</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#682F43] sm:text-6xl lg:text-[4.25rem]"
            >
              Every Gift Has a{' '}
              <span className="italic text-[#C98D83] drop-shadow-[0_2px_10px_rgba(255,248,240,0.9)]">
                Story.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#682F43]/90 sm:text-lg"
            >
              Thoughtfully chosen gifts, beautiful surprises and unforgettable moments. Discover the
              art of making someone feel special.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/collections"
                className="shimmer-sweep inline-flex items-center gap-2.5 rounded-full bg-[#682F43] px-7 py-3.5 text-sm font-medium tracking-wide text-[#FFF8F0] shadow-[0_14px_34px_rgba(104,47,67,0.28)] transition hover:-translate-y-0.5 hover:bg-[#4B1F2F]"
              >
                <span>Explore Collections</span>
                <ArrowRight className="h-4 w-4 text-[#EAD39C]" />
              </Link>

              <Link
                to="/customize"
                className="inline-flex items-center gap-2 rounded-full border border-[#D6B46A] bg-[#FFF8F0]/90 px-7 py-3.5 text-sm font-medium tracking-wide text-[#682F43] shadow-sm backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-[#F4C7D3]/45"
              >
                <Wand2 className="h-4 w-4 text-[#D6B46A]" />
                <span>Create Your Gift</span>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Animated Scroll Indicator */}
        <motion.a
          href="#brand-story"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.15, duration: 0.8 }}
          aria-label="Scroll to brand story"
          className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.25em] text-[#682F43]/80 transition hover:text-[#682F43]"
        >
          <span>Unwrap the Story</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-4 w-4 text-[#D6B46A]" />
          </motion.span>
        </motion.a>
      </section>

      {/* 2. BRAND INTRODUCTION */}
      <section
        id="brand-story"
        className="relative overflow-hidden bg-[#FFF8F0] py-20 sm:py-28"
      >
        <SparkleCanvas variant="gold" density="subtle" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-3 rounded-[2rem] border border-[#D6B46A]/45 bg-[#F4C7D3]/20 -rotate-2" />
                <div className="relative overflow-hidden rounded-[1.8rem] border border-[#E8AEBB]/60 bg-[#F8EFE5] shadow-xl">
                  <img
                    src="/images/brand-story.jpg"
                    alt="Hand-tied blush pink gift box with champagne gold ribbon and wax seal on linen"
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover transition duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="absolute -bottom-5 -right-4 hidden rounded-2xl border border-[#D6B46A]/50 bg-[#FFF8F0]/95 px-5 py-3.5 shadow-lg backdrop-blur-md sm:block">
                  <p className="font-editorial text-lg italic text-[#682F43]">
                    “Wrapped with intention, remembered forever.”
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <SectionHeading
                align="left"
                eyebrow="Our Philosophy"
                title="More Than a Gift. A Feeling."
              />
              <Reveal delay={0.12}>
                <p className="mt-6 text-base leading-relaxed text-[#795B52] sm:text-lg">
                  At Decode Shopping, a gift is never just an object—it is the quiet excitement of
                  untying a silky champagne ribbon, the warmth of a personal note sealed in gold
                  wax, and the joy of seeing someone feel truly understood.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#795B52]">
                  Each hamper, bouquet, and decor accent is thoughtfully curated to feel delicate,
                  timeless, and deeply personal—turning every birthday, milestone, and spontaneous
                  gesture into a treasured memory.
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-8 grid grid-cols-2 gap-4 border-y border-[#E8AEBB]/45 py-6">
                  <div>
                    <p className="font-display text-2xl font-semibold text-[#682F43]">14+</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#795B52]">
                      Curated Gift Categories
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-semibold text-[#682F43]">100%</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#795B52]">
                      Personal Consultation
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.26}>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 rounded-full border border-[#682F43]/25 bg-[#F8EFE5] px-6 py-3 text-sm font-medium text-[#682F43] transition hover:border-[#D6B46A] hover:bg-[#F4C7D3]/35"
                  >
                    <span>Read Our Story</span>
                    <ArrowRight className="h-4 w-4 text-[#C98D83]" />
                  </Link>
                  <Link
                    to="/customize"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#682F43] underline decoration-[#D6B46A] underline-offset-4 transition hover:text-[#C98D83]"
                  >
                    <span>Build a Custom Gift Box</span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED COLLECTIONS */}
      <section className="relative bg-[#F8EFE5] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Curated Categories"
              title="Featured Collections"
              description="Explore signature keepsake boxes, floral pairings, and bespoke decor designed for life's brightest moments."
            />
            <Reveal delay={0.1}>
              <Link
                to="/collections"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#D6B46A] bg-[#FFF8F0] px-6 py-3 text-sm font-medium text-[#682F43] shadow-sm transition hover:bg-[#F4C7D3]/35"
              >
                <span>View All 14 Collections</span>
                <ArrowRight className="h-4 w-4 text-[#D6B46A]" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCategories.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  to={`/collections/${cat.slug}`}
                  className="group relative block overflow-hidden rounded-3xl border border-[#E8AEBB]/50 bg-[#FFF8F0] shadow-[0_12px_32px_rgba(104,47,67,0.06)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#D6B46A] hover:shadow-[0_20px_48px_rgba(104,47,67,0.12)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={cat.coverImage}
                      alt={cat.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#4B1F2F]/75 via-[#4B1F2F]/15 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full border border-[#FFF8F0]/45 bg-[#FFF8F0]/90 px-3 py-1 text-[11px] font-medium text-[#682F43] backdrop-blur-sm">
                      {cat.accentTag}
                    </span>
                    <div className="absolute inset-x-5 bottom-5 text-[#FFF8F0]">
                      <h3 className="font-display text-2xl font-semibold">{cat.title}</h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#F8EFE5]/90 sm:text-sm">
                        {cat.shortDescription}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#EAD39C]">
                        Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE GIFTING (DARK BURGUNDY + IVORY/ROSE-GOLD SPARKLES) */}
      <section className="relative overflow-hidden bg-[#682F43] py-20 text-[#FFF8F0] sm:py-28">
        <SparkleCanvas variant="ivory-rose" density="section" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            light
            eyebrow="Signature Boutique Craft"
            title="The Art of Luxury Gifting"
            description="Three signature ways we craft unforgettable reveals—from lush hampers to deeply personal keepsake boxes."
          />

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {SIGNATURE_CREATIONS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.1}>
                <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#D6B46A]/35 bg-[#4B1F2F]/65 backdrop-blur-md transition-all duration-500 hover:-translate-y-1.5 hover:border-[#D6B46A]/80">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#4B1F2F]/80 via-transparent to-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#EAD39C]">
                        {item.subtitle}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-[#FFF8F0]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#F8EFE5]/80">
                        {item.description}
                      </p>
                    </div>
                    <Link
                      to={item.link}
                      className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#F4C7D3] transition hover:text-[#EAD39C]"
                    >
                      <span>Discover Collection</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. GALLERY PREVIEW */}
      <section className="bg-[#FFF8F0] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Visual Moments"
            title="Inside the Gift Atelier"
            description="A glimpse into our textures, ribbons, floral wraps, and keepsake boxes crafted for memorable unboxings."
          />

          <div className="mt-12 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
            {previewGallery.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05} className="break-inside-avoid">
                <Link
                  to="/gallery"
                  className="group relative block overflow-hidden rounded-2xl border border-[#E8AEBB]/45 bg-[#F8EFE5] shadow-sm"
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
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#4B1F2F]/80 via-[#4B1F2F]/15 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#EAD39C]">
                      {item.category}
                    </span>
                    <p className="mt-1 font-display text-lg font-medium text-[#FFF8F0]">
                      {item.title}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-[#D6B46A] bg-[#F8EFE5] px-7 py-3 text-sm font-medium text-[#682F43] transition hover:bg-[#F4C7D3]/40"
            >
              <span>Explore Full Gallery</span>
              <ArrowRight className="h-4 w-4 text-[#D6B46A]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. INSTAGRAM SHOWCASE */}
      <section className="border-y border-[#E8AEBB]/40 bg-[#F8EFE5] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#C98D83]">
                <Instagram className="h-3.5 w-3.5 text-[#D6B46A]" />
                <span>{siteConfig.social.instagramHandle}</span>
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#682F43] sm:text-3xl">
                Follow Our Latest Unboxings &amp; Styling
              </h2>
            </div>

            <a
              href={siteConfig.social.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#682F43] px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] text-[#FFF8F0] transition hover:bg-[#4B1F2F]"
            >
              <Instagram className="h-4 w-4 text-[#EAD39C]" />
              <span>Visit Instagram</span>
            </a>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {previewGallery.map((tile) => (
              <a
                key={`ig-${tile.id}`}
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-2xl border border-[#E8AEBB]/45 bg-[#FFF8F0]"
              >
                <img
                  src={tile.image}
                  alt={tile.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-[#682F43]/45 opacity-0 transition group-hover:opacity-100">
                  <Heart className="h-5 w-5 text-[#FFF8F0]" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F4C7D3]/55 via-[#FFF8F0] to-[#F8EFE5] py-24 sm:py-32">
        <SparkleCanvas variant="gold" density="section" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#D6B46A]/65 bg-[#FFF8F0] text-[#682F43] shadow-sm">
              <Gift className="h-6 w-6 text-[#D6B46A]" />
            </div>
            <h2 className="font-display text-3xl font-semibold text-[#682F43] sm:text-5xl">
              Make Someone&apos;s Day Unforgettable.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#795B52] sm:text-lg">
              Have a celebration coming up or a custom idea in mind? Let&apos;s craft a gift box as
              meaningful as the person receiving it.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/customize"
                className="shimmer-sweep inline-flex items-center gap-2.5 rounded-full bg-[#682F43] px-8 py-4 text-sm font-medium tracking-wide text-[#FFF8F0] shadow-[0_14px_34px_rgba(104,47,67,0.26)] transition hover:-translate-y-0.5 hover:bg-[#4B1F2F]"
              >
                <Sparkles className="h-4 w-4 text-[#EAD39C]" />
                <span>Let&apos;s Create Something Special</span>
              </Link>

              <button
                type="button"
                onClick={() =>
                  sendEnquiry(formatGeneralEnquiryMessage('Creating a bespoke gift surprise'))
                }
                className="inline-flex items-center gap-2 rounded-full border border-[#D6B46A] bg-[#FFF8F0]/90 px-7 py-4 text-sm font-medium text-[#682F43] transition hover:bg-[#F4C7D3]/40"
              >
                <MessageCircle className="h-4 w-4 text-[#D6B46A]" />
                <span>Chat on WhatsApp</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
};
