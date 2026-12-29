import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { personalInfo, socialLinks, type SocialLinkConfig } from '../data/personalInfo';

interface FooterProps {
  onUnconfiguredLink: (hint: string) => void;
}

const footerNav = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
];

export const Footer: React.FC<FooterProps> = ({ onUnconfiguredLink }) => {
  const year = new Date().getFullYear();

  const handleSocial = (e: React.MouseEvent, item: SocialLinkConfig) => {
    if (!item.url) {
      e.preventDefault();
      onUnconfiguredLink(item.configHint);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#02050c]">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[7%] py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Identity */}
          <div className="flex flex-col gap-2">
            <a href="#home" aria-label="Back to home">
              <BrandMark size={40} showWordmark wordmark={personalInfo.firstName} />
            </a>
            <p className="text-sm font-medium text-white">{personalInfo.fullName}</p>
            <p className="text-xs text-[#8aa0c4]">{personalInfo.titleLine}</p>
          </div>

          {/* Nav Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap lg:flex-nowrap items-center gap-x-5 gap-y-2.5">
            {footerNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap text-xs font-medium text-[#9fb3d1] transition hover:text-[#5ee7ff]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Socials + Back to Top */}
          <div className="flex items-center gap-3">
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
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.03] text-[#b4c7e6] transition hover:border-[#5ee7ff] hover:bg-[#1e6bff] hover:text-white"
                >
                  {item.id === 'github' ? (
                    <Github className="h-4 w-4" />
                  ) : item.id === 'linkedin' ? (
                    <Linkedin className="h-4 w-4" />
                  ) : item.id === 'phone' ? (
                    <Phone className="h-4 w-4" />
                  ) : (
                    <Mail className="h-4 w-4" />
                  )}
                </a>
              );
            })}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="ml-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#22b8ff]/50 bg-[#081224] text-[#5ee7ff] transition hover:border-[#5ee7ff] hover:bg-[#1e6bff] hover:text-white cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-[11px] tracking-[0.08em] text-[#6f86ad] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {personalInfo.fullName}. All rights reserved.
          </p>
          <p>Crafted with React, TypeScript, Tailwind CSS &amp; Framer Motion</p>
        </div>
      </div>
    </footer>
  );
};
