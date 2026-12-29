import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, Image as ImageIcon } from 'lucide-react';
import {
  certifications,
  credlyProfileUrl,
  type CertificationItem,
} from '../data/certifications';
import { SectionHeader } from './SectionHeader';

interface CertificationsProps {
  onUnconfiguredLink: (hint: string) => void;
}

export const Certifications: React.FC<CertificationsProps> = ({ onUnconfiguredLink }) => {
  const handleVerify = (e: React.MouseEvent, cert: CertificationItem) => {
    if (!cert.verifyUrl) {
      e.preventDefault();
      onUnconfiguredLink(
        `Verification link for "${cert.title}" isn't configured yet — add verifyUrl in src/data/certifications.ts`
      );
    }
  };

  return (
    <section
      id="certifications"
      className="relative overflow-hidden bg-[#030814] py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[360px] w-[520px] -translate-x-1/2 rounded-full bg-[#1e6bff]/14 blur-[160px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[7%]">
        <SectionHeader
          index="06"
          eyebrow="Verified Credly badges"
          title="CERTIFICATIONS &"
          highlight="CREDENTIALS"
          subtitle="Verified digital badges earned from Cisco, Google Cloud, and IBM SkillsBuild across AI, generative AI, and data science."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="card-neon group flex h-full flex-col overflow-hidden rounded-[24px] hover:-translate-y-1.5"
            >
              {/* Badge Artwork Stage */}
              <div className="relative flex h-[210px] w-full items-center justify-center overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_50%_45%,rgba(30,107,255,0.22),transparent_68%),linear-gradient(155deg,#0d1d3a_0%,#050b18_100%)] p-6">
                {cert.imageUrl ? (
                  <img
                    src={cert.imageUrl}
                    alt={`${cert.issuer} — ${cert.title} badge`}
                    loading="lazy"
                    className="max-h-full max-w-[170px] object-contain drop-shadow-[0_12px_22px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center">
                    <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#22b8ff]/40 bg-[#0b4dff]/20">
                      <ImageIcon className="h-5 w-5 text-[#5ee7ff]" />
                    </div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5ee7ff]">
                      Badge Image Placeholder
                    </p>
                  </div>
                )}

                <span className="absolute left-4 top-4 rounded-xl bg-gradient-to-br from-[#0b4dff] to-[#22b8ff] px-2.5 py-1 text-[11px] font-bold text-white shadow-[0_0_16px_rgba(34,184,255,0.45)]">
                  {cert.number}
                </span>

                <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#030814]/80 px-2.5 py-1 text-[10px] font-medium text-[#b4c7e6] backdrop-blur-sm">
                  <Calendar className="h-3 w-3 text-[#5ee7ff]" />
                  <span>{cert.issueDate}</span>
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5ee7ff]">
                  <Award className="h-4 w-4 shrink-0" />
                  <span>{cert.issuer}</span>
                </div>

                <h3 className="mt-2.5 text-[18px] font-bold text-white leading-snug">
                  {cert.title}
                </h3>

                <p className="mt-2.5 text-[13px] leading-[1.75] text-[#9fb3d1]">
                  {cert.summary}
                </p>

                {cert.verifyUrl ? (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto pt-5 inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#5ee7ff] transition hover:text-white"
                  >
                    <span>Verify on Credly</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => handleVerify(e, cert)}
                    className="mt-auto pt-5 inline-flex w-fit items-center gap-2 text-xs font-medium text-[#8aa0c4] transition hover:text-[#5ee7ff] cursor-pointer"
                  >
                    <span>Add verification link in certifications.ts</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Full Credly Wallet CTA */}
        <div className="mt-12 flex justify-center">
          <a
            href={credlyProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#22b8ff]/50 bg-[#081224]/80 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#dce8fb] transition hover:border-[#5ee7ff] hover:bg-[#1e6bff] hover:text-white hover:shadow-[0_0_24px_rgba(34,184,255,0.45)]"
          >
            <span>View Full Credly Badge Wallet</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
