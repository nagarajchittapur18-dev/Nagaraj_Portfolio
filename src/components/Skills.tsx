import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Cpu,
  Database,
  Layout,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  carouselSkills,
  skillCategories,
  type SkillCategory,
} from '../data/skills';
import { SkillLogo } from './SkillLogo';

const iconForCategory = (icon: SkillCategory['icon']) => {
  switch (icon) {
    case 'terminal':
      return <Terminal className="h-4 w-4 text-[#5ee7ff]" />;
    case 'layout':
      return <Layout className="h-4 w-4 text-[#5ee7ff]" />;
    case 'server':
      return <Server className="h-4 w-4 text-[#5ee7ff]" />;
    case 'database':
      return <Database className="h-4 w-4 text-[#5ee7ff]" />;
    case 'cpu':
      return <Cpu className="h-4 w-4 text-[#5ee7ff]" />;
    case 'wrench':
      return <Wrench className="h-4 w-4 text-[#5ee7ff]" />;
  }
};

export const Skills: React.FC = () => {
  const [active, setActive] = useState(0);
  const [showMatrix, setShowMatrix] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const dragStartIndex = useRef<number>(0);
  const didDrag = useRef(false);

  const total = carouselSkills.length;

  const wrap = (idx: number) => ((idx % total) + total) % total;
  const goPrev = () => setActive((prev) => wrap(prev - 1));
  const goNext = () => setActive((prev) => wrap(prev + 1));

  // Shortest circular signed offset across the 12 items
  const getOffset = (idx: number) => {
    let diff = idx - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  // Pointer drag / swipe scrubbing matching reference interaction
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    dragStartIndex.current = active;
    didDrag.current = false;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 10) {
      didDrag.current = true;
      const steps = Math.round(-dx / 55);
      const target = wrap(dragStartIndex.current + steps);
      if (target !== active) setActive(target);
    }
  };

  const handlePointerUp = () => {
    dragStartX.current = null;
  };

  const currentSkill = carouselSkills[active];

  return (
    <section id="skills" className="skills-section">
      {/* Eyebrow matching reference: 02 — WHAT I KNOW */}
      <div className="text-[10px] font-semibold uppercase tracking-[4px] text-[#5ee7ff]">
        02 — WHAT I KNOW
      </div>

      {/* Heading matching reference: My Skills */}
      <h2 className="mt-2 font-heading text-[clamp(50px,7vw,85px)] font-normal leading-[1.02] tracking-[1px] text-white">
        My <span className="text-gradient">Skills</span>
      </h2>

      {/* Carousel block (exact 4 children: subtitle, stage, caption, controls) */}
      <div className="skills-carousel mt-3">
        <p className="mb-[10px] text-[13px] tracking-[2px] text-[#9fb3d1]">
          Technologies &amp; Tools I Work With
        </p>

        {/* 3D Coverflow Stage */}
        <div
          className="skills-stage mt-4"
          role="region"
          aria-label="Skills carousel"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') goPrev();
            if (e.key === 'ArrowRight') goNext();
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {carouselSkills.map((skill, idx) => {
            const offset = getOffset(idx);
            const abs = Math.abs(offset);

            // Reference only renders offsets -3..+3 as visible 3D slides
            if (abs > 3) {
              return <div key={skill.name} aria-hidden="true" />;
            }

            const isActive = offset === 0;
            const zIndex = 100 - abs * 10;
            const opacity =
              abs === 0 ? 1 : abs === 1 ? 0.85 : abs === 2 ? 0.55 : 0.25;

            return (
              <button
                key={skill.name}
                type="button"
                tabIndex={-1}
                aria-label={skill.name}
                onClick={() => {
                  if (!didDrag.current) setActive(idx);
                }}
                style={
                  {
                    '--o': offset,
                    '--abs': abs,
                    zIndex,
                    opacity,
                  } as React.CSSProperties
                }
                className={`skill-slide ${isActive ? 'is-active' : ''}`}
              >
                <span className="slide-number">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <SkillLogo name={skill.name} />

                <span className="slide-name">{skill.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Caption */}
        <div className="mt-[18px] text-center">
          <h3 key={currentSkill.name} className="caption-title">
            {currentSkill.name}
          </h3>
          <p className="mt-1 text-[12px] tracking-[4px] text-[#6f86ad]">
            {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </p>
        </div>

        {/* Controls Row: Prev Arrow · Dots · Next Arrow (exact reference layout) */}
        <div className="mt-[22px] flex h-[44px] items-center justify-center gap-[22px]">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous skill"
            className="skills-arrow"
          >
            ←
          </button>

          <div className="flex items-center gap-[8px]" role="tablist" aria-label="Skill slides">
            {carouselSkills.map((skill, idx) => (
              <button
                key={skill.name}
                type="button"
                role="tab"
                aria-selected={idx === active}
                aria-label={`Jump to ${skill.name}`}
                onClick={() => setActive(idx)}
                className={`skills-dot ${idx === active ? 'is-on' : ''}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next skill"
            className="skills-arrow"
          >
            →
          </button>
        </div>
      </div>

      {/* Optional collapsible full category view keeps the stage clean & faithful to reference */}
      <div className="mt-10 flex flex-col items-center">
        <button
          type="button"
          onClick={() => setShowMatrix((v) => !v)}
          aria-expanded={showMatrix}
          className="inline-flex items-center gap-2 rounded-full border border-[#22b8ff]/35 bg-[#081224]/70 px-5 py-2 text-[11.5px] font-medium tracking-[0.12em] uppercase text-[#9fb3d1] transition hover:border-[#5ee7ff] hover:text-white cursor-pointer"
        >
          <span>{showMatrix ? 'Hide Full Skill List' : 'View All Skills by Category'}</span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-[#5ee7ff] transition-transform duration-300 ${
              showMatrix ? 'rotate-180' : ''
            }`}
          />
        </button>

        <AnimatePresence>
          {showMatrix && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 0.9, 0.3, 1] }}
              className="w-full overflow-hidden"
            >
              <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {skillCategories.map((category) => (
                  <div
                    key={category.id}
                    className="rounded-2xl border border-[#22b8ff]/30 bg-gradient-to-br from-[#0e1d3a] to-[#050b18] p-5"
                  >
                    <div className="mb-3.5 flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#22b8ff]/40 bg-[#0b4dff]/20">
                        {iconForCategory(category.icon)}
                      </div>
                      <h4 className="text-sm font-semibold text-white">{category.title}</h4>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((item) => (
                        <span
                          key={`${category.id}-${item.name}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#030814] px-3 py-1.5 text-xs font-medium text-[#dce8fb]"
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: item.accent }}
                            aria-hidden="true"
                          />
                          {item.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
