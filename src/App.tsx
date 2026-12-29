import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Toast, type ToastMessage } from './components/Toast';

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'experience',
  'certifications',
  'contact',
];

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const timerRef = useRef<number | null>(null);

  const showToast = useCallback((text: string, tone: ToastMessage['tone'] = 'info') => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setToast({ id: Date.now(), text, tone });
    timerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 4500);
  }, []);

  const dismissToast = useCallback(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setToast(null);
  }, []);

  // Scroll-spy active navigation highlight (reliable for both short and tall sections)
  useEffect(() => {
    const updateActive = () => {
      const marker = window.scrollY + Math.min(window.innerHeight * 0.35, 280);
      let current = 'home';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= marker) {
          current = id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'contact';
      }

      setActiveSection(current === 'experience' ? 'education' : current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleResumeClick = useCallback(() => {
    showToast(
      'Downloading Nagaraj_Chitapur_Resume.pdf — replace the file in public/resume/ anytime.',
      'success'
    );
  }, [showToast]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#03060f] text-white overflow-x-clip">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-lg focus:bg-[#0b4dff] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar activeSection={activeSection} onResumeClick={handleResumeClick} />

        <main>
          <Hero onUnconfiguredLink={(hint) => showToast(hint, 'info')} />
          <About />
          <Skills />
          <Projects onUnconfiguredLink={(hint) => showToast(hint, 'info')} />
          <Education />
          <Experience />
          <Certifications onUnconfiguredLink={(hint) => showToast(hint, 'info')} />
          <Contact onUnconfiguredLink={(hint) => showToast(hint, 'info')} />
        </main>

        <Footer onUnconfiguredLink={(hint) => showToast(hint, 'info')} />

        <Toast toast={toast} onDismiss={dismissToast} />
      </div>
    </MotionConfig>
  );
}

export default App;
