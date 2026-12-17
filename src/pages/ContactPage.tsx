import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import {
  ContactEnquiryPayload,
  formatContactEnquiryMessage,
  formatGeneralEnquiryMessage,
} from '../utils/whatsapp';
import { useWhatsApp } from '../context/WhatsAppContext';
import { PageTransition } from '../components/layout/PageTransition';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SparkleCanvas } from '../components/effects/SparkleCanvas';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const OCCASIONS = [
  'Birthday',
  'Anniversary',
  'Wedding / Return Gifts',
  'Baby Shower',
  'Housewarming',
  'Festival Gifting',
  'Corporate Enquiry',
  'General / Other',
];

export const ContactPage: React.FC = () => {
  const { sendEnquiry } = useWhatsApp();
  const [submittedPayload, setSubmittedPayload] = useState<ContactEnquiryPayload | null>(null);

  useDocumentMeta({
    title: 'Contact | DECODE SHOPPING — Boutique Enquiries & Consultations',
    description:
      'Reach Decode Shopping via WhatsApp, phone, email, or our boutique enquiry form to plan personalized gift boxes, hampers, and decor.',
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactEnquiryPayload>({
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      occasion: 'Birthday',
      message: '',
    },
  });

  const onSubmit = (data: ContactEnquiryPayload) => {
    setSubmittedPayload(data);
    reset();
  };

  return (
    <PageTransition>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F4C7D3]/45 via-[#FFF8F0] to-[#FFF8F0] pb-12 pt-28 sm:pt-36">
        <SparkleCanvas variant="gold" density="subtle" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Boutique Concierge"
            title="Let's Plan Something Special"
            description="Reach out for custom gift hampers, event return favors, floral pairings, or private gifting consultations."
          />
        </div>
      </section>

      <section className="bg-[#FFF8F0] pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Contact Details & Map */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-[#E8AEBB]/55 bg-[#F8EFE5]/70 p-6 sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[#682F43]">
                  Studio &amp; Direct Channels
                </h2>
                <p className="mt-2 text-sm text-[#795B52]">
                  Prefer speaking directly? Connect with our gifting team on WhatsApp or email.
                </p>

                <ul className="mt-6 space-y-4 text-sm text-[#682F43]">
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4C7D3]/50 text-[#682F43]">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#795B52]">
                        Phone
                      </p>
                      <p className="mt-0.5 font-medium">{siteConfig.contact.displayPhone}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4C7D3]/50 text-[#682F43]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#795B52]">
                        Email
                      </p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="mt-0.5 block font-medium underline decoration-[#D6B46A] underline-offset-4 hover:text-[#C98D83]"
                      >
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4C7D3]/50 text-[#682F43]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#795B52]">
                        Address
                      </p>
                      <p className="mt-0.5">{siteConfig.contact.address}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4C7D3]/50 text-[#682F43]">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#795B52]">
                        Boutique Hours
                      </p>
                      <p className="mt-0.5">{siteConfig.contact.hours}</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => sendEnquiry(formatGeneralEnquiryMessage())}
                    className="shimmer-sweep inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#682F43] px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#FFF8F0] transition hover:bg-[#4B1F2F]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#EAD39C]" />
                    <span>WhatsApp Chat</span>
                  </button>
                  <a
                    href={siteConfig.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D6B46A] bg-[#FFF8F0] px-5 py-3 text-xs font-medium text-[#682F43] transition hover:bg-[#F4C7D3]/35"
                  >
                    <Instagram className="h-4 w-4 text-[#D6B46A]" />
                    <span>{siteConfig.social.instagramHandle}</span>
                  </a>
                </div>
              </div>

              {/* Google Maps Container */}
              <div className="overflow-hidden rounded-3xl border border-[#E8AEBB]/55 bg-[#F8EFE5] shadow-sm">
                {siteConfig.contact.googleMapsEmbedUrl ? (
                  <iframe
                    title="Decode Shopping Studio Location"
                    src={siteConfig.contact.googleMapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-56 w-full border-0"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
                    <MapPin className="h-7 w-7 text-[#D6B46A]" />
                    <p className="mt-2 font-display text-lg font-semibold text-[#682F43]">
                      Studio Map Location
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-[#795B52]">
                      Add <code className="rounded bg-[#FFF8F0] px-1 py-0.5">VITE_GOOGLE_MAPS_EMBED_URL</code> in{' '}
                      <code className="rounded bg-[#FFF8F0] px-1 py-0.5">.env</code> to embed an interactive map, or open Maps directly.
                    </p>
                    <a
                      href={siteConfig.contact.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#D6B46A] bg-[#FFF8F0] px-4 py-2 text-xs font-medium text-[#682F43] transition hover:bg-[#F4C7D3]/35"
                    >
                      <span>Open in Google Maps</span>
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[#E8AEBB]/55 bg-[#F8EFE5]/60 p-6 shadow-sm sm:p-8">
                <h2 className="font-display text-2xl font-semibold text-[#682F43] sm:text-3xl">
                  Send a Boutique Enquiry
                </h2>
                <p className="mt-2 text-sm text-[#795B52]">
                  Share your occasion and gift ideas—we will guide you with tailored recommendations.
                </p>

                {submittedPayload && (
                  <div className="mt-6 rounded-2xl border border-emerald-300 bg-emerald-50/90 p-5 text-emerald-950">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                      <div className="flex-1">
                        <h3 className="font-display text-lg font-semibold">
                          Thank you, {submittedPayload.name}!
                        </h3>
                        <p className="mt-1 text-sm text-emerald-900">
                          Your enquiry details have been prepared. For the fastest personal response,
                          send this summary directly on WhatsApp as well.
                        </p>
                        <div className="mt-4 flex flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              sendEnquiry(formatContactEnquiryMessage(submittedPayload))
                            }
                            className="inline-flex items-center gap-2 rounded-full bg-[#682F43] px-5 py-2.5 text-xs font-medium text-[#FFF8F0] transition hover:bg-[#4B1F2F]"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-[#EAD39C]" />
                            <span>Send Summary on WhatsApp</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setSubmittedPayload(null)}
                            className="rounded-full border border-emerald-700/30 px-4 py-2 text-xs font-medium text-emerald-900 hover:bg-emerald-100"
                          >
                            Dismiss
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ct-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#682F43]">
                        Your Name *
                      </label>
                      <input
                        id="ct-name"
                        type="text"
                        placeholder="Full name"
                        {...register('name', {
                          required: 'Please enter your name.',
                          minLength: { value: 2, message: 'Name must be at least 2 characters.' },
                        })}
                        className="w-full rounded-2xl border border-[#E8AEBB]/70 bg-[#FFF8F0] px-4 py-3 text-sm text-[#682F43] focus:border-[#D6B46A] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-rose-700">{errors.name.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="ct-phone" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#682F43]">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="ct-phone"
                        type="tel"
                        placeholder="+91 ..."
                        {...register('phone', {
                          required: 'Please enter a phone number.',
                          pattern: {
                            value: /^[+\d\s()-]{7,20}$/,
                            message: 'Please enter a valid phone number.',
                          },
                        })}
                        className="w-full rounded-2xl border border-[#E8AEBB]/70 bg-[#FFF8F0] px-4 py-3 text-sm text-[#682F43] focus:border-[#D6B46A] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-rose-700">{errors.phone.message}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ct-email" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#682F43]">
                        Email Address *
                      </label>
                      <input
                        id="ct-email"
                        type="email"
                        placeholder="you@example.com"
                        {...register('email', {
                          required: 'Please enter your email address.',
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Please enter a valid email address.',
                          },
                        })}
                        className="w-full rounded-2xl border border-[#E8AEBB]/70 bg-[#FFF8F0] px-4 py-3 text-sm text-[#682F43] focus:border-[#D6B46A] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-700">{errors.email.message}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="ct-occasion" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#682F43]">
                        Occasion *
                      </label>
                      <select
                        id="ct-occasion"
                        {...register('occasion', { required: 'Please select an occasion.' })}
                        className="w-full rounded-2xl border border-[#E8AEBB]/70 bg-[#FFF8F0] px-4 py-3 text-sm text-[#682F43] focus:border-[#D6B46A] focus:outline-none"
                      >
                        {OCCASIONS.map((occ) => (
                          <option key={occ} value={occ}>
                            {occ}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ct-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[#682F43]">
                      Message &amp; Gift Details *
                    </label>
                    <textarea
                      id="ct-message"
                      rows={4}
                      placeholder="Tell us about the celebration, preferred colors, or quantity needed..."
                      {...register('message', {
                        required: 'Please share a few details about your enquiry.',
                        minLength: { value: 10, message: 'Please write at least 10 characters.' },
                      })}
                      className="w-full rounded-2xl border border-[#E8AEBB]/70 bg-[#FFF8F0] px-4 py-3 text-sm text-[#682F43] focus:border-[#D6B46A] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-rose-700">{errors.message.message}</p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="shimmer-sweep inline-flex items-center gap-2 rounded-full bg-[#682F43] px-8 py-3.5 text-sm font-medium text-[#FFF8F0] shadow-md transition hover:bg-[#4B1F2F]"
                    >
                      <Send className="h-4 w-4 text-[#EAD39C]" />
                      <span>Submit Enquiry</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => sendEnquiry(formatGeneralEnquiryMessage())}
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#682F43] underline decoration-[#D6B46A] underline-offset-4 hover:text-[#C98D83]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#D6B46A]" />
                      <span>Or message us directly on WhatsApp</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
