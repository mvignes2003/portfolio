import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  House, User, Briefcase, FolderGit2, Mail, Globe,
  Sun, Moon, Menu, X, ArrowDown, Download, Code2, Server, Cloud
} from 'lucide-react';
import profileImg from './assets/profile.png';

// Brand SVGs
function GithubIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" fill="#0A66C2" />
    </svg>
  );
}

const HERO_ROLES = [
  'PHP & Laravel Developer',
  'Backend Developer',
  'Deployment & Cloud Enthusiast',
];

function TypewriterRole({ texts }) {
  const [displayed, setDisplayed] = useState('');
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState('typing');

  useEffect(() => {
    const current = texts[index % texts.length];
    let timer;

    if (phase === 'typing') {
      if (displayed.length < current.length) {
        timer = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
      } else {
        timer = setTimeout(() => setPhase('pausing'), 1800);
      }
    } else if (phase === 'pausing') {
      timer = setTimeout(() => setPhase('deleting'), 400);
    } else if (displayed.length > 0) {
      timer = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
    } else {
      timer = setTimeout(() => {
        setIndex((prev) => prev + 1);
        setPhase('typing');
      }, 120);
    }

    return () => clearTimeout(timer);
  }, [displayed, phase, index, texts]);

  return (
    <span className="inline-flex items-center">
      <span>{displayed}</span>
      <span className="animate-pulse text-indigo-500 dark:text-purple-400 ml-0.5 font-normal">|</span>
    </span>
  );
}

