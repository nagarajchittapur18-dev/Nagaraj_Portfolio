import React from 'react';
import {
  ShieldAlert,
  Activity,
  Sprout,
  FileSearch,
  MessageSquareCode,
  MessageSquareWarning,
  Navigation,
  ScanFace,
  Lock,
} from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectVisualProps {
  project: ProjectItem;
  featured?: boolean;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({ project, featured = false }) => {
  if (project.imageUrl) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#22b8ff]/35 bg-[#060d1d]">
        <img
          src={project.imageUrl}
          alt={`${project.title} preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  if (featured && project.visualTheme === 'gst') {
    return (
      <div className="relative flex h-full min-h-[260px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#22b8ff]/40 bg-gradient-to-br from-[#0d1f3e] via-[#071226] to-[#040915] p-5 shadow-[0_0_40px_rgba(30,107,255,0.2)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-[#1e6bff]/25 blur-3xl"
        />
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#22b8ff]/50 bg-[#0b4dff]/20">
              <ShieldAlert className="h-4 w-4 text-[#5ee7ff]" />
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-white">Risk Analytics Preview</p>
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#5ee7ff]">Concept UI Mockup</p>
            </div>
          </div>
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#22e5ff]/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#1e6bff]/60" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
        </div>

        {/* Stylized abstract chart preview — illustrative layout only, no fake real-world metrics */}
        <div className="relative z-10 my-5 grid grid-cols-12 items-end gap-2 rounded-xl border border-white/10 bg-[#030814]/80 p-4 h-36">
          {[36, 54, 42, 78, 60, 88, 50, 70, 94, 48, 64, 82].map((h, i) => (
            <div key={i} className="flex h-full items-end">
              <div
                style={{ height: `${h}%` }}
                className={`w-full rounded-t-md ${
                  h >= 85
                    ? 'bg-gradient-to-t from-[#0b4dff] to-[#22e5ff] shadow-[0_0_12px_rgba(34,229,255,0.45)]'
                    : 'bg-gradient-to-t from-[#0c1a33] to-[#1e6bff]/75'
                }`}
              />
            </div>
          ))}
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-2.5 text-[10px]">
          {['Anomaly Scan', 'SHAP Explain', 'Model Compare'].map((label) => (
            <div
              key={label}
              className="rounded-lg border border-[#22b8ff]/25 bg-white/[0.04] px-2.5 py-2 text-center font-medium text-[#b4c7e6]"
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const themeMap = {
    gst: { icon: ShieldAlert, tag: 'Risk Engine', bars: [45, 72, 60, 88] },
    stress: { icon: Activity, tag: 'Emotion CV', bars: [35, 68, 52, 80] },
    agro: { icon: Sprout, tag: 'Crop AI', bars: [62, 78, 55, 90] },
    phishing: { icon: FileSearch, tag: 'OCR & NLP', bars: [80, 48, 70, 64] },
    campus: { icon: MessageSquareCode, tag: 'Campus Hub', bars: [58, 74, 85, 62] },
    safe: { icon: Navigation, tag: 'Safe Routes', bars: [42, 64, 78, 92] },
    hate: { icon: MessageSquareWarning, tag: 'NLP BiLSTM', bars: [66, 84, 52, 76] },
  }[project.visualTheme];

  const Icon = themeMap.icon;
  const SecondaryIcon = project.visualTheme === 'stress' ? ScanFace : project.visualTheme === 'phishing' ? Lock : null;

  return (
    <div className="relative flex h-full w-full items-center justify-between overflow-hidden rounded-xl border border-[#22b8ff]/30 bg-gradient-to-br from-[#0e1f3d] via-[#071124] to-[#040914] p-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -bottom-8 h-28 w-28 rounded-full bg-[#1e6bff]/25 blur-2xl"
      />
      <div className="relative z-10 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#5ee7ff]/40 bg-gradient-to-br from-[#1e6bff]/30 to-[#0b4dff]/15 shadow-[0_0_20px_rgba(34,184,255,0.22)]">
          <Icon className="h-6 w-6 text-[#5ee7ff]" />
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5ee7ff]">
            {themeMap.tag}
          </p>
          <p className="text-xs text-[#9fb3d1]">UI Preview Placeholder</p>
        </div>
      </div>

      <div className="relative z-10 flex items-end gap-1.5 h-12 pr-1">
        {SecondaryIcon ? (
          <SecondaryIcon className="h-9 w-9 text-[#22b8ff]/45" />
        ) : (
          themeMap.bars.map((height, idx) => (
            <span
              key={idx}
              style={{ height: `${height}%` }}
              className="w-2.5 rounded-t bg-gradient-to-t from-[#0b4dff]/60 to-[#5ee7ff]/90"
            />
          ))
        )}
      </div>
    </div>
  );
};
