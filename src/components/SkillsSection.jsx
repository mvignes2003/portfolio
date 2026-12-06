import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Server, Cloud, Workflow } from 'lucide-react';

function PhpLogo() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
      <ellipse cx="12" cy="12" rx="11" ry="6.5" fill="#777BB4" />
      <text
        x="12"
        y="14.2"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="6.8"
        fontWeight="700"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        php
      </text>
    </svg>
  );
}

function LaravelLogo() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="#FF2D20" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 7.5L8.2 5l4.7 2.5v5.3l4.6-2.4 3 1.6v4.6l-7.6 4.2-9.4-5.1V7.5z" />
      <path d="M3.5 7.5l4.7 2.5 4.7-2.5M8.2 10v5.5M12.9 12.8v5.5M12.9 12.8l4.6 2.5 3-1.7M8.2 15.5l4.7 2.8" />
    </svg>
  );
}

function PythonLogo() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24">
      <path
        fill="#3776AB"
        d="M11.9 2C8.6 2 8.8 3.4 8.8 3.4v1.6h3.2v.5H6.5S4 5.2 4 8.7c0 3.5 2.2 3.4 2.2 3.4h1.3v-1.7s-.1-2.2 2.2-2.2h3.8s2.1 0 2.1-2V3.9S15.9 2 11.9 2zm-1.6 1.2a.6.6 0 110 1.2.6.6 0 010-1.2z"
      />
      <path
        fill="#FFD43B"
        d="M12.1 22c3.3 0 3.1-1.4 3.1-1.4v-1.6H12v-.5h5.5s2.5.3 2.5-3.2c0-3.5-2.2-3.4-2.2-3.4h-1.3v1.7s.1 2.2-2.2 2.2h-3.8s-2.1 0-2.1 2v2.3S8.1 22 12.1 22zm1.6-1.2a.6.6 0 110-1.2.6.6 0 010 1.2z"
      />
    </svg>
  );
}

function MetabaseLogo() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#509EE3">
      <circle cx="6.5" cy="6.5" r="1.6" />
      <circle cx="12" cy="6.5" r="1.6" />
      <circle cx="17.5" cy="6.5" r="1.6" />
      <circle cx="6.5" cy="12" r="1.6" />
      <circle cx="12" cy="12" r="1.6" />
      <circle cx="17.5" cy="12" r="1.6" />
      <circle cx="6.5" cy="17.5" r="1.6" />
      <circle cx="17.5" cy="17.5" r="1.6" />
    </svg>
  );
}

function MysqlLogo() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
      <rect x="2" y="4" width="20" height="16" rx="4" fill="#4479A1" fillOpacity="0.14" stroke="#4479A1" strokeWidth="1.4" />
      <text
        x="12"
        y="14.2"
        textAnchor="middle"
        fill="#00758F"
        fontSize="6.2"
        fontWeight="800"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        MySQL
      </text>
    </svg>
  );
}

function PostgresLogo() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="#336791" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="7" rx="7" ry="3" />
      <path d="M5 7v5c0 1.7 3.1 3 7 3s7-1.3 7-3V7" />
      <path d="M5 12v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
    </svg>
  );
}

function Html5Logo() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24">
      <path fill="#E34F26" d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" />
      <path fill="#FFFFFF" d="M12 6.8H7.7l.3 3.4h4v-1.7h-2.4l-.1-1.7H12v2.1h4.1l-.4 4.7-3.7 1.1-3.7-1.1-.2-2.2h1.7l.1 1 2.1.6 2.1-.6.2-2.2H8.1L7.6 5.2H12V6.8z" />
    </svg>
  );
}

function Css3Logo() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24">
      <path fill="#1572B6" d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" />
      <path fill="#FFFFFF" d="M7.5 6.8h8.9l-.3 1.7H9.3l.2 1.8h6.3l-.5 5-3.3 1-3.3-1-.2-2h1.7l.1.9 1.7.5 1.7-.5.2-2.1H7.9L7.5 6.8z" />
    </svg>
  );
}

function JsLogo() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24">
      <rect x="3" y="3" width="18" height="18" rx="3" fill="#F7DF1E" />
      <text
        x="15.5"
        y="18.2"
        textAnchor="middle"
        fill="#1E293B"
        fontSize="8.8"
        fontWeight="800"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        JS
      </text>
    </svg>
  );
}

function LinuxLogo() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4" width="18" height="16" rx="3" fill="#1E293B" />
      <path d="M7 9l3.5 3L7 15" stroke="#FCC624" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 15h5" stroke="#F8FAFC" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function DockerLogo() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#2496ED">
      <path d="M13 6h2.2v2.2H13V6zm-3 0h2.2v2.2H10V6zm-3 0h2.2v2.2H7V6zm0 3h2.2v2.2H7V9zm3 0h2.2v2.2H10V9zm3 0h2.2v2.2H13V9zm3-3h2.2v2.2H16V6z" />
      <path d="M21.4 12.2c-.5-.3-1.4-.4-2.1-.2-.1-.9-.7-1.6-1.4-2l-.3-.2-.2.3c-.4.6-.5 1.5-.3 2.2.1.4.3.8.6 1.1H3.2c-.3 1.7.2 3.8 1.4 5 1.3 1.3 3.2 1.9 5.5 1.9 4.7 0 8.5-2.1 10.3-6.1.8 0 2.3 0 3.1-1.3l.2-.4-.3-.3z" />
    </svg>
  );
}

