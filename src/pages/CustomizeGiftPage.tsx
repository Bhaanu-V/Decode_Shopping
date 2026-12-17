import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Calendar, Gift, Heart, MessageCircle, Sparkles, Wand2 } from 'lucide-react';
import { categories } from '../data/categories';
import { PageTransition } from '../components/layout/PageTransition';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SparkleCanvas } from '../components/effects/SparkleCanvas';
import { CustomGiftPayload, formatCustomGiftEnquiryMessage } from '../utils/whatsapp';
import { useWhatsApp } from '../context/WhatsAppContext';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const OCCASION_CHOICES = [
  'Birthday',
  'Anniversary',
  'Wedding',
  "Valentine's Day",
  'Baby Shower',
  'Housewarming',
  'Festival',
  'Corporate Celebration',
  'Just Because Surprise',
];

const STYLE_CHOICES = [
  'Blush Pink & Champagne Gold',
  'Romantic Rose Velvet',
  'Warm Ivory Minimalist',
  'Deep Burgundy & Festive Gold',
  'Pastel Floral Garden',
];

const BUDGET_CHOICES = [
  'Prefer to discuss on consultation',
  'Intimate Keepsake Tier',
  'Signature Luxury Hamper Tier',
  'Grand Celebration / Multi-Box Tier',
];

