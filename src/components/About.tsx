import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { BrainCircuit, Code2, Database, GraduationCap, Layers3, Sparkles } from 'lucide-react';
import {
  educationList,
  focusAreas,
  personalInfo,
  verifiedStats,
  type FocusItem,
} from '../data/personalInfo';
import { SectionHeader } from './SectionHeader';

const AnimatedCount: React.FC<{ value: number; suffix?: string }> = ({ value, suffix = '' }) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCount(value);
      return;
    }

    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

const iconForFocus = (icon: FocusItem['icon']) => {
  switch (icon) {
    case 'code':
      return <Code2 className="h-6 w-6 text-[#5ee7ff]" />;
    case 'layers':
      return <Layers3 className="h-6 w-6 text-[#5ee7ff]" />;
    case 'brain':
      return <BrainCircuit className="h-6 w-6 text-[#5ee7ff]" />;
    case 'database':
      return <Database className="h-6 w-6 text-[#5ee7ff]" />;
  }
};

export const About: React.FC = () => {
  const primaryEducation = educationList[0];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#060d1d] py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle Ambient Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[380px] w-[380px] rounded-full bg-[#1e6bff]/18 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[7%]">
        <SectionHeader
          index="01"
          eyebrow="Get to know me"
          title="ABOUT"
          highlight="ME"
        />

        {/* 2-Column Narrative + Visual Frame */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 0.9, 0.3, 1] }}
            className="lg:col-span-7 space-y-5"
          >
            {personalInfo.aboutParagraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-[14.5px] sm:text-[15.5px] leading-[1.95] text-[#b4c7e6]"
              >
                {para}
              </p>
            ))}

            {/* Career Objective highlight */}
            <div className="card-glass rounded-2xl border-l-[3px] border-l-[#22b8ff] p-5 mt-6">
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#5ee7ff] mb-2">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Career Objective</span>
              </div>
              <p className="text-sm sm:text-[15px] leading-[1.8] text-[#dce8fb]">
                {personalInfo.objective}
              </p>
            </div>

            {/* Education quick card */}
            {primaryEducation && (
              <div className="card-glass rounded-2xl border-l-[3px] border-l-[#1e6bff] p-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#22b8ff]/40 bg-[#0b4dff]/20">
                    <GraduationCap className="h-5 w-5 text-[#5ee7ff]" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#5ee7ff]">
                      Education · {primaryEducation.status}
                    </p>
                    <h3 className="mt-1 text-base font-semibold text-white">
                      {primaryEducation.degree}
                    </h3>
                    <p className="text-sm text-[#9fb3d1]">
                      {primaryEducation.institution}, {primaryEducation.location}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Right 4:5 Portrait Frame with Rotating Conic Neon Border + Floating Glass Chips */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 0.9, 0.3, 1] }}
            className="relative lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[390px]">
              {/* Floating Chips */}
              <div className="animate-float-chip hidden sm:flex absolute -left-6 top-10 z-20 items-center gap-2 rounded-full border border-[#22b8ff]/45 bg-[#07142b]/90 px-4 py-2 text-xs font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#22e5ff]" />
                Python &amp; FastAPI
              </div>
              <div
                style={{ animationDelay: '1.2s' }}
                className="animate-float-chip hidden sm:flex absolute -right-5 top-1/2 z-20 items-center gap-2 rounded-full border border-[#22b8ff]/45 bg-[#07142b]/90 px-4 py-2 text-xs font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full bg-[#1e6bff]" />
                AI / ML &amp; NLP
              </div>
              <div
                style={{ animationDelay: '2.1s' }}
                className="animate-float-chip hidden sm:flex absolute left-6 -bottom-6 z-20 items-center gap-2 rounded-full border border-[#22b8ff]/45 bg-[#07142b]/90 px-4 py-2 text-xs font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md"
              >
                <span className="h-2 w-2 rounded-full bg-[#5ee7ff]" />
                Bengaluru, India
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[34px] bg-gradient-to-b from-[#22e5ff]/20 via-[#1e6bff]/18 to-transparent blur-2xl"
              />

              <div className="conic-frame shadow-[0_24px_65px_rgba(0,0,0,0.65)]">
                <div className="conic-frame-inner aspect-[4/5] relative">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.fullName}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#03060f]/85 via-[#03060f]/30 to-transparent"
                  />
                  <div className="absolute bottom-8 left-5 right-5 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-white leading-tight">
                        {personalInfo.fullName}
                      </p>
                      <p className="text-[11px] text-[#5ee7ff]">
                        MCA · Presidency University
                      </p>
                    </div>
                    <span className="rounded-full border border-[#5ee7ff]/45 bg-[#040c1d]/80 px-2.5 py-0.5 font-heading text-xs tracking-[0.16em] text-[#5ee7ff] backdrop-blur-sm">
                      {personalInfo.initials}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Verified Highlights Stat Bar */}
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {verifiedStats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="card-glass rounded-2xl p-6 text-center transition hover:border-[#22b8ff]/50"
            >
              <div className="font-heading text-[48px] sm:text-[54px] leading-none text-gradient">
                <AnimatedCount value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-2 text-sm font-semibold text-white">{stat.label}</p>
              <p className="mt-1 text-xs text-[#8aa0c4]">{stat.sublabel}</p>
            </motion.div>
          ))}
        </div>

        {/* What I Do — 4-Column Focus Grid */}
        <div className="mt-20">
          <motion.h3
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="font-heading uppercase text-[clamp(1.9rem,3.4vw,2.7rem)] text-white mb-7"
          >
            WHAT I <span className="text-gradient">DO</span>
          </motion.h3>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {focusAreas.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.07 }}
                className="card-neon group rounded-2xl p-6 hover:-translate-y-1.5"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-[#22b8ff]/40 bg-[#0b4dff]/20 transition group-hover:shadow-[0_0_20px_rgba(34,184,255,0.4)]">
                  {iconForFocus(item.icon)}
                </div>
                <h4 className="text-base font-semibold text-white">{item.title}</h4>
                <p className="mt-2.5 text-[13px] leading-[1.75] text-[#9fb3d1]">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