function GitLogo() {
  return (
    <svg className="w-6 h-6" viewBox="0 0 24 24">
      <path
        fill="#F05032"
        d="M21.6 11.2l-8.8-8.8a1.2 1.2 0 00-1.7 0L9.3 4.2l2.3 2.3a1.4 1.4 0 011.8 1.8l2.2 2.2a1.4 1.4 0 11-.8.8l-2.1-2.1v5.4a1.4 1.4 0 11-1.2 0V9.1a1.4 1.4 0 01-.7-1.9L8.5 5l-6.1 6.1a1.2 1.2 0 000 1.7l8.8 8.8a1.2 1.2 0 001.7 0l8.7-8.7a1.2 1.2 0 000-1.7z"
      />
    </svg>
  );
}

function GithubTechLogo() {
  return (
    <svg className="w-6 h-6 text-[#0f172a] dark:text-white" fill="currentColor" viewBox="0 0 24 24">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

const SKILL_TABS = [
  { id: 'all', label: 'All' },
  { id: 'backend', label: 'Backend & BI' },
  { id: 'database', label: 'Databases' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'infra', label: 'Server & DevOps' },
];

const SKILLS_DATA = [
  { name: 'PHP', note: 'Core Language', category: 'backend', Logo: PhpLogo },
  { name: 'Laravel', note: 'Web Framework', category: 'backend', Logo: LaravelLogo },
  { name: 'Python', note: 'Basics', category: 'backend', Logo: PythonLogo },
  { name: 'Metabase', note: 'BI & Analytics', category: 'backend', Logo: MetabaseLogo },
  { name: 'MySQL', note: 'Relational DB', category: 'database', Logo: MysqlLogo },
  { name: 'PostgreSQL', note: 'Relational DB', category: 'database', Logo: PostgresLogo },
  { name: 'HTML5', note: 'Markup', category: 'frontend', Logo: Html5Logo },
  { name: 'CSS3', note: 'Styling', category: 'frontend', Logo: Css3Logo },
  { name: 'JavaScript', note: 'Interactivity', category: 'frontend', Logo: JsLogo },
  { name: 'Linux', note: 'OS & CLI', category: 'infra', Logo: LinuxLogo },
  { name: 'Docker', note: 'Containers', category: 'infra', Logo: DockerLogo },
  { name: 'Git', note: 'Version Control', category: 'infra', Logo: GitLogo },
  { name: 'GitHub', note: 'Code Hosting', category: 'infra', Logo: GithubTechLogo },
  {
    name: 'OS & Server Setup',
    note: 'Provisioning',
    category: 'infra',
    Logo: () => <Server className="w-5 h-5 text-indigo-600 dark:text-purple-400" />,
  },
];

export default function SkillsSection() {
  const [activeTab, setActiveTab] = useState('all');

  const visibleSkills =
    activeTab === 'all'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === activeTab);

  return (
    <section
      id="skills"
      className="pt-12 sm:pt-14 pb-16 sm:pb-20 border-t border-indigo-200/90 dark:border-white/15"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <div className="mb-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0f172a] dark:text-[#fafafa]">
            Skills &amp; Tech Stack
          </h2>
          <p className="mt-2.5 text-sm text-[#475569] dark:text-[#a1a1aa] max-w-lg mx-auto">
            Technologies, databases, and server tools I use to build and deploy applications
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-8">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-xl bg-white/80 dark:bg-[#120e22]/85 border border-slate-200/90 dark:border-white/10 shadow-sm backdrop-blur-sm">
            {SKILL_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#0f172a] dark:text-[#fafafa]'
                      : 'text-[#475569] dark:text-[#a1a1aa] hover:text-[#0f172a] dark:hover:text-[#fafafa]'
                  }`}
                >
                  <span className="relative z-10">{tab.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="skills-tab-indicator"
                      className="absolute inset-0 bg-[#0f172a]/5 dark:bg-white/10 rounded-lg border border-[#0f172a]/10 dark:border-white/15"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Brand Tech Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-3 p-3.5 sm:p-4 rounded-xl bg-white/85 dark:bg-[#120e22]/85 border border-slate-200/90 dark:border-white/10 backdrop-blur-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-indigo-300/80 dark:hover:border-purple-500/35 transition-all duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-slate-50 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex items-center justify-center flex-shrink-0">
                  <skill.Logo />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0f172a] dark:text-[#fafafa] truncate">
                    {skill.name}
                  </p>
                  <p className="text-[11px] text-[#475569] dark:text-[#a1a1aa] truncate">
                    {skill.note}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Currently Exploring Strip */}
        <div className="mt-6 p-4 sm:px-6 rounded-2xl border border-dashed border-indigo-300/80 dark:border-purple-500/30 bg-white/60 dark:bg-[#120e22]/60 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#0f172a] dark:text-[#fafafa]">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Currently Exploring</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-white/5 border border-slate-200/90 dark:border-white/10 text-[#334155] dark:text-[#e4e4e7]">
              <Workflow className="w-3.5 h-3.5 text-indigo-600 dark:text-purple-400" />
              DevOps Practices
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-white/5 border border-slate-200/90 dark:border-white/10 text-[#334155] dark:text-[#e4e4e7]">
              <Cloud className="w-3.5 h-3.5 text-amber-500" />
              AWS Cloud
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
