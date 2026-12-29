import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin, Award } from 'lucide-react';
import { educationList } from '../data/personalInfo';
import { SectionHeader } from './SectionHeader';

export const Education: React.FC = () => {
  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#030814] py-24 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/3 h-[340px] w-[340px] rounded-full bg-[#1e6bff]/18 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[7%]">
        <SectionHeader
          index="04"
          eyebrow="Academic background"
          title="MY"
          highlight="EDUCATION"
          subtitle="Academic foundation supporting my software engineering, full-stack development, and AI/ML interests."
        />

        {/* Modern Academic Timeline */}
        <div className="relative mt-14 pl-8 sm:pl-12 max-w-4xl">
          {/* Glowing vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] rounded-full bg-gradient-to-b from-[#5ee7ff] via-[#1e6bff] to-transparent"
          />

          <div className="space-y-8">
            {educationList.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] sm:-left-[39px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#5ee7ff] bg-[#030814] shadow-[0_0_16px_rgba(94,231,255,0.75)]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#5ee7ff]" />
                </span>

                <article className="card-neon rounded-[24px] p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#22b8ff]/45 bg-[#0b4dff]/20 shadow-[0_0_20px_rgba(34,184,255,0.22)]">
                        <GraduationCap className="h-6 w-6 text-[#5ee7ff]" />
                      </div>
                      <div>
                        <span className="inline-flex items-center rounded-full border border-[#22b8ff]/40 bg-[#0b4dff]/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5ee7ff]">
                          {edu.status}
                        </span>
                        <h3 className="mt-2.5 text-xl sm:text-2xl font-bold text-white">
                          {edu.degree}
                        </h3>
                        <p className="mt-1 text-base font-medium text-[#dce8fb]">
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22b8ff]/35 bg-[#0b4dff]/15 px-3.5 py-1.5 text-xs font-medium text-[#dce8fb]">
                        <Calendar className="h-3.5 w-3.5 text-[#5ee7ff]" />
                        <span>{edu.period}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5ee7ff]/40 bg-[#040a18] px-3.5 py-1.5 text-xs font-semibold text-[#5ee7ff]">
                        <Award className="h-3.5 w-3.5" />
                        <span>CGPA: {edu.cgpa}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs text-[#9fb3d1]">
                        <MapPin className="h-3.5 w-3.5 text-[#5ee7ff]" />
                        <span>{edu.location}</span>
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 text-sm sm:text-[15px] leading-[1.85] text-[#b4c7e6] max-w-2xl">
                    {edu.description}
                  </p>
                </article>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
