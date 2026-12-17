import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, MessageCircle, Sparkles } from 'lucide-react';
import { occasions } from '../data/occasions';
import { categories } from '../data/categories';
import { PageTransition } from '../components/layout/PageTransition';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SparkleCanvas } from '../components/effects/SparkleCanvas';
import { formatGeneralEnquiryMessage } from '../utils/whatsapp';
import { useWhatsApp } from '../context/WhatsAppContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export const OccasionsPage: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('all');
  const { sendEnquiry } = useWhatsApp();

  useDocumentMeta({
    title: 'Occasions | DECODE SHOPPING — Gifts for Every Milestone',
    description:
      'Discover curated gift experiences for Birthdays, Anniversaries, Weddings, Valentine’s Day, Baby Showers, Housewarming, Festivals, and Corporate Celebrations.',
  });

  const displayedOccasions =
    activeId === 'all' ? occasions : occasions.filter((o) => o.id === activeId);

  return (
    <PageTransition>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4C7D3]/45 via-[#FFF8F0] to-[#FFF8F0] pb-12 pt-28 sm:pt-36">
        <SparkleCanvas variant="gold" density="subtle" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Celebrate Every Chapter"
            title="Curated for Life's Cherished Occasions"
            description="Every milestone carries its own emotion. Choose an occasion below to explore tailored visual stories and recommended collections."
          />

          {/* Smooth Category Pill Switcher */}
          <div className="mt-9 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => setActiveId('all')}
              className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                activeId === 'all'
                  ? 'bg-[#682F43] text-[#FFF8F0] shadow-sm'
                  : 'border border-[#E8AEBB]/70 bg-[#FFF8F0] text-[#795B52] hover:border-[#D6B46A] hover:text-[#682F43]'
              }`}
            >
              All Occasions
            </button>
            {occasions.map((occ) => (
              <button
                key={occ.id}
                type="button"
                onClick={() => setActiveId(occ.id)}
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                  activeId === occ.id
                    ? 'bg-[#682F43] text-[#FFF8F0] shadow-sm'
                    : 'border border-[#E8AEBB]/70 bg-[#FFF8F0] text-[#795B52] hover:border-[#D6B46A] hover:text-[#682F43]'
                }`}
              >
                {occ.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FFF8F0] pb-24">
        <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
          {displayedOccasions.map((occ, idx) => {
            const reversed = idx % 2 === 1;
            const relatedCats = categories.filter((c) =>
              occ.recommendedCategories.includes(c.slug)
            );

            return (
              <motion.article
                key={occ.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden rounded-[2rem] border border-[#E8AEBB]/50 bg-[#F8EFE5]/60 shadow-[0_12px_36px_rgba(104,47,67,0.06)]"
              >
                <div className="grid items-center lg:grid-cols-12">
                  <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={occ.image}
                        alt={`${occ.title} luxury gift presentation`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  </div>

                  <div className={`p-7 sm:p-10 lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                    <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.2em] text-[#C98D83]">
                      <Sparkles className="h-3.5 w-3.5 text-[#D6B46A]" />
                      <span>{occ.subtitle}</span>
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-semibold text-[#682F43] sm:text-4xl">
                      {occ.title}
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-[#795B52] sm:text-base">
                      {occ.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {occ.highlights.map((hl) => (
                        <li key={hl} className="flex items-center gap-2 text-sm text-[#682F43]">
                          <Check className="h-4 w-4 shrink-0 text-[#D6B46A]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    {relatedCats.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-2">
                        {relatedCats.map((rc) => (
                          <Link
                            key={rc.id}
                            to={`/collections/${rc.slug}`}
                            className="rounded-full border border-[#D6B46A]/55 bg-[#FFF8F0] px-3.5 py-1.5 text-xs font-medium text-[#682F43] transition hover:bg-[#F4C7D3]/45"
                          >
                            {rc.title}
                          </Link>
                        ))}
                      </div>
                    )}

                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link
                        to="/customize"
                        className="shimmer-sweep inline-flex items-center gap-2 rounded-full bg-[#682F43] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FFF8F0] transition hover:bg-[#4B1F2F]"
                      >
                        <span>Plan This Occasion</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#EAD39C]" />
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          sendEnquiry(formatGeneralEnquiryMessage(`${occ.title} gifting curation`))
                        }
                        className="inline-flex items-center gap-2 rounded-full border border-[#D6B46A] bg-[#FFF8F0] px-5 py-3 text-xs font-medium text-[#682F43] transition hover:bg-[#F4C7D3]/35"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#D6B46A]" />
                        <span>Enquire</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </PageTransition>
  );
};
