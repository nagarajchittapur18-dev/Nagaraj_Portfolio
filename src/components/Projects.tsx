import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  Github,
  Sparkles,
  X,
} from 'lucide-react';
import { projects, type ProjectItem } from '../data/projects';
import { ProjectVisual } from './ProjectVisual';
import { SectionHeader } from './SectionHeader';

interface ProjectsProps {
  onUnconfiguredLink: (hint: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onUnconfiguredLink }) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const sectionRef = useRef<HTMLDivElement | null>(null);

  // Subtle scroll-linked blue portal ring echo from reference site
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start center'],
  });
  const portalScale = useTransform(scrollYProgress, [0, 1], [0.7, 1.12]);
  const portalOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 0.55, 0.25]);

  const featuredProject = projects.find((p) => p.featured) ?? projects[0];
  const otherProjects = projects.filter((p) => p.id !== featuredProject.id);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  const handleRepoClick = (e: React.MouseEvent, project: ProjectItem) => {
    if (!project.githubUrl) {
      e.preventDefault();
      onUnconfiguredLink(
        `GitHub link for "${project.shortTitle}" isn't set yet — add githubUrl in src/data/projects.ts`
      );
    }
  };

  return (
    <section id="projects" ref={sectionRef} className="relative overflow-hidden bg-[#030814]">
      {/* Blue Portal Transition Band (reference site signature into light section) */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative h-16 sm:h-24 w-full overflow-hidden bg-[#030814]"
      >
        <motion.div
          style={{ scale: portalScale, opacity: portalOpacity }}
          className="absolute left-1/2 -bottom-28 h-[220px] w-[130vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(circle_at_50%_100%,#22b8ff_0%,#1e6bff_45%,#0b4dff_75%,transparent_100%)] blur-[22px]"
        />
      </div>

      {/* Contrasting Light Showcase Surface (#d4d4d4 from reference site) */}
      <div className="projects-light-band relative py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[7%]">
          <SectionHeader
            index="03"
            eyebrow="Selected engineering work"
            title="FEATURED"
            highlight="PROJECTS"
            subtitle="Practical applications combining Python, full-stack web engineering, machine learning, NLP, and computer vision."
            theme="light"
            align="center"
          />

          {/* Major Featured Project Card */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, ease: [0.22, 0.9, 0.3, 1] }}
            className="group relative mt-16 rounded-[26px] border-[1.5px] border-[#22b8ff]/80 bg-gradient-to-br from-[#0e1f3d] via-[#071124] to-[#040914] p-6 sm:p-9 lg:p-11 shadow-[0_24px_65px_rgba(6,13,29,0.35),0_0_32px_rgba(30,107,255,0.2)]"
          >
            {/* Floating Top-Left Ribbon Badge */}
            <div className="absolute -top-4 left-6 sm:left-10 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0b4dff] to-[#22b8ff] px-4 py-1.5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-white shadow-[0_8px_22px_rgba(11,77,255,0.45)]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Featured Project · {featuredProject.number}</span>
            </div>

            <div className="grid grid-cols-1 gap-9 lg:grid-cols-12 lg:items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6 flex flex-col">
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#5ee7ff]">
                  {featuredProject.category}
                </p>

                <h3 className="mt-2 font-heading uppercase text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.03] text-white">
                  AI-Based GST Fraud Detection{' '}
                  <span className="text-gradient">&amp; Risk Analysis System</span>
                </h3>

                <p className="mt-4 text-sm sm:text-[15px] leading-[1.8] text-[#b4c7e6]">
                  {featuredProject.description}
                </p>

                {/* Highlight Key Features */}
                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12.5px] text-[#d7e5fb]">
                  {featuredProject.features.slice(0, 6).map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5ee7ff]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Chips */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {featuredProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-[#22b8ff]/35 bg-[#040a18] px-3 py-1.5 text-[11.5px] font-medium text-[#dce8fb]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(featuredProject)}
                    className="btn-primary-neon inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-[12.5px] font-semibold text-white cursor-pointer"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Features</span>
                  </button>

                  <a
                    href={featuredProject.githubUrl || '#projects'}
                    target={featuredProject.githubUrl ? '_blank' : undefined}
                    rel={featuredProject.githubUrl ? 'noopener noreferrer' : undefined}
                    onClick={(e) => handleRepoClick(e, featuredProject)}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/[0.05] px-5 py-2.5 text-[12.5px] font-medium text-white transition hover:border-[#5ee7ff] hover:bg-[#1e6bff]/25"
                  >
                    <Github className="h-4 w-4 text-[#5ee7ff]" />
                    <span>{featuredProject.githubUrl ? 'GitHub Repo' : 'Repo Link Pending'}</span>
                  </a>

                  {featuredProject.liveUrl && (
                    <a
                      href={featuredProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#22b8ff]/50 bg-[#0b4dff]/20 px-5 py-2.5 text-[12.5px] font-medium text-[#5ee7ff] transition hover:bg-[#1e6bff] hover:text-white"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Right Preview Mockup */}
              <div className="lg:col-span-6">
                <ProjectVisual project={featuredProject} featured />
              </div>
            </div>
          </motion.article>

          {/* Divider Heading with flanking gradient lines (reference signature) */}
          <div className="mt-16 mb-10 flex items-center justify-center gap-5">
            <span className="h-[2px] flex-1 max-w-[180px] rounded-full bg-gradient-to-r from-transparent to-[#0b4dff]" />
            <h3 className="font-heading uppercase text-[clamp(1.6rem,3vw,2.3rem)] tracking-[0.06em] text-[#091120] text-center">
              More <span className="text-gradient-light">Projects</span>
            </h3>
            <span className="h-[2px] flex-1 max-w-[180px] rounded-full bg-gradient-to-l from-transparent to-[#0b4dff]" />
          </div>

          {/* 3-Column Dark Navy Project Cards Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {otherProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="group flex h-full flex-col rounded-[22px] border-[1.5px] border-[#22b8ff]/50 bg-gradient-to-br from-[#0e1f3d] via-[#071124] to-[#040914] p-5 sm:p-6 shadow-[0_18px_45px_rgba(6,13,29,0.3)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#5ee7ff] hover:shadow-[0_24px_55px_rgba(6,13,29,0.42),0_0_26px_rgba(30,107,255,0.28)]"
              >
                {/* Top badge + category */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0b4dff] to-[#22b8ff] text-xs font-bold text-white shadow-[0_0_18px_rgba(34,184,255,0.45)]">
                    {project.number}
                  </span>
                  <span className="rounded-full border border-[#22b8ff]/35 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#5ee7ff]">
                    {project.category}
                  </span>
                </div>

                {/* Title & Description */}
                <h4 className="font-heading uppercase text-[24px] leading-[1.08] tracking-[0.03em] text-white">
                  {project.shortTitle}
                </h4>
                <p className="mt-2.5 text-[13px] leading-[1.75] text-[#9fb3d1]">
                  {project.description}
                </p>

                {/* Preview Placeholder */}
                <div className="mt-4 h-[106px]">
                  <ProjectVisual project={project} />
                </div>

                {/* Tech Stack Chips */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/12 bg-[#040a18] px-2.5 py-1 text-[11px] font-medium text-[#d7e5fb]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions pinned to bottom */}
                <div className="mt-auto pt-5 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0b4dff] to-[#22b8ff] px-3.5 py-2 text-[12px] font-semibold text-white transition hover:brightness-110 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>Details</span>
                  </button>

                  <a
                    href={project.githubUrl || '#projects'}
                    target={project.githubUrl ? '_blank' : undefined}
                    rel={project.githubUrl ? 'noopener noreferrer' : undefined}
                    onClick={(e) => handleRepoClick(e, project)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/22 bg-white/[0.04] px-3.5 py-2 text-[12px] font-medium text-white transition hover:border-[#5ee7ff] hover:bg-[#1e6bff]/25"
                  >
                    <Github className="h-3.5 w-3.5 text-[#5ee7ff]" />
                    <span>{project.githubUrl ? 'GitHub' : 'Repo Pending'}</span>
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#22b8ff]/50 bg-[#0b4dff]/20 px-3.5 py-2 text-[12px] font-medium text-[#5ee7ff] transition hover:bg-[#1e6bff] hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#02050c]/85 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25, ease: [0.22, 0.9, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-[#22b8ff]/60 bg-gradient-to-br from-[#0e1f3d] via-[#071124] to-[#040914] p-6 sm:p-8 shadow-[0_25px_75px_rgba(0,0,0,0.8),0_0_35px_rgba(30,107,255,0.28)]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.05] text-[#b4c7e6] transition hover:border-[#5ee7ff] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="inline-flex items-center gap-2 rounded-full border border-[#22b8ff]/40 bg-[#0b4dff]/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5ee7ff]">
                Project {selectedProject.number} · {selectedProject.category}
              </span>

              <h3
                id="project-modal-title"
                className="mt-3 pr-8 font-heading uppercase text-[clamp(1.7rem,3.6vw,2.5rem)] leading-[1.05] text-white"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm leading-[1.8] text-[#b4c7e6]">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#5ee7ff] mb-3">
                  Key Features
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#dce8fb]">
                  {selectedProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5ee7ff]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#5ee7ff] mb-3">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-[#22b8ff]/35 bg-[#040a18] px-3 py-1.5 text-xs font-medium text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <a
                  href={selectedProject.githubUrl || '#projects'}
                  target={selectedProject.githubUrl ? '_blank' : undefined}
                  rel={selectedProject.githubUrl ? 'noopener noreferrer' : undefined}
                  onClick={(e) => handleRepoClick(e, selectedProject)}
                  className="btn-primary-neon inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-semibold text-white"
                >
                  <Github className="h-4 w-4" />
                  <span>{selectedProject.githubUrl ? 'Open GitHub Repository' : 'Configure GitHub URL'}</span>
                </a>

                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#22b8ff]/50 bg-[#0b4dff]/20 px-5 py-2.5 text-xs font-semibold text-[#5ee7ff] transition hover:bg-[#1e6bff] hover:text-white"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Open Live Demo</span>
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
