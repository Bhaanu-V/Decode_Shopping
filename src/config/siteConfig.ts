/**
 * Centralized business & feature configuration for Decode Shopping.
 * Update placeholders or set Vite environment variables (VITE_*) before production deployment.
 */
export const siteConfig = {
  brand: {
    name: 'DECODE SHOPPING',
    tagline: 'Every Gift Has a Story.',
    subTagline: 'Bespoke Gift Boutique & Curated Decor',
    copyrightYear: new Date().getFullYear(),
  },

  /**
   * Price display configuration.
   * Set showPrice to true once official catalog pricing is ready to be displayed.
   */
  pricing: {
    showPrice: false,
    defaultLabel: 'Curated to Order · Enquiry for Details',
  },

  /**
   * Contact & Social Configuration
   * Replace placeholder strings or define VITE_WHATSAPP_NUMBER (country code + digits, e.g. 9198XXXXXXXX).
   */
  contact: {
    whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() || '',
    displayPhone: (import.meta.env.VITE_DISPLAY_PHONE as string | undefined)?.trim() || '[Business Phone Number — Update in siteConfig]',
    email: (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || 'hello@decodeshopping.com',
    address:
      (import.meta.env.VITE_STUDIO_ADDRESS as string | undefined)?.trim() ||
      '[Boutique Studio Address — Update in siteConfig]',
    hours: 'Monday – Saturday · 10:30 AM – 7:30 PM',
    googleMapsUrl:
      (import.meta.env.VITE_GOOGLE_MAPS_URL as string | undefined)?.trim() ||
      'https://maps.google.com/?q=Decode+Shopping+Gift+Boutique',
    googleMapsEmbedUrl:
      (import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL as string | undefined)?.trim() || '',
  },

  social: {
    instagramHandle:
      (import.meta.env.VITE_INSTAGRAM_HANDLE as string | undefined)?.trim() || '@decodeshopping',
    instagramUrl:
      (import.meta.env.VITE_INSTAGRAM_URL as string | undefined)?.trim() ||
      'https://www.instagram.com/',
    pinterestUrl:
      (import.meta.env.VITE_PINTEREST_URL as string | undefined)?.trim() || '',
  },
} as const;

export function hasConfiguredWhatsApp(): boolean {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  return digits.length >= 8;
}
