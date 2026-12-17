import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { formatGeneralEnquiryMessage } from '../../utils/whatsapp';
import { useWhatsApp } from '../../context/WhatsAppContext';

export const FloatingWhatsApp: React.FC = () => {
  const { sendEnquiry } = useWhatsApp();

  return (
    <motion.button
      type="button"
      onClick={() => sendEnquiry(formatGeneralEnquiryMessage())}
      initial={{ opacity: 0, scale: 0.85, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      aria-label="Chat with Decode Shopping on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full border border-[#D6B46A]/65 bg-[#682F43] px-4 py-3 text-sm font-medium text-[#FFF8F0] shadow-[0_12px_32px_rgba(104,47,67,0.32)] transition hover:bg-[#4B1F2F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] sm:bottom-7 sm:right-7"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D6B46A] opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#D6B46A]" />
      </span>
      <MessageCircle className="h-4.5 w-4.5 text-[#EAD39C]" />
      <span className="hidden sm:inline">Gift Concierge</span>
    </motion.button>
  );
};
