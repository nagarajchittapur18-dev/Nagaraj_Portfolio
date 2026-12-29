import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { personalInfo } from '../data/personalInfo';

interface NavbarProps {
  activeSection: string;
  onResumeClick: () => void;
}

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onResumeClick }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#03060f]/92 backdrop-blur-xl border-b border-white/12 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'bg-[#03060f]/75 backdrop-blur-lg border-b border-white/[0.07]'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[76px] lg:h-[82px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-[6%]"
      >
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5ee7ff] rounded-lg"
          aria-label="Nagaraj Chitapur — Home"
        >
          <BrandMark size={42} showWordmark wordmark={personalInfo.firstName} />
        </a>

        {/* Desktop Links */}
        <ul className="hidden xl:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`relative text-[12.5px] font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? 'text-white drop-shadow-[0_0_10px_rgba(94,231,255,0.65)]'
                      : 'text-[#9fb3d1] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navActiveUnderline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-[#5ee7ff] to-[#1e6bff]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={personalInfo.resumeUrl}
            download={personalInfo.resumeFileName}
            onClick={onResumeClick}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#22b8ff] bg-[#081224]/70 px-5 py-2.5 text-[12px] font-semibold tracking-wide text-white transition-all duration-250 hover:bg-[#1e6bff] hover:border-[#5ee7ff] hover:shadow-[0_0_24px_rgba(34,184,255,0.5)]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white transition hover:border-[#22b8ff] hover:bg-[#1e6bff]/20 xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Responsive Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 0.9, 0.3, 1] }}
            className="overflow-hidden border-t border-white/10 bg-[#030712]/98 backdrop-blur-xl xl:hidden"
          >
            <div className="mx-auto max-w-[1440px] px-6 py-5 flex flex-col gap-1.5">
              {navItems.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleLinkClick}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.035 }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#1e6bff]/20 text-[#5ee7ff] border border-[#22b8ff]/40'
                        : 'text-[#b4c7e6] hover:bg-white/[0.06] hover:text-white border border-transparent'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] tracking-[0.2em] text-[#6f86ad]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}

              <a
                href={personalInfo.resumeUrl}
                download={personalInfo.resumeFileName}
                onClick={() => {
                  onResumeClick();
                  setMobileOpen(false);
                }}
                className="btn-primary-neon mt-3 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white sm:hidden"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
