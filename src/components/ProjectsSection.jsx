import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileSpreadsheet,
  Boxes,
  Users,
  Server,
  Lock,
  ExternalLink,
} from 'lucide-react';
import inventoryImg from '../assets/projects/inventory-management.jpg';
import assetImg from '../assets/projects/asset-management.jpg';
import hrmsImg from '../assets/projects/hrms.jpg';
import nodepilotImg from '../assets/projects/nodepilot-rmm.jpg';

const PROJECT_TABS = [
  { id: 'all', label: 'All Projects' },
  { id: 'erp', label: 'Enterprise ERP' },
  { id: 'rmm', label: 'DevOps & RMM' },
];

const PROJECTS = [
  {
    id: 'inventory-management',
    number: '01',
    title: 'Inventory Management',
    subtitle: 'BIT Inventura ERP · Institutional',
    category: 'erp',
    icon: FileSpreadsheet,
    image: inventoryImg,
    alt: 'Inventory Management, procurement forms, and MIS reporting showcase',
    description:
      'Contributed to the development and maintenance of an institutional Inventory Management System. Worked on multi-stage procurement forms, form enhancements, interactive Yajra DataTables, and automated PDF/Excel MIS reports for Bill Passing, Budget, and Apex tracking.',
    tech: ['Laravel 13', 'PHP 8.3', 'Yajra DataTables', 'DomPDF / Excel', 'MySQL'],
    repoUrl: null,
  },
  {
    id: 'asset-management',
    number: '02',
    title: 'Asset Management',
    subtitle: 'BIT Inventura · Filament Admin',
    category: 'erp',
    icon: Boxes,
    image: assetImg,
    alt: 'Asset Management and Audit Portal showcase',
    description:
      'Contributed to the development and maintenance of a Filament-based Asset Management portal for institutional asset tracking. Developed multiple asset management forms, implemented form enhancements, and worked on asset-related workflows and administrative functionalities.',
    tech: ['Filament v5', 'Livewire v4', 'Laravel Modules', 'MySQL'],
    repoUrl: null,
  },
  {
    id: 'hrms',
    number: '03',
    title: 'HRMS',
    subtitle: 'BIT Inventura · Filament HRMS',
    category: 'erp',
    icon: Users,
    image: hrmsImg,
    alt: 'HRMS attendance, leave authorization, and payroll showcase',
    description:
      'Contributed to the development and maintenance of a Filament-based HRMS application for institutional staff management. Worked on staff performance management, increment processing, leave management, attendance handling, and related reports.',
    tech: ['Filament v5', 'Livewire v4', 'Spatie Permission', 'MySQL'],
    repoUrl: null,
  },
  {
    id: 'nodepilot-rmm',
    number: '04',
    title: 'NodePilot RMM',
    subtitle: 'Personal Project · RMM & DevOps',
    category: 'rmm',
    icon: Server,
    image: nodepilotImg,
    alt: 'NodePilot RMM cluster topology and real-time agent control showcase',
    description:
      'Centralized remote monitoring console for machine clusters with Wake/Restart/Shutdown actions, remote screenshots, PowerShell agent packaging, and real-time WebSocket telemetry.',
    tech: ['Laravel 13', 'Laravel Reverb', 'Sanctum', 'Node.js WS', 'Tailwind CSS'],
    repoUrl: 'https://github.com/mvignes2003/nodepilot-rmm',
  },
];

function GithubMark({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export default function ProjectsSection() {
  const [activeTab, setActiveTab] = useState('all');

  const visibleProjects =
    activeTab === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeTab);

  return (
    <section
      id="projects"
      className="pt-12 sm:pt-14 pb-16 sm:pb-20 border-t border-indigo-200/90 dark:border-white/15"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <div className="mb-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0f172a] dark:text-[#fafafa]">
            Featured Projects
          </h2>
          <p className="mt-2.5 text-sm text-[#475569] dark:text-[#a1a1aa] max-w-xl mx-auto">
            Enterprise Laravel &amp; Filament ERP modules and real-time remote infrastructure tooling
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-10">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 p-1.5 rounded-xl bg-white/80 dark:bg-[#120e22]/85 border border-slate-200/90 dark:border-white/10 shadow-sm backdrop-blur-sm">
            {PROJECT_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${isActive
                    ? 'text-[#0f172a] dark:text-[#fafafa]'
                    : 'text-[#475569] dark:text-[#a1a1aa] hover:text-[#0f172a] dark:hover:text-[#fafafa]'
                    }`}
                >
                  <span className="relative z-10">{tab.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="projects-tab-indicator"
                      className="absolute inset-0 bg-[#0f172a]/5 dark:bg-white/10 rounded-lg border border-[#0f172a]/10 dark:border-white/15"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Alternating Spotlight Rows */}
        <div className="divide-y divide-indigo-200/60 dark:divide-white/10">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, index) => {
              const Icon = project.icon;
              const isReversed = index % 2 === 1;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.22 }}
                  className="py-7 first:pt-1 last:pb-1 group"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                    {/* Showcase Image */}
                    <div
                      className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : 'lg:order-1'
                        }`}
                    >
                      <div className="aspect-video rounded-xl overflow-hidden border border-slate-200/90 dark:border-white/10 bg-[#0f172a] shadow-sm group-hover:shadow-md group-hover:border-indigo-300/80 dark:group-hover:border-purple-500/35 transition-all duration-300">
                        <img
                          src={project.image}
                          alt={project.alt}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </div>
                    </div>

                    {/* Open Editorial Project Details */}
                    <div
                      className={`lg:col-span-7 ${isReversed ? 'lg:order-1' : 'lg:order-2'
                        }`}
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="text-xs font-mono font-bold text-indigo-600 dark:text-purple-400">
                          {project.number}
                        </span>
                        <span className="h-3 w-px bg-slate-300 dark:bg-white/15" />
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#a1a1aa]">
                          <Icon className="w-3.5 h-3.5 text-indigo-600 dark:text-purple-400" />
                          {project.subtitle}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0f172a] dark:text-[#fafafa]">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-xs sm:text-sm text-[#475569] dark:text-[#a1a1aa] leading-relaxed">
                        {project.description}
                      </p>

                      <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-white/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-[#334155] dark:text-[#d4d4d8]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-3.5">
                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-purple-400 hover:text-indigo-700 dark:hover:text-purple-300 transition-colors"
                          >
                            <GithubMark className="w-3.5 h-3.5" />
                            <span>View on GitHub</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#64748b] dark:text-[#94a3b8]">
                            <Lock className="w-3.5 h-3.5" />
                            <span>Internal Production ERP</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
