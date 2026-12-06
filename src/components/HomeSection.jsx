import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Code2, Server, Cloud } from 'lucide-react';
import profileImg from '../assets/profile.png';

const HERO_ROLES = [
  'Software Developer',
  'PHP & Laravel Developer',
  'Deployment & Cloud Enthusiast',
];

const ABOUT_FOCUS_CARDS = [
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

export default function HomeSection({ scrollTo, socialLinks }) {
  const [resumeNote, setResumeNote] = useState('');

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

  return (
    <>
      {/* 🌟 HERO SECTION */}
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
              PHP &amp; Laravel Developer passionate about building dynamic and scalable web applications. Experienced in backend development, database management, and live server deployment. Exploring DevOps, Linux, and AWS Cloud technologies to strengthen my infrastructure and deployment skills.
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
              {socialLinks.map((item) => (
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
      <section id="about" className="pt-10 sm:pt-12 pb-12 sm:pb-14 border-t border-indigo-200/90 dark:border-white/15">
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
                  I&apos;m a <span className="font-semibold text-[#0f172a] dark:text-[#fafafa]">Software Developer</span> working in the <span className="font-semibold text-[#0f172a] dark:text-[#fafafa]">Higher Education IT sector</span>, contributing to the development and maintenance of applications that support academic and institutional operations.
                </p>
              </div>
              <div className="flex items-start gap-3.5">
                <span className="w-2 h-2 rounded-full bg-indigo-500/80 dark:bg-purple-400/80 ring-4 ring-indigo-50 dark:ring-purple-500/15 mt-[9px] flex-shrink-0" />
                <p>
                  My responsibilities include <span className="font-semibold text-[#0f172a] dark:text-[#fafafa]">backend development, database design, server configuration, live application deployment, and production maintenance</span>. I also work on improving application performance, managing databases, and ensuring reliable application operations.
                </p>
              </div>
              <div className="flex items-start gap-3.5">
                <span className="w-2 h-2 rounded-full bg-indigo-500/80 dark:bg-purple-400/80 ring-4 ring-indigo-50 dark:ring-purple-500/15 mt-[9px] flex-shrink-0" />
                <p>
                  Alongside my development experience, I&apos;m expanding my technical expertise in <span className="font-semibold text-[#0f172a] dark:text-[#fafafa]">Linux administration, DevOps practices, AWS Cloud, and deployment automation</span> to build a strong foundation in cloud infrastructure and modern software delivery.
                </p>
              </div>
            </div>
          </div>

          {/* Clean Focus Cards Below */}
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
            {ABOUT_FOCUS_CARDS.map((item) => (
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
    </>
  );
}
