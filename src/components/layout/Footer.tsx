import React from 'react';
import { Link } from 'react-router-dom';
import { Gift, Instagram, Mail, MapPin, MessageCircle, Phone, Sparkles } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { formatGeneralEnquiryMessage } from '../../utils/whatsapp';
import { useWhatsApp } from '../../context/WhatsAppContext';
import { SparkleCanvas } from '../effects/SparkleCanvas';

export const Footer: React.FC = () => {
  const { sendEnquiry } = useWhatsApp();

  return (
    <footer className="relative overflow-hidden bg-[#682F43] text-[#FFF8F0]">
      <SparkleCanvas variant="ivory-rose" density="subtle" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D6B46A]/60 bg-[#4B1F2F] text-[#EAD39C]">
                <Gift className="h-4.5 w-4.5" />
              </span>
              <div>
                <span className="block font-display text-lg font-semibold tracking-[0.14em] text-[#FFF8F0]">
                  {siteConfig.brand.name}
                </span>
                <span className="block text-[10px] uppercase tracking-[0.24em] text-[#F4C7D3]">
                  Luxury Gift Boutique
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#F8EFE5]/80">
              Thoughtfully chosen gifts, curated hampers, and bespoke decor designed to turn heartfelt moments into cherished memories.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={siteConfig.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Decode Shopping on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D6B46A]/40 bg-[#FFF8F0]/10 text-[#FFF8F0] transition hover:border-[#D6B46A] hover:bg-[#D6B46A] hover:text-[#4B1F2F]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => sendEnquiry(formatGeneralEnquiryMessage())}
                aria-label="Enquire via WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D6B46A]/40 bg-[#FFF8F0]/10 text-[#FFF8F0] transition hover:border-[#D6B46A] hover:bg-[#D6B46A] hover:text-[#4B1F2F]"
              >
                <MessageCircle className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-display text-base font-semibold tracking-wide text-[#EAD39C]">
              Explore Boutique
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8EFE5]/80">
              <li>
                <Link to="/" className="transition hover:text-[#F4C7D3]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/collections" className="transition hover:text-[#F4C7D3]">
                  All Collections
                </Link>
              </li>
              <li>
                <Link to="/occasions" className="transition hover:text-[#F4C7D3]">
                  Gifting by Occasion
                </Link>
              </li>
              <li>
                <Link to="/customize" className="transition hover:text-[#F4C7D3]">
                  Customize a Gift
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition hover:text-[#F4C7D3]">
                  Visual Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Studio Info */}
          <div>
            <h3 className="font-display text-base font-semibold tracking-wide text-[#EAD39C]">
              Our Story &amp; Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F8EFE5]/80">
              <li>
                <Link to="/about" className="transition hover:text-[#F4C7D3]">
                  About Decode Shopping
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-[#F4C7D3]">
                  Contact &amp; Studio Visit
                </Link>
              </li>
              <li>
                <Link to="/collections/luxury-gift-hampers" className="transition hover:text-[#F4C7D3]">
                  Luxury Gift Hampers
                </Link>
              </li>
              <li>
                <Link to="/collections/corporate-gifts" className="transition hover:text-[#F4C7D3]">
                  Corporate Gifting
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-base font-semibold tracking-wide text-[#EAD39C]">
              Connect With Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F8EFE5]/85">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B46A]" />
                <span>{siteConfig.contact.displayPhone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B46A]" />
                <a href={`mailto:${siteConfig.contact.email}`} className="transition hover:text-[#F4C7D3]">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B46A]" />
                <span>{siteConfig.contact.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#FFF8F0]/15 pt-8 text-xs text-[#F8EFE5]/70 sm:flex-row">
          <p>
            © {siteConfig.brand.copyrightYear} {siteConfig.brand.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5 text-[#EAD39C]/90">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Every Gift Has a Story.</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
