import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, TerminalSquare } from 'lucide-react';
import { experienceList } from '../data/personalInfo';
import { SectionHeader } from './SectionHeader';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#060d1d] py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-10 h-[340px] w-[340px] rounded-full bg-[#22b8ff]/14 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[7%]">
        <SectionHeader
          index="05"
          eyebrow="Practical exposure"
          title="INTERNSHIPS &"
          highlight="EXPERIENCE"
          subtitle="Hands-on internship and development training experiences strengthening my Python and full-stack engineering skills."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {experienceList.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="card-neon flex flex-col rounded-[24px] p-6 sm:p-8 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#22b8ff]/45 bg-[#0b4dff]/20">
                  {idx === 0 ? (
                    <Briefcase className="h-5 w-5 text-[#5ee7ff]" />
                  ) : (
                    <TerminalSquare className="h-5 w-5 text-[#5ee7ff]" />
                  )}
                </div>
                <span className="rounded-full border border-[#22b8ff]/35 bg-white/[0.04] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5ee7ff]">
                  {exp.category}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold text-white">{exp.role}</h3>
              <p className="mt-1 text-sm font-semibold text-[#5ee7ff]">{exp.organization}</p>

              <p className="mt-4 text-sm leading-[1.8] text-[#b4c7e6]">
                {exp.description}
              </p>

              <div className="mt-auto pt-5 flex flex-wrap gap-2">
                {exp.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-xl border border-white/12 bg-[#040a18] px-3 py-1.5 text-xs font-medium text-[#d7e5fb]"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
