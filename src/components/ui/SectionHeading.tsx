import React from 'react';
import { Sparkles } from 'lucide-react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  light?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
}) => {
  const isCentered = align === 'center';

  return (
    <Reveal className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}>
      <div
        className={`mb-3 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-medium uppercase tracking-[0.2em] ${
          light
            ? 'border-[#D6B46A]/45 bg-[#FFF8F0]/10 text-[#EAD39C]'
            : 'border-[#D6B46A]/40 bg-[#F4C7D3]/25 text-[#795B52]'
        }`}
      >
        <Sparkles className="h-3.5 w-3.5 text-[#D6B46A]" />
        <span>{eyebrow}</span>
      </div>
      <h2
        className={`font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-[2.75rem] ${
          light ? 'text-[#FFF8F0]' : 'text-[#682F43]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            light ? 'text-[#F8EFE5]/85' : 'text-[#795B52]'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
};
