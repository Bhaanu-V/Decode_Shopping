import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Gift } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { SparkleCanvas } from '../components/effects/SparkleCanvas';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export const NotFoundPage: React.FC = () => {
  useDocumentMeta({
    title: 'Page Not Found | DECODE SHOPPING',
    description: 'Return to Decode Shopping to explore luxury gifts, hampers, and curated decor.',
  });

  return (
    <PageTransition>
      <section className="relative flex min-h-[78vh] items-center justify-center overflow-hidden bg-[#FFF8F0] px-4 pt-20 text-center">
        <SparkleCanvas variant="gold" density="subtle" />
        <div className="relative z-10 max-w-lg">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#D6B46A]/60 bg-[#F4C7D3]/45 text-[#682F43]">
            <Gift className="h-6 w-6 text-[#D6B46A]" />
          </div>
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-[#C98D83]">404</p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#682F43]">
            This Gift Box Seems Misplaced
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#795B52]">
            The page you are looking for could not be found. Let&apos;s bring you back to our curated
            collections.
          </p>
          <Link
            to="/"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#682F43] px-7 py-3 text-sm font-medium text-[#FFF8F0] transition hover:bg-[#4B1F2F]"
          >
            <ArrowLeft className="h-4 w-4 text-[#EAD39C]" />
            <span>Return Home</span>
          </Link>
        </div>
      </section>
    </PageTransition>
  );
};
