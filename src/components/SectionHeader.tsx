import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  theme?: 'dark' | 'light';
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  index,
  eyebrow,
  title,
  highlight,
  subtitle,
  theme = 'dark',
  align = 'left',
}) => {
  const isLight = theme === 'light';
  const alignClasses = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 0.9, 0.3, 1] }}
      className={`flex flex-col ${alignClasses} max-w-3xl`}
    >
      <span
        className={`mb-3 inline-flex items-center gap-2.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.34em] ${
          isLight ? 'text-[#0b4dff]' : 'text-[#5ee7ff]'
        }`}
      >
        <span className={`inline-block h-[1px] w-7 ${isLight ? 'bg-[#0b4dff]' : 'bg-[#22b8ff]'}`} />
        {index} — {eyebrow}
      </span>

      <h2
        className={`font-heading uppercase leading-[0.98] text-[clamp(2.6rem,6vw,4.9rem)] ${
          isLight ? 'text-[#091120]' : 'text-white'
        }`}
      >
        {title}{' '}
        {highlight && (
          <span className={isLight ? 'text-gradient-light' : 'text-gradient'}>
            {highlight}
          </span>
        )}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-[15px] leading-[1.85] max-w-2xl ${
            isLight ? 'text-[#2a3550]' : 'text-[#9fb3d1]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
