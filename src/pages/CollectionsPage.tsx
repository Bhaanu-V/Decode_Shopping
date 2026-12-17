import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { Product } from '../types';
import { PageTransition } from '../components/layout/PageTransition';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ProductCard } from '../components/products/ProductCard';
import { ProductQuickViewModal } from '../components/products/ProductQuickViewModal';
import { SparkleCanvas } from '../components/effects/SparkleCanvas';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export const CollectionsPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'name-asc' | 'name-desc'>('featured');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const activeCategory = useMemo(
    () => (slug ? categories.find((c) => c.slug === slug) ?? null : null),
    [slug]
  );

  useDocumentMeta({
    title: activeCategory
      ? `${activeCategory.title} | DECODE SHOPPING`
      : 'Collections | DECODE SHOPPING — Bespoke Gift Boutique',
    description: activeCategory
      ? activeCategory.shortDescription
      : 'Explore 14 curated gift & decor collections at Decode Shopping—from luxury gift hampers and flower bouquets to personalized keepsakes.',
  });

  const occasionOptions = useMemo(() => {
    const tags = new Set<string>(['All']);
    products.forEach((p) => p.occasionTags.forEach((t) => tags.add(t)));
    return Array.from(tags);
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      if (activeCategory && item.categorySlug !== activeCategory.slug) return false;
      if (selectedOccasion !== 'All' && !item.occasionTags.includes(selectedOccasion)) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q) ||
        item.styleTag.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    if (sortBy === 'name-desc') {
      return [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    return [...list].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [activeCategory, searchQuery, selectedOccasion, sortBy]);

  const relatedProducts = useMemo(() => {
    if (!quickViewProduct) return [];
    return products
      .filter((p) => p.id !== quickViewProduct.id)
      .slice(0, 3);
  }, [quickViewProduct]);

  return (
    <PageTransition>
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4C7D3]/45 via-[#FFF8F0] to-[#FFF8F0] pb-12 pt-28 sm:pt-36">
        <SparkleCanvas variant="gold" density="subtle" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {activeCategory ? (
            <div className="mx-auto max-w-3xl text-center">
              <Link
                to="/collections"
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D6B46A]/50 bg-[#FFF8F0] px-4 py-1.5 text-xs font-medium text-[#682F43] transition hover:bg-[#F4C7D3]/35"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[#D6B46A]" />
                <span>All 14 Collections</span>
              </Link>
              <h1 className="font-display text-4xl font-semibold text-[#682F43] sm:text-5xl">
                {activeCategory.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[#795B52] sm:text-lg">
                {activeCategory.shortDescription}
              </p>
            </div>
          ) : (
            <SectionHeading
              eyebrow="14 Curated Categories"
              title="Boutique Gift & Decor Collections"
              description="Browse by gifting category or filter our curated creations below. Every piece can be tailored with personal notes, ribbon palettes, and bespoke keepsakes."
            />
          )}
        </div>
      </section>

      {/* 14 Category Cards Grid (shown on /collections overview) */}
      {!activeCategory && (
        <section className="bg-[#FFF8F0] pb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {categories.map((cat, idx) => (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.55, delay: Math.min(idx * 0.04, 0.25) }}
                >
                  <Link
                    to={`/collections/${cat.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#E8AEBB]/45 bg-[#F8EFE5]/60 transition-all duration-400 hover:-translate-y-1 hover:border-[#D6B46A] hover:bg-[#FFF8F0] hover:shadow-[0_16px_38px_rgba(104,47,67,0.1)]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={cat.coverImage}
                        alt={cat.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-[#FFF8F0]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#682F43] backdrop-blur-sm">
                        {cat.accentTag}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <h2 className="font-display text-xl font-semibold text-[#682F43]">
                          {cat.title}
                        </h2>
                        <p className="mt-2 text-xs leading-relaxed text-[#795B52] sm:text-sm">
                          {cat.shortDescription}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.16em] text-[#C98D83] transition group-hover:text-[#682F43]">
                        Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Search, Filter, Sort & Product Showcase */}
      <section className="border-t border-[#E8AEBB]/35 bg-[#F8EFE5]/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col gap-4 rounded-3xl border border-[#E8AEBB]/50 bg-[#FFF8F0] p-4 shadow-sm sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C98D83]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search hampers, bouquets, personalized gifts..."
                aria-label="Search gift creations"
                className="w-full rounded-full border border-[#E8AEBB]/60 bg-[#F8EFE5]/60 py-2.5 pl-11 pr-4 text-sm text-[#682F43] placeholder:text-[#795B52]/70 focus:border-[#D6B46A] focus:bg-[#FFF8F0] focus:outline-none"
              />
            </div>

            {/* Occasion Filter & Sort */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-[#D6B46A]" />
                <label htmlFor="occasion-filter" className="sr-only">
                  Filter by occasion
                </label>
                <select
                  id="occasion-filter"
                  value={selectedOccasion}
                  onChange={(e) => setSelectedOccasion(e.target.value)}
                  className="rounded-full border border-[#E8AEBB]/60 bg-[#F8EFE5]/70 px-4 py-2 text-xs font-medium text-[#682F43] focus:border-[#D6B46A] focus:outline-none"
                >
                  {occasionOptions.map((occ) => (
                    <option key={occ} value={occ}>
                      {occ === 'All' ? 'All Occasions' : occ}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="sort-select" className="sr-only">
                  Sort creations
                </label>
                <select
                  id="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'featured' | 'name-asc' | 'name-desc')}
                  className="rounded-full border border-[#E8AEBB]/60 bg-[#F8EFE5]/70 px-4 py-2 text-xs font-medium text-[#682F43] focus:border-[#D6B46A] focus:outline-none"
                >
                  <option value="featured">Sort: Featured Curations</option>
                  <option value="name-asc">Sort: Name (A – Z)</option>
                  <option value="name-desc">Sort: Name (Z – A)</option>
                </select>
              </div>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-[#E8AEBB]/50 bg-[#FFF8F0] px-6 py-16 text-center">
              <Sparkles className="mx-auto h-8 w-8 text-[#D6B46A]" />
              <h3 className="mt-4 font-display text-2xl font-semibold text-[#682F43]">
                No matching creations found
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#795B52]">
                Try clearing your search filter, or design a completely bespoke gift tailored to your occasion.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedOccasion('All');
                  }}
                  className="rounded-full border border-[#D6B46A] px-5 py-2.5 text-xs font-medium text-[#682F43] hover:bg-[#F4C7D3]/35"
                >
                  Reset Filters
                </button>
                <Link
                  to="/customize"
                  className="rounded-full bg-[#682F43] px-5 py-2.5 text-xs font-medium text-[#FFF8F0] hover:bg-[#4B1F2F]"
                >
                  Customize a Gift
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={idx}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <ProductQuickViewModal
        product={quickViewProduct}
        relatedProducts={relatedProducts}
        onClose={() => setQuickViewProduct(null)}
        onSelectProduct={setQuickViewProduct}
      />
    </PageTransition>
  );
};