export const CustomizeGiftPage: React.FC = () => {
  const { sendEnquiry } = useWhatsApp();

  useDocumentMeta({
    title: 'Customize a Gift | DECODE SHOPPING — Interactive Gift Builder',
    description:
      'Design a personalized gift box with your chosen occasion, style, recipient name, custom note, and preferred delivery date.',
  });

  const todayIso = new Date().toISOString().split('T')[0];

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CustomGiftPayload>({
    defaultValues: {
      occasion: 'Birthday',
      category: 'Luxury Gift Hampers',
      style: 'Blush Pink & Champagne Gold',
      recipientName: '',
      personalMessage: '',
      customization: '',
      budgetRange: 'Prefer to discuss on consultation',
      preferredDate: '',
    },
  });

  const watched = watch();

  const onSubmit = (data: CustomGiftPayload) => {
    const message = formatCustomGiftEnquiryMessage(data);
    sendEnquiry(message);
  };

  return (
    <PageTransition>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4C7D3]/45 via-[#FFF8F0] to-[#FFF8F0] pb-12 pt-28 sm:pt-36">
        <SparkleCanvas variant="gold" density="subtle" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Bespoke Gift Atelier"
            title="Create Your Custom Gift"
            description="Select every thoughtful detail below. Watch your gift summary come alive and send your bespoke brief straight to our gifting concierge."
          />
        </div>
      </section>

      <section className="bg-[#FFF8F0] pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Interactive Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="space-y-6 rounded-3xl border border-[#E8AEBB]/55 bg-[#F8EFE5]/60 p-6 shadow-sm sm:p-8 lg:col-span-7"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                {/* Occasion */}
                <div>
                  <label htmlFor="cg-occasion" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#682F43]">
                    1. Select Occasion *
                  </label>
                  <select
                    id="cg-occasion"
                    {...register('occasion', { required: 'Please choose an occasion.' })}
                    className="w-full rounded-2xl border border-[#E8AEBB]/70 bg-[#FFF8F0] px-4 py-3 text-sm text-[#682F43] focus:border-[#D6B46A] focus:outline-none"
                  >
                    {OCCASION_CHOICES.map((occ) => (
                      <option key={occ} value={occ}>
                        {occ}
                      </option>
                    ))}
                  </select>
                  {errors.occasion && (
                    <p className="mt-1 text-xs text-rose-700">{errors.occasion.message}</p>
                  )}
                </div>

                {/* Category */}
                <div>
                  <label htmlFor="cg-category" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#682F43]">
                    2. Gift Category *
                  </label>
                  <select
                    id="cg-category"
                    {...register('category', { required: 'Please choose a gift category.' })}
                    className="w-full rounded-2xl border border-[#E8AEBB]/70 bg-[#FFF8F0] px-4 py-3 text-sm text-[#682F43] focus:border-[#D6B46A] focus:outline-none"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.title}>
                        {cat.title}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p className="mt-1 text-xs text-rose-700">{errors.category.message}</p>
                  )}
                </div>
              </div>

              {/* Preferred Style */}
              <div>
                <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#682F43]">
                  3. Preferred Aesthetic Style *
                </span>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {STYLE_CHOICES.map((style) => {
                    const selected = watched.style === style;
                    return (
                      <label
                        key={style}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm transition ${
                          selected
                            ? 'border-[#D6B46A] bg-[#F4C7D3]/35 font-medium text-[#682F43] shadow-sm'
                            : 'border-[#E8AEBB]/55 bg-[#FFF8F0] text-[#795B52] hover:border-[#D6B46A]/60'
                        }`}
                      >
                        <input
                          type="radio"
                          value={style}
                          {...register('style', { required: 'Please select a preferred style.' })}
                          className="accent-[#682F43]"
                        />
                        <span>{style}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.style && (
                  <p className="mt-1 text-xs text-rose-700">{errors.style.message}</p>
                )}
              </div>

              {/* Recipient Name & Preferred Date */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="cg-recipient" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#682F43]">
                    4. Recipient Name *
                  </label>
                  <input
                    id="cg-recipient"
                    type="text"
                    placeholder="Who are we celebrating?"
                    {...register('recipientName', {
                      required: 'Please enter the recipient’s name.',
                      minLength: { value: 2, message: 'Name must be at least 2 characters.' },
                    })}
                    className="w-full rounded-2xl border border-[#E8AEBB]/70 bg-[#FFF8F0] px-4 py-3 text-sm text-[#682F43] placeholder:text-[#795B52]/60 focus:border-[#D6B46A] focus:outline-none"
                  />
                  {errors.recipientName && (
                    <p className="mt-1 text-xs text-rose-700">{errors.recipientName.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="cg-date" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#682F43]">
                    5. Preferred Date *
                  </label>
                  <input
                    id="cg-date"
                    type="date"
                    min={todayIso}
                    {...register('preferredDate', {
                      required: 'Please select your preferred gifting date.',
                    })}
                    className="w-full rounded-2xl border border-[#E8AEBB]/70 bg-[#FFF8F0] px-4 py-3 text-sm text-[#682F43] focus:border-[#D6B46A] focus:outline-none"
                  />
                  {errors.preferredDate && (
                    <p className="mt-1 text-xs text-rose-700">{errors.preferredDate.message}</p>
                  )}
                </div>
              </div>

              {/* Personal Message */}
              <div>
                <label htmlFor="cg-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#682F43]">
                  6. Personal Card Message *
                </label>
                <textarea
                  id="cg-message"
                  rows={3}
                  placeholder="Write the heartfelt note you'd like included inside the box..."
                  {...register('personalMessage', {
                    required: 'Please include a personal message for the gift card.',
                    minLength: { value: 4, message: 'Please write a short note (at least 4 characters).' },
                  })}
                  className="w-full rounded-2xl border border-[#E8AEBB]/70 bg-[#FFF8F0] px-4 py-3 text-sm text-[#682F43] placeholder:text-[#795B52]/60 focus:border-[#D6B46A] focus:outline-none"
                />
                {errors.personalMessage && (
                  <p className="mt-1 text-xs text-rose-700">{errors.personalMessage.message}</p>
                )}
              </div>

              {/* Optional Customization & Optional Budget */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="cg-custom" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#682F43]">
                    7. Optional Customization
                  </label>
                  <input
                    id="cg-custom"
                    type="text"
                    placeholder="Monogram initials, floral colors, candle scent..."
                    {...register('customization')}
                    className="w-full rounded-2xl border border-[#E8AEBB]/70 bg-[#FFF8F0] px-4 py-3 text-sm text-[#682F43] placeholder:text-[#795B52]/60 focus:border-[#D6B46A] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="cg-budget" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#682F43]">
                    8. Optional Tier / Budget Preference
                  </label>
                  <select
                    id="cg-budget"
                    {...register('budgetRange')}
                    className="w-full rounded-2xl border border-[#E8AEBB]/70 bg-[#FFF8F0] px-4 py-3 text-sm text-[#682F43] focus:border-[#D6B46A] focus:outline-none"
                  >
                    {BUDGET_CHOICES.map((tier) => (
                      <option key={tier} value={tier}>
                        {tier}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                className="shimmer-sweep flex w-full items-center justify-center gap-2.5 rounded-full bg-[#682F43] px-8 py-4 text-sm font-medium uppercase tracking-[0.16em] text-[#FFF8F0] shadow-[0_14px_34px_rgba(104,47,67,0.28)] transition hover:bg-[#4B1F2F]"
              >
                <MessageCircle className="h-4.5 w-4.5 text-[#EAD39C]" />
                <span>Create My Gift Enquiry</span>
              </motion.button>
            </form>

            {/* Live Visual Gift Summary */}
            <aside className="lg:sticky lg:top-28 lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-[#D6B46A]/55 bg-[#682F43] p-6 text-[#FFF8F0] shadow-2xl sm:p-8">
                <SparkleCanvas variant="ivory-rose" density="subtle" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between border-b border-[#FFF8F0]/15 pb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF8F0]/10 text-[#EAD39C]">
                        <Wand2 className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#F4C7D3]">
                          Live Preview
                        </p>
                        <h2 className="font-display text-xl font-semibold text-[#FFF8F0]">
                          Your Bespoke Box
                        </h2>
                      </div>
                    </div>
                    <Gift className="h-6 w-6 text-[#D6B46A]" />
                  </div>

                  <div className="mt-5 overflow-hidden rounded-2xl border border-[#D6B46A]/35">
                    <img
                      src="/images/hero-gift-box-1.jpg"
                      alt="Blush pink signature keepsake box preview"
                      className="h-44 w-full object-cover"
                    />
                  </div>

                  <dl className="mt-5 space-y-3 text-sm">
                    <div className="flex items-start justify-between gap-4 border-b border-[#FFF8F0]/10 pb-2.5">
                      <dt className="text-[#F8EFE5]/70">Occasion</dt>
                      <dd className="text-right font-medium text-[#EAD39C]">
                        {watched.occasion || '—'}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-b border-[#FFF8F0]/10 pb-2.5">
                      <dt className="text-[#F8EFE5]/70">Collection</dt>
                      <dd className="text-right font-medium text-[#FFF8F0]">
                        {watched.category || '—'}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-b border-[#FFF8F0]/10 pb-2.5">
                      <dt className="text-[#F8EFE5]/70">Style</dt>
                      <dd className="text-right font-medium text-[#F4C7D3]">
                        {watched.style || '—'}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-b border-[#FFF8F0]/10 pb-2.5">
                      <dt className="text-[#F8EFE5]/70">For</dt>
                      <dd className="text-right font-medium text-[#FFF8F0]">
                        {watched.recipientName?.trim() || 'Someone Special'}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-b border-[#FFF8F0]/10 pb-2.5">
                      <dt className="inline-flex items-center gap-1 text-[#F8EFE5]/70">
                        <Calendar className="h-3.5 w-3.5 text-[#D6B46A]" />
                        <span>Date</span>
                      </dt>
                      <dd className="text-right font-medium text-[#FFF8F0]">
                        {watched.preferredDate || 'To be selected'}
                      </dd>
                    </div>
                    {watched.customization?.trim() && (
                      <div className="flex items-start justify-between gap-4 border-b border-[#FFF8F0]/10 pb-2.5">
                        <dt className="text-[#F8EFE5]/70">Custom Touch</dt>
                        <dd className="text-right text-[#EAD39C]">{watched.customization}</dd>
                      </div>
                    )}
                    <div className="flex items-start justify-between gap-4">
                      <dt className="text-[#F8EFE5]/70">Tier</dt>
                      <dd className="text-right text-xs text-[#F8EFE5]/90">
                        {watched.budgetRange}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 rounded-2xl border border-[#D6B46A]/35 bg-[#4B1F2F]/70 p-4">
                    <p className="mb-1.5 flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#EAD39C]">
                      <Heart className="h-3 w-3" />
                      <span>Wax-Sealed Note Preview</span>
                    </p>
                    <p className="font-editorial text-base italic leading-relaxed text-[#FFF8F0]/90">
                      “{watched.personalMessage?.trim() || 'Your heartfelt message will appear here...'}”
                    </p>
                  </div>

                  <p className="mt-4 flex items-center gap-1.5 text-xs text-[#F8EFE5]/75">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#D6B46A]" />
                    <span>No payment is charged online—we finalize every detail with you personally.</span>
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
