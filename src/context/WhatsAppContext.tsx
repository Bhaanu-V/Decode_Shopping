import React, { createContext, useContext, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, MessageCircle, Sparkles, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { triggerWhatsAppEnquiry } from '../utils/whatsapp';

interface WhatsAppContextValue {
  sendEnquiry: (message: string) => void;
}

const WhatsAppContext = createContext<WhatsAppContextValue>({
  sendEnquiry: () => {},
});

export const useWhatsApp = () => useContext(WhatsAppContext);

export const WhatsAppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [fallbackMessage, setFallbackMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const sendEnquiry = (message: string) => {
    setCopied(false);
    triggerWhatsAppEnquiry(message, (msg) => {
      setFallbackMessage(msg);
    });
  };

  const handleCopy = async () => {
    if (!fallbackMessage) return;
    try {
      await navigator.clipboard.writeText(fallbackMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <WhatsAppContext.Provider value={{ sendEnquiry }}>
      {children}

      <AnimatePresence>
        {fallbackMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#4B1F2F]/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="whatsapp-preview-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg rounded-2xl border border-[#D6B46A]/40 bg-[#FFF8F0] p-6 shadow-2xl md:p-8"
            >
              <button
                type="button"
                onClick={() => setFallbackMessage(null)}
                aria-label="Close WhatsApp preview"
                className="absolute right-4 top-4 rounded-full p-2 text-[#795B52] transition hover:bg-[#F4C7D3]/40 hover:text-[#682F43]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F4C7D3]/60 text-[#682F43]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="whatsapp-preview-title" className="font-display text-xl font-semibold text-[#682F43]">
                    Your Gift Enquiry Message
                  </h3>
                  <p className="text-xs text-[#795B52]">
                    Ready to send via WhatsApp once your business number is configured
                  </p>
                </div>
              </div>

              <div className="mb-4 rounded-xl border border-[#E8AEBB]/50 bg-[#F8EFE5] p-4">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#682F43]">
                  {fallbackMessage}
                </pre>
              </div>

              <div className="mb-5 flex items-start gap-2.5 rounded-xl bg-[#F4C7D3]/30 p-3 text-xs text-[#795B52]">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B46A]" />
                <span>
                  Set <code className="rounded bg-[#FFF8F0] px-1.5 py-0.5 font-mono text-[#682F43]">VITE_WHATSAPP_NUMBER</code> in{' '}
                  <code className="rounded bg-[#FFF8F0] px-1.5 py-0.5 font-mono text-[#682F43]">.env</code> or update{' '}
                  <code className="rounded bg-[#FFF8F0] px-1.5 py-0.5 font-mono text-[#682F43]">src/config/siteConfig.ts</code> to launch WhatsApp directly.
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-full border border-[#D6B46A] bg-[#FFF8F0] px-5 py-2.5 text-sm font-medium text-[#682F43] transition hover:bg-[#F8EFE5]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-700" />
                      Copied to Clipboard
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#D6B46A]" />
                      Copy Enquiry Text
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
                    `${siteConfig.brand.name} Enquiry`
                  )}&body=${encodeURIComponent(fallbackMessage)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#682F43] px-5 py-2.5 text-sm font-medium text-[#FFF8F0] transition hover:bg-[#4B1F2F]"
                >
                  Send via Email Instead
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </WhatsAppContext.Provider>
  );
};
