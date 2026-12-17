import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Gift, Heart, MessageCircle, Sparkles, Wand2 } from 'lucide-react';
import { aboutContent } from '../data/about';
import { PageTransition } from '../components/layout/PageTransition';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { SparkleCanvas } from '../components/effects/SparkleCanvas';
import { formatGeneralEnquiryMessage } from '../utils/whatsapp';
import { useWhatsApp } from '../context/WhatsAppContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const PILLAR_ICONS = [Gift, Sparkles, Heart, Wand2];

export const AboutPage: React.FC = () => {
  const { sendEnquiry } = useWhatsApp();

  useDocumentMeta({
    title: 'About | DECODE SHOPPING — Our Gifting Philosophy',
    description:
      'Discover the philosophy, craftsmanship, and personal touch behind Decode Shopping—where every gift box is curated to tell a meaningful story.',
  });

  return (
    <PageTransition>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4C7D3]/45 via-[#FFF8F0] to-[#FFF8F0] pb-14 pt-28 sm:pt-36">
        <SparkleCanvas variant="gold" density="subtle" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="About Decode Shopping"
            title={aboutContent.heroTitle}
            description={aboutContent.heroSubtitle}
          />
        </div>
      </section>

      {/* Editorial Story */}
      <section className="bg-[#FFF8F0] pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="overflow-hidden rounded-[2rem] border border-[#D6B46A]/45 bg-[#F8EFE5] shadow-xl">
                <img
                  src="/images/brand-story.jpg"
                  alt="Decode Shopping boutique gift wrapping table"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            </Reveal>

            <div className="space-y-5 lg:col-span-7">
              <Reveal delay={0.08}>
                <h2 className="font-display text-3xl font-semibold text-[#682F43] sm:text-4xl">
                  Crafted Around Sentiment, Texture &amp; Delight
                </h2>
              </Reveal>
              {aboutContent.storyParagraphs.map((paragraph, i) => (
                <Reveal key={paragraph.slice(0, 24)} delay={0.12 + i * 0.06}>
                  <p className="text-base leading-relaxed text-[#795B52] sm:text-lg">
                    {paragraph}
                  </p>
                </Reveal>
              ))}

              <Reveal delay={0.3}>
                <div className="flex flex-wrap gap-4 pt-3">
                  <Link
                    to="/customize"
                    className="shimmer-sweep inline-flex items-center gap-2 rounded-full bg-[#682F43] px-7 py-3.5 text-sm font-medium text-[#FFF8F0] shadow-md transition hover:bg-[#4B1F2F]"
                  >
                    <span>Design a Custom Gift</span>
                    <ArrowRight className="h-4 w-4 text-[#EAD39C]" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => sendEnquiry(formatGeneralEnquiryMessage())}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D6B46A] bg-[#F8EFE5] px-6 py-3.5 text-sm font-medium text-[#682F43] transition hover:bg-[#F4C7D3]/35"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D6B46A]" />
                    <span>Connect With Us</span>
                  </button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Decode Shopping Special */}
      <section className="relative overflow-hidden bg-[#682F43] py-20 text-[#FFF8F0]">
        <SparkleCanvas variant="ivory-rose" density="subtle" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            light
            eyebrow="What Sets Us Apart"
            title="The Decode Shopping Signature"
            description="Every detail—from ribbon tension to handwritten sentiments—is guided by warmth and boutique care."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {aboutContent.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <Reveal key={pillar.title} delay={idx * 0.08}>
                  <div className="h-full rounded-3xl border border-[#D6B46A]/35 bg-[#4B1F2F]/65 p-6 backdrop-blur-md">
                    <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF8F0]/10 text-[#EAD39C]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#FFF8F0]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#F8EFE5]/80">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