const NAV_ITEMS = [
  { id: 'hero', label: 'Home', icon: House },
  { id: 'skills', label: 'Skills', icon: User },
  { id: 'experience', label: 'Experience', icon: Briefcase },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'contact', label: 'Contact', icon: Mail },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resumeNote, setResumeNote] = useState('');

  // Theme state: defaults to Light Mode (false) on first visit
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const isManualScroll = useRef(false);
  const scrollTimeout = useRef(null);
  const activeSectionRef = useRef('hero');

  const handleResumeDownload = async () => {
    try {
      const res = await fetch('/resume.pdf', { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('pdf')) {
        const link = document.createElement('a');
        link.href = '/resume.pdf';
        link.download = 'Vignesh_M_Resume.pdf';
        link.click();
        return;
      }
    } catch {
      // Fall through to inline notice when resume.pdf is not present yet
    }
    setResumeNote('Resume PDF coming soon — feel free to contact me directly.');
    setTimeout(() => setResumeNote(''), 3500);
  };

  // Smooth scroll handler with clean URL update & scroll-lock to prevent thrashing
  const scrollTo = useCallback((id) => {
    isManualScroll.current = true;
    clearTimeout(scrollTimeout.current);

    activeSectionRef.current = id;
    setActiveSection(id);

    const element = document.getElementById(id);
    if (element) {
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offset = elementRect - bodyRect - 75;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }

    // Update URL hash cleanly
    if (window.history.pushState) {
      const newUrl = id === 'hero' ? window.location.pathname + window.location.search : `#${id}`;
      window.history.pushState(null, '', newUrl);
    }
    setMobileMenuOpen(false);

    // Keep manual flag true until smooth scroll completes (750ms)
    scrollTimeout.current = setTimeout(() => {
      isManualScroll.current = false;
    }, 750);
  }, []);

  // Initial load check for hash
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && NAV_ITEMS.some((item) => item.id === hash)) {
      const timer = setTimeout(() => {
        scrollTo(hash);
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [scrollTo]);

  // Scroll Spy: Update active section and URL hash while scrolling
  useEffect(() => {
    let timer;
    const handleScroll = () => {
      // Prevent scroll-listener from fighting the smooth scroll animation
      if (isManualScroll.current) return;

      const scrollPos = window.scrollY + 180;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            if (activeSectionRef.current !== item.id) {
              activeSectionRef.current = item.id;
              setActiveSection(item.id);

              // Debounced URL update so rapid scrolling doesn't spam history
              clearTimeout(timer);
              timer = setTimeout(() => {
                if (window.history.replaceState) {
                  const target = item.id === 'hero' ? window.location.pathname + window.location.search : `#${item.id}`;
                  if (window.location.hash !== (item.id === 'hero' ? '' : `#${item.id}`)) {
                    window.history.replaceState(null, '', target);
                  }
                }
              }, 120);
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
      clearTimeout(scrollTimeout.current);
    };
  }, []);

  // Left Floating Dock Items
  const leftDockItems = [
    {
      label: 'GitHub',
      href: 'https://github.com',
      icon: <GithubIcon className="w-[18px] h-[18px] flex-shrink-0 fill-current text-black dark:text-white" />
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com',
      icon: <LinkedinIcon className="w-[18px] h-[18px] flex-shrink-0 fill-current text-[#0A66C2]" />
    },
    {
      label: 'Portfolio',
      href: '#hero',
      sectionId: 'hero',
      icon: <Globe className="w-[18px] h-[18px] flex-shrink-0 text-violet-600 dark:text-violet-400" />
    },
    {
      label: 'Email',
      href: '#contact',
      sectionId: 'contact',
      icon: <Mail className="w-[18px] h-[18px] flex-shrink-0 text-[#EA4335]" />
    },
  ];

  return (
    <div className="min-h-screen bg-[#eef2ff] dark:bg-[#090714] text-[#0f172a] dark:text-[#fafafa] font-sans relative selection:bg-purple-600 selection:text-white transition-colors duration-300">

      {/* Background Radial Grid Pattern */}
      <div
        className="fixed inset-0 pointer-events-none opacity-40 z-0"
        style={{
          backgroundImage: isDark
            ? 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 1.2px, transparent 1.2px)'
            : 'radial-gradient(circle, rgba(99, 102, 241, 0.18) 1.2px, transparent 1.2px)',
          backgroundSize: '24px 24px',
          WebkitMaskImage: 'radial-gradient(#000 60%, transparent 100%)',
          maskImage: 'radial-gradient(#000 60%, transparent 100%)'
        }}
      />

      {/* 🌟 1. TOP NAVBAR */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 bg-white/95 dark:bg-[#120e22]/95 border-slate-200/80 dark:border-purple-500/15 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">

            {/* Brand Logo / Name */}
            <div
              onClick={() => scrollTo('hero')}
              className="text-lg font-semibold tracking-tight cursor-pointer hover:opacity-85 transition-opacity text-[#0f172a] dark:text-[#fafafa]"
            >
              Vignesh M
            </div>

            {/* Desktop Navigation Items */}
            <div className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 relative cursor-pointer ${isActive
                      ? 'text-[#0f172a] dark:text-[#fafafa]'
                      : 'text-[#475569] dark:text-[#a1a1aa] hover:text-[#0f172a] dark:hover:text-[#fafafa]'
                      }`}
                  >
                    <span className="flex items-center gap-2 relative z-10 pointer-events-none">
                      <item.icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </span>

                    {/* Fluid Gliding Spring Layout Indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute inset-0 bg-[#0f172a]/5 dark:bg-white/10 rounded-lg border border-[#0f172a]/10 dark:border-white/15"
                        transition={{ type: "spring", stiffness: 450, damping: 35 }}
                      />
                    )}
                  </button>
                );
              })}

              {/* Vertical Divider */}
              <span className="w-px h-5 bg-slate-200 dark:bg-white/10 mx-2" />

              {/* Theme Toggle Button */}
              <button
                onClick={() => setIsDark(!isDark)}
                aria-label="Toggle Theme"
                className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-[#475569] dark:text-[#a1a1aa] hover:text-[#0f172a] dark:hover:text-[#fafafa] transition-colors active:scale-95 cursor-pointer"
                title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {isDark ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Mobile Menu Actions (Moon + Hamburger/Close - Exactly matching Image 2) */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-[#475569] dark:text-[#a1a1aa] hover:text-[#0f172a] dark:hover:text-[#fafafa] transition-colors"
                aria-label="Toggle Theme"
              >
                {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-[#475569] dark:text-[#a1a1aa] hover:text-[#0f172a] dark:hover:text-[#fafafa] transition-colors"
                aria-label={mobileMenuOpen ? "Close Menu" : "Open Menu"}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* 🌟 2. MOBILE DRAWER (Exact matching Image 2, sits cleanly under navbar at z-40) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 md:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />

            {/* Slide-out Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="absolute right-0 top-0 bottom-0 w-64 bg-[#f8fafc] dark:bg-[#120e22] border-l border-slate-200/80 dark:border-white/10 p-6 shadow-2xl flex flex-col gap-2 pt-20"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-colors text-left ${isActive
                      ? 'bg-[#0f172a]/5 dark:bg-white/10 text-[#0f172a] dark:text-[#fafafa] font-semibold'
                      : 'text-[#475569] dark:text-[#a1a1aa] hover:bg-[#0f172a]/5 dark:hover:bg-white/5 hover:text-[#0f172a] dark:hover:text-[#fafafa]'
                      }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 🚀 2. LEFT FLOATING SIDE MENU */}
      <aside className="fixed left-5 top-1/2 -translate-y-1/2 z-50 hidden lg:block">
        <div className="flex flex-col gap-2 p-1.5 rounded-2xl bg-white/90 dark:bg-[#120e22]/90 border border-black/5 dark:border-white/10 shadow-lg backdrop-blur-md">
          {leftDockItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={item.sectionId ? (e) => { e.preventDefault(); scrollTo(item.sectionId); } : undefined}
              target={item.href.startsWith('http') ? '_blank' : '_self'}
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center w-10 h-10 rounded-full bg-transparent transition-all duration-200 ease-out hover:scale-110"
              title={item.label}
            >
              {item.icon}

              {/* Tooltip sliding out smoothly on hover */}
              <span className="absolute left-full ml-3 px-2.5 py-1 bg-gray-900 text-white text-[11px] font-semibold rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-150 pointer-events-none whitespace-nowrap shadow-lg z-50">
                {item.label}
              </span>
            </a>
          ))}
        </div>
      </aside>

      {/* 🌟 3. SECTIONS (Configured with clean heights for smooth scroll switching) */}
      <main className="relative z-10 max-w-5xl mx-auto px-6 lg:pl-16 xl:px-6">
        <section id="hero" className="pt-28 sm:pt-32 pb-10 sm:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-7 lg:gap-12">
            {/* Left Intro & Actions (Below photo on mobile, left on desktop) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
            >
              <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-indigo-600 dark:text-purple-400 mb-3">
                Hi, my name is
              </p>

              <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#0f172a] dark:text-[#fafafa]">
                Vignesh M
              </h1>

              <div className="mt-4 sm:mt-5 text-lg sm:text-2xl font-semibold text-[#334155] dark:text-[#d4d4d8] min-h-[1.6em] flex items-center justify-center lg:justify-start">
                <TypewriterRole texts={HERO_ROLES} />
              </div>

              <p className="mt-4 text-sm sm:text-base text-[#475569] dark:text-[#a1a1aa] leading-relaxed max-w-xl">
                PHP &amp; Laravel Developer passionate about building dynamic and scalable web applications. Skilled in backend development, database management, and live server deployment. Currently exploring DevOps practices, Linux, and AWS Cloud to expand my technical expertise.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <button
                  onClick={() => scrollTo('projects')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0f172a] text-white dark:bg-[#fafafa] dark:text-[#090714] text-sm font-semibold hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200 shadow-sm cursor-pointer"
                >
                  <span>View Projects</span>
                  <ArrowDown className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleResumeDownload}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-white/15 bg-white/75 dark:bg-white/5 text-[#0f172a] dark:text-[#fafafa] text-sm font-medium hover:bg-white dark:hover:bg-white/10 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-indigo-600 dark:text-purple-400" />
                  <span>Download Resume</span>
                </button>
              </div>

              {resumeNote && (
                <p className="mt-3 text-xs font-medium text-indigo-600 dark:text-purple-400">
                  {resumeNote}
                </p>
              )}

              {/* Mobile Social Links (Visible when left floating dock is hidden) */}
              <div className="mt-7 flex lg:hidden items-center gap-3">
                {leftDockItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={item.sectionId ? (e) => { e.preventDefault(); scrollTo(item.sectionId); } : undefined}
                    target={item.href.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    title={item.label}
                    className="w-10 h-10 rounded-full border border-slate-200/90 dark:border-white/10 bg-white/80 dark:bg-[#120e22]/80 flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Right Profile Portrait (Top on mobile, right on desktop) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.08, ease: 'easeOut' }}
              className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end"
            >
              <div className="relative w-48 sm:w-56 lg:w-[310px] rounded-2xl overflow-hidden border border-slate-300/80 dark:border-white/15 bg-[#dbd7d0] dark:bg-[#120e22] shadow-md shadow-slate-900/10 dark:shadow-black/50">
                <img
                  src={profileImg}
                  alt="Vignesh M"
                  width={310}
                  height={385}
                  loading="eager"
                  decoding="sync"
                  className="w-full h-auto block"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* 🌟 ABOUT ME SECTION */}
        <section id="about" className="pt-10 sm:pt-12 pb-16 sm:pb-20 border-t border-indigo-200/90 dark:border-white/15">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          >
            <div className="mb-8 text-center">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0f172a] dark:text-[#fafafa]">
                About Me
              </h2>
            </div>

            {/* Story Bio */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white/85 dark:bg-[#120e22]/85 border border-slate-200/90 dark:border-white/10 backdrop-blur-sm shadow-sm">
              <div className="space-y-4 text-sm sm:text-[16px] text-[#475569] dark:text-[#a1a1aa] leading-relaxed">
                <div className="flex items-start gap-3.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-500/80 dark:bg-purple-400/80 ring-4 ring-indigo-50 dark:ring-purple-500/15 mt-[9px] flex-shrink-0" />
                  <p>
                    I&apos;m a <span className="font-medium text-[#0f172a] dark:text-[#fafafa]">PHP &amp; Laravel Developer</span> working in the <span className="font-medium text-[#0f172a] dark:text-[#fafafa]">Higher Education IT sector</span>, developing dynamic and scalable web applications to support academic and institutional workflows.
                  </p>
                </div>
                <div className="flex items-start gap-3.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-500/80 dark:bg-purple-400/80 ring-4 ring-indigo-50 dark:ring-purple-500/15 mt-[9px] flex-shrink-0" />
                  <p>
                    I handle <span className="font-medium text-[#0f172a] dark:text-[#fafafa]">backend development, database design, live server deployments</span>, and production maintenance. I&apos;m also continuously expanding my knowledge of <span className="font-medium text-[#0f172a] dark:text-[#fafafa]">Linux, DevOps practices, and AWS Cloud</span>.
                  </p>
                </div>
              </div>
            </div>

            {/* Clean Focus Cards Below */}
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  tag: 'Development',
                  title: 'Application Development',
                  desc: 'Dynamic PHP & Laravel web applications, clean backend logic, and database architecture.',
                  icon: Code2,
                },
                {
                  tag: 'Operations',
                  title: 'Deployment & Maintenance',
                  desc: 'Taking projects to live servers, configuring environments, and keeping production reliable.',
                  icon: Server,
                },
                {
                  tag: 'Cloud & Infra',
                  title: 'Cloud & DevOps Learning',
                  desc: 'Continuously growing practical skills in Linux administration, DevOps workflows, and AWS Cloud.',
                  icon: Cloud,
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-white/85 dark:bg-[#120e22]/85 border border-slate-200/90 dark:border-white/10 backdrop-blur-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-indigo-300/80 dark:hover:border-purple-500/35 transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-purple-500/15 border border-indigo-100 dark:border-purple-500/25 flex items-center justify-center">
                      <item.icon className="w-4 h-4 text-indigo-600 dark:text-purple-400" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 text-[#475569] dark:text-[#a1a1aa]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-[#0f172a] dark:text-[#fafafa]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-[#475569] dark:text-[#a1a1aa] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <section id="skills" className="min-h-[100vh] flex items-center justify-center" />
        <section id="experience" className="min-h-[100vh] flex items-center justify-center" />
        <section id="projects" className="min-h-[100vh] flex items-center justify-center" />
        <section id="contact" className="min-h-[100vh] flex items-center justify-center" />
      </main>

      {/* 🌟 4. FOOTER */}
      <footer id="site-footer" className="relative z-10 border-t border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-[#120e22]/70 backdrop-blur-md mt-24">
        <div className="max-w-5xl mx-auto px-6 lg:pl-16 xl:px-6 py-12">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8 mb-8">
            <div className="space-y-1.5">
              <p className="text-sm font-bold text-[#0f172a] dark:text-[#fafafa] tracking-tight">
                Vignesh M
              </p>
              <p className="text-xs text-[#475569] dark:text-[#a1a1aa] max-w-xs leading-relaxed">
                PHP &amp; Laravel Developer · Backend Development &amp; Deployment
              </p>
            </div>

            <nav className="flex flex-wrap gap-x-5 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="text-xs text-[#475569] hover:text-[#0f172a] dark:text-[#a1a1aa] dark:hover:text-[#fafafa] transition-colors font-medium cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="h-px bg-slate-200/80 dark:bg-white/10 mb-6" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#475569] dark:text-[#a1a1aa]">
              © {new Date().getFullYear()} Vignesh M. All rights reserved.
            </p>

            {/* Social icon buttons */}
            <div className="flex items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#120e22] flex items-center justify-center text-[#475569] hover:text-[#0f172a] dark:text-[#a1a1aa] dark:hover:text-[#fafafa] hover:border-slate-400 dark:hover:border-white/30 transition-all duration-200"
                title="GitHub"
              >
                <GithubIcon className="w-3.5 h-3.5" />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#120e22] flex items-center justify-center text-[#475569] hover:text-[#0f172a] dark:text-[#a1a1aa] dark:hover:text-[#fafafa] hover:border-slate-400 dark:hover:border-white/30 transition-all duration-200"
                title="LinkedIn"
              >
                <LinkedinIcon className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={() => scrollTo('contact')}
                className="w-8 h-8 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#120e22] flex items-center justify-center text-[#475569] hover:text-[#0f172a] dark:text-[#a1a1aa] dark:hover:text-[#fafafa] hover:border-slate-400 dark:hover:border-white/30 transition-all duration-200 cursor-pointer"
                title="Email"
              >
                <Mail className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
