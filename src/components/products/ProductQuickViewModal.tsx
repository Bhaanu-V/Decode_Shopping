import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, MessageCircle, Sparkles, X } from 'lucide-react';
import { Product } from '../../types';
import { siteConfig } from '../../config/siteConfig';
import { formatProductEnquiryMessage } from '../../utils/whatsapp';
import { useWhatsApp } from '../../context/WhatsAppContext';

interface ProductQuickViewModalProps {
  product: Product | null;
  relatedProducts: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export const ProductQuickViewModal: React.FC<ProductQuickViewModalProps> = ({
  product,
  relatedProducts,
  onClose,
  onSelectProduct,
}) => {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const { sendEnquiry } = useWhatsApp();

  useEffect(() => {
    setSelectedImageIdx(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#4B1F2F]/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#D6B46A]/45 bg-[#FFF8F0] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product quick view"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF8F0]/90 text-[#682F43] shadow-md transition hover:bg-[#F4C7D3]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-2">
              {/* Image Gallery */}
              <div>
                <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#E8AEBB]/50 bg-[#F8EFE5]">
                  <img
                    src={product.images[selectedImageIdx] ?? product.images[0]}
                    alt={product.name}
                    className="h-full w-full object-cover transition duration-500"
                  />
                </div>
                {product.images.length > 1 && (
                  <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                    {product.images.map((img, idx) => (
                      <button
                        key={`${product.id}-img-${idx}`}
                        type="button"
                        onClick={() => setSelectedImageIdx(idx)}
                        aria-label={`View photo ${idx + 1} of ${product.name}`}
                        className={`h-16 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                          selectedImageIdx === idx
                            ? 'border-[#D6B46A] shadow-sm'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img src={img} alt="" className="h-full w-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#F4C7D3]/50 px-3 py-1 text-xs font-medium text-[#682F43]">
                      {product.categoryName}
                    </span>
                    <span className="rounded-full border border-[#D6B46A]/45 px-3 py-1 text-xs text-[#795B52]">
                      {product.styleTag}
                    </span>
                  </div>

                  <h3 id="quick-view-title" className="mt-3 font-display text-2xl font-semibold text-[#682F43] sm:text-3xl">
                    {product.name}
                  </h3>

                  <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-[#C98D83]">
                    {siteConfig.pricing.showPrice && product.priceNote
                      ? product.priceNote
                      : siteConfig.pricing.defaultLabel}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#795B52] sm:text-base">
                    {product.description}
                  </p>

                  <div className="mt-5 rounded-2xl border border-[#E8AEBB]/45 bg-[#F8EFE5]/80 p-4">
                    <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#682F43]">
                      <Sparkles className="h-3.5 w-3.5 text-[#D6B46A]" />
                      Personalization &amp; Curation
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#795B52]">
                      {product.customizationDetails.map((detail) => (
                        <li key={detail} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B46A]" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {product.occasionTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#FFF8F0] px-2.5 py-1 text-xs text-[#795B52] ring-1 ring-[#E8AEBB]/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      sendEnquiry(
                        formatProductEnquiryMessage(product.name, product.categoryName)
                      )
                    }
                    className="shimmer-sweep inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#682F43] px-6 py-3 text-sm font-medium text-[#FFF8F0] shadow-md transition hover:bg-[#4B1F2F]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#EAD39C]" />
                    <span>Enquire on WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
              <div className="border-t border-[#E8AEBB]/40 bg-[#F8EFE5]/60 px-5 py-5 sm:px-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#795B52]">
                  You May Also Love
                </p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {relatedProducts.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => onSelectProduct(rel)}
                      className="group flex items-center gap-3 rounded-xl border border-[#E8AEBB]/40 bg-[#FFF8F0] p-2.5 text-left transition hover:border-[#D6B46A]"
                    >
                      <img
                        src={rel.images[0]}
                        alt={rel.name}
                        className="h-14 w-14 shrink-0 rounded-lg object-cover transition duration-300 group-hover:scale-105"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-semibold text-[#682F43]">
                          {rel.name}
                        </p>
                        <p className="truncate text-xs text-[#795B52]">{rel.categoryName}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
