import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  UserRound,
} from 'lucide-react';
import { personalInfo, socialLinks, type SocialLinkConfig } from '../data/personalInfo';

interface HeroProps {
  onUnconfiguredLink: (hint: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onUnconfiguredLink }) => {

  const handleSocial = (e: React.MouseEvent, item: SocialLinkConfig) => {
    if (!item.url) {
      e.preventDefault();
      onUnconfiguredLink(item.configHint);
    }
  };

  const iconForSocial = (id: SocialLinkConfig['id']) => {
    if (id === 'github') return <Github className="h-[18px] w-[18px]" />;
    if (id === 'linkedin') return <Linkedin className="h-[18px] w-[18px]" />;
    if (id === 'phone') return <Phone className="h-[18px] w-[18px]" />;
    return <Mail className="h-[18px] w-[18px]" />;
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-stretch overflow-hidden bg-gradient-to-b from-[#030712] via-[#040c21] to-[#02050c] pt-[82px] pb-0"
    >
      {/* Subtle reference cyber grid */}
      <div
        aria-hidden="true"
        className="cyber-grid pointer-events-none absolute inset-0 opacity-12"
      />

      {/* Deep royal-blue ambient field behind portrait & center right (exact reference mood) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_52%_76%_at_76%_50%,rgba(16,74,218,0.44)_0%,rgba(9,39,122,0.26)_42%,rgba(3,6,15,0)_76%)]"
      />

      {/* Crisp blue bloom behind the giant hero name */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[4%] top-[24%] h-[300px] w-[460px] rounded-full bg-[#1e6bff]/26 blur-[120px]"
      />

      {/* Giant Edge-to-Edge Translucent PORTFOLIO Watermark (exact reference position & scale) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[76px] sm:top-[64px] flex justify-center overflow-hidden select-none z-[1]"
      >
        <span className="font-heading whitespace-nowrap text-[clamp(110px,24.5vw,370px)] leading-[0.88] tracking-[0.02em] text-transparent bg-clip-text bg-gradient-to-b from-[#39c6ff]/30 via-[#1a5eff]/22 to-transparent">
          PORTFOLIO
        </span>
      </div>

      {/* Main Content Split */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-end gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-4 lg:px-[7%]">
        {/* Left Column — Exact Reference Typography Hierarchy & Spacing */}
        <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-start self-center pb-8 lg:pb-16 lg:pt-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="mb-3 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.34em] text-[#5ee7ff]"
          >
            {personalInfo.eyebrow}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14 }}
            className="font-script text-[30px] sm:text-[36px] font-medium text-white leading-none mb-1"
          >
            {personalInfo.greeting}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.68, delay: 0.22, ease: [0.22, 0.9, 0.3, 1] }}
            className="font-heading uppercase text-[clamp(3.6rem,8.4vw,7.4rem)] leading-[0.9] tracking-[0.015em] text-gradient-hero drop-shadow-[0_12px_32px_rgba(30,107,255,0.34)]"
          >
            {personalInfo.firstName}
            <br />
            <span className="text-[0.68em] tracking-[0.025em] text-white/95">
              {personalInfo.lastName}
            </span>
          </motion.h1>

          {/* Single-line clean role line matching reference */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-5 flex flex-wrap lg:flex-nowrap items-center gap-x-2 gap-y-1 text-[13.5px] sm:text-[14.5px] xl:text-[15.5px] font-semibold text-white lg:whitespace-nowrap"
          >
            {personalInfo.titleParts.map((part, idx) => (
              <React.Fragment key={part}>
                <span>{part}</span>
                {idx < personalInfo.titleParts.length - 1 && (
                  <span className="text-[#22e5ff]" aria-hidden="true">
                    ·
                  </span>
                )}
              </React.Fragment>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42 }}
            className="mt-5 max-w-[440px] text-[13.5px] leading-[1.95] text-[#a8bbd9]"
          >
            {personalInfo.heroDescription}
          </motion.p>

          {/* Clean Reference Button Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.5 }}
            className="mt-7 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="btn-primary-neon inline-flex items-center gap-2 rounded-[6px] px-7 py-3.5 text-[13px] font-semibold tracking-wide text-white"
            >
              <span>View My Projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-[6px] border border-white/28 bg-[#050c1d]/70 px-7 py-3.5 text-[13px] font-medium text-white transition duration-250 hover:border-[#5ee7ff] hover:bg-white/[0.08]"
            >
              <span>Contact Me</span>
            </a>
          </motion.div>

          {/* Circular Social Icons (exact reference 44x44px bordered circles) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.58 }}
            className="mt-8 flex items-center gap-3.5"
          >
            {socialLinks.map((item) => {
              const isExternal = item.id === 'github' || item.id === 'linkedin';
              return (
                <a
                  key={item.id}
                  href={item.url || '#contact'}
                  target={isExternal && item.url ? '_blank' : undefined}
                  rel={isExternal && item.url ? 'noopener noreferrer' : undefined}
                  onClick={(e) => handleSocial(e, item)}
                  aria-label={item.label}
                  title={item.url ? `${item.label}: ${item.displayValue}` : item.configHint}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/28 bg-[#040a1a]/50 text-[#dce8fb] transition-all duration-250 hover:-translate-y-0.5 hover:border-[#5ee7ff] hover:bg-[#1e6bff] hover:text-white hover:shadow-[0_0_22px_rgba(34,184,255,0.55)]"
                >
                  {iconForSocial(item.id)}
                </a>
              );
            })}
          </motion.div>

          {/* Bottom-left Scroll Cue aligned exactly like reference */}
          <motion.a
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.72 }}
            href="#about"
            className="mt-12 hidden sm:inline-flex items-center gap-2 text-[9.5px] font-semibold uppercase tracking-[0.3em] text-[#8aa0c4] transition hover:text-[#5ee7ff]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#5ee7ff]" />
          </motion.a>
        </div>

        {/* Right Column — Bigger, Properly Aligned Cutout Portrait Anchored Flush to Bottom */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 0.9, 0.3, 1] }}
          className="relative lg:col-span-6 xl:col-span-7 flex items-end justify-center lg:justify-end self-end lg:pr-4 xl:pr-8"
        >
          {/* Frosted White-to-Blue Pill Badge aligned cleanly in open blue space beside portrait */}
          <div className="animate-float-chip hidden sm:flex absolute left-2 sm:left-8 lg:left-2 xl:left-16 top-[22%] sm:top-[24%] lg:top-[26%] z-20 items-center rounded-full bg-gradient-to-r from-white via-[#d4e7ff] to-[#80b8ff] px-5 py-2.5 text-[12px] font-bold tracking-wide text-[#04102a] shadow-[0_14px_34px_rgba(20,90,255,0.42)]">
            <span>{personalInfo.badgeText}</span>
          </div>

          <div className="animate-float-slow relative flex w-full justify-center lg:justify-end items-end">
            {personalInfo.heroImage ? (
              <div
                style={{
                  WebkitMaskImage:
                    'linear-gradient(to bottom, #000 0%, #000 88%, transparent 100%)',
                  maskImage:
                    'linear-gradient(to bottom, #000 0%, #000 88%, transparent 100%)',
                }}
                className="relative z-10 overflow-visible px-4 sm:px-6 pt-2 -mb-2"
              >
                <img
                  src={personalInfo.heroImage}
                  alt={personalInfo.fullName}
                  style={{
                    filter:
                      'drop-shadow(0 0 14px rgba(34, 184, 255, 0.62)) drop-shadow(0 0 38px rgba(30, 107, 255, 0.5))',
                  }}
                  className="h-[min(70vh,520px)] sm:h-[min(78vh,660px)] lg:h-[min(90vh,830px)] w-auto max-w-none object-contain object-bottom select-none"
                />
              </div>
            ) : (
              <div className="flex h-80 w-64 items-center justify-center rounded-3xl border border-[#22b8ff]/40 bg-[#081224]">
                <UserRound className="h-14 w-14 text-[#5ee7ff]/75" />
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Subtle Bottom-Right Vertical Scroll Indicator (01 | 07) */}
      <div className="pointer-events-none absolute bottom-7 right-6 lg:right-[3.5%] hidden sm:flex flex-col items-center gap-2 text-[9.5px] font-semibold tracking-[0.22em] text-[#8aa0c4] z-20">
        <span className="text-[#5ee7ff]">01</span>
        <span className="h-11 w-[1px] bg-gradient-to-b from-[#22e5ff] via-[#1e6bff]/50 to-transparent" />
        <span>07</span>
      </div>

      {/* Grounding clean bottom bar edge matching reference hero base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#02050c] to-transparent z-[15]"
      />
    </section>
  );
};
