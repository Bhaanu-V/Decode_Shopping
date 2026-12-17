import { hasConfiguredWhatsApp, siteConfig } from '../config/siteConfig';

export interface CustomGiftPayload {
  occasion: string;
  category: string;
  style: string;
  recipientName: string;
  personalMessage: string;
  customization?: string;
  budgetRange?: string;
  preferredDate: string;
}

export interface ContactEnquiryPayload {
  name: string;
  phone: string;
  email: string;
  occasion: string;
  message: string;
}

export interface WhatsAppLaunchResult {
  openedDirectly: boolean;
  url: string | null;
  formattedMessage: string;
}

export function buildWhatsAppUrl(message: string): string | null {
  if (!hasConfiguredWhatsApp()) return null;
  const cleanDigits = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function formatGeneralEnquiryMessage(context?: string): string {
  return [
    `Hello ${siteConfig.brand.name} ✨`,
    '',
    context
      ? `I would love to enquire about: ${context}`
      : 'I would love to explore bespoke gifting options with you.',
    '',
    'Please share more details and availability.',
  ].join('\n');
}

export function formatProductEnquiryMessage(productName: string, categoryName: string, customizationNote?: string): string {
  const lines = [
    `Hello ${siteConfig.brand.name} ✨`,
    '',
    `I am interested in the following creation:`,
    `• Gift: ${productName}`,
    `• Collection: ${categoryName}`,
  ];
  if (customizationNote) {
    lines.push(`• Preferred Customization: ${customizationNote}`);
  }
  lines.push('', 'Could you please share curation options, timelines, and details?');
  return lines.join('\n');
}

export function formatCustomGiftEnquiryMessage(data: CustomGiftPayload): string {
  const lines = [
    `Hello ${siteConfig.brand.name} ✨`,
    `I would like to create a Custom Gift Enquiry:`,
    '',
    `• Occasion: ${data.occasion}`,
    `• Category: ${data.category}`,
    `• Preferred Style: ${data.style}`,
    `• Recipient Name: ${data.recipientName}`,
    `• Personal Note: "${data.personalMessage}"`,
  ];

  if (data.customization?.trim()) {
    lines.push(`• Custom Touches: ${data.customization.trim()}`);
  }
  if (data.budgetRange?.trim()) {
    lines.push(`• Budget Preference: ${data.budgetRange.trim()}`);
  }
  lines.push(`• Preferred Date: ${data.preferredDate}`);
  lines.push('', 'Looking forward to crafting this surprise with you!');
  return lines.join('\n');
}

export function formatContactEnquiryMessage(data: ContactEnquiryPayload): string {
  return [
    `Hello ${siteConfig.brand.name} ✨`,
    'New Boutique Enquiry:',
    '',
    `• Name: ${data.name}`,
    `• Phone: ${data.phone}`,
    `• Email: ${data.email}`,
    `• Occasion: ${data.occasion}`,
    `• Message: ${data.message}`,
  ].join('\n');
}

export function triggerWhatsAppEnquiry(
  formattedMessage: string,
  onFallbackModal?: (message: string) => void
): WhatsAppLaunchResult {
  const url = buildWhatsAppUrl(formattedMessage);
  if (url) {
    window.open(url, '_blank', 'noopener,noreferrer');
    return { openedDirectly: true, url, formattedMessage };
  }
  if (onFallbackModal) {
    onFallbackModal(formattedMessage);
  }
  return { openedDirectly: false, url: null, formattedMessage };
}
