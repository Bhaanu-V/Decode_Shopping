import React from 'react';
import { motion } from 'framer-motion';
import { Eye, MessageCircle, Sparkles } from 'lucide-react';
import { Product } from '../../types';
import { siteConfig } from '../../config/siteConfig';
import { formatProductEnquiryMessage } from '../../utils/whatsapp';
import { useWhatsApp } from '../../context/WhatsAppContext';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  index = 0,
}) => {
  const { sendEnquiry } = useWhatsApp();

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay: Math.min(index * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-[#E8AEBB]/45 bg-[#FFF8F0] shadow-[0_10px_30px_rgba(104,47,67,0.05)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#D6B46A]/70 hover:shadow-[0_18px_44px_rgba(104,47,67,0.11)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F8EFE5]">
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#4B1F2F]/40 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />

        <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-full border border-[#FFF8F0]/50 bg-[#FFF8F0]/90 px-3 py-1 text-[11px] font-medium text-[#682F43] backdrop-blur-sm">
          <Sparkles className="h-3 w-3 text-[#D6B46A]" />
          {product.categoryName}
        </span>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#FFF8F0]/92 px-3.5 py-2 text-xs font-medium text-[#682F43] shadow-md backdrop-blur-sm transition hover:bg-[#FFF8F0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
        >
          <Eye className="h-3.5 w-3.5 text-[#D6B46A]" />
          <span>Quick View</span>
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#C98D83]">
            {product.styleTag}
          </p>
          <h3 className="mt-1.5 font-display text-xl font-semibold text-[#682F43]">
            {product.name}
          </h3>
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-[#795B52]">
            {product.description}
          </p>
        </div>

        <div className="mt-5 border-t border-[#E8AEBB]/30 pt-4">
          <p className="mb-3 text-xs font-medium text-[#795B52]">
            {siteConfig.pricing.showPrice && product.priceNote
              ? product.priceNote
              : siteConfig.pricing.defaultLabel}
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                sendEnquiry(formatProductEnquiryMessage(product.name, product.categoryName))
              }
              className="shimmer-sweep inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#682F43] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-[#FFF8F0] transition hover:bg-[#4B1F2F]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#EAD39C]" />
              <span>Enquire</span>
            </button>
            <button
              type="button"
              onClick={() => onQuickView(product)}
              className="rounded-full border border-[#D6B46A]/65 px-4 py-2.5 text-xs font-medium text-[#682F43] transition hover:bg-[#F4C7D3]/35"
            >
              Details
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
};
