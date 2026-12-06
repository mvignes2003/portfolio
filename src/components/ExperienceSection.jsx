import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, Award, MapPin } from 'lucide-react';

const EXPERIENCES = [
  {
    role: 'Software Developer',
    organization: 'Bannari Amman Institute of Technology',
    location: 'Sathyamangalam, Erode, Tamil Nadu',
    type: 'Full-Time',
    period: 'Sep 2025 – Present',
    current: true,
    highlights: [
      'Developing and maintaining dynamic PHP & Laravel web applications supporting academic and institutional workflows.',
      'Designing and managing relational databases across MySQL and PostgreSQL, along with operational dashboards in Metabase.',
      'Handling Linux server configuration, live application deployments, performance tuning, and ongoing production maintenance.',
    ],
  },
  {
    role: 'Software Developer Intern',
    organization: 'Bannari Amman Institute of Technology',
    location: 'Sathyamangalam, Erode, Tamil Nadu',
    type: 'Internship',
    period: 'Mar 2025 – Sep 2025',
    current: false,
    highlights: [
      'Built and tested backend modules and responsive frontend views using PHP, Laravel, HTML, CSS, and JavaScript.',
      'Assisted with SQL database queries, bug fixes, OS provisioning, and production server setups across institutional systems.',
      'Supported day-to-day IT infrastructure upkeep, system upgrades, and deployment workflows.',
    ],
  },
];

const EDUCATION = [
  {
    degree: 'Bachelor of Science (B.Sc.) in Computer Science',
    institution: 'Gobi Arts & Science College',
    location: 'Gobichettipalayam, Erode, Tamil Nadu',
    period: '2021 – 2024',
    score: '74% · First Class',
    coursework: [
      'Data Structures',
      'DBMS & SQL',
      'Operating Systems',
      'Computer Networks',
      'Web Technologies',
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="pt-12 sm:pt-14 pb-16 sm:pb-20 border-t border-indigo-200/90 dark:border-white/15"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
      >
        <div className="mb-10 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0f172a] dark:text-[#fafafa]">
            Experience &amp; Education
          </h2>
          <p className="mt-2.5 text-sm text-[#475569] dark:text-[#a1a1aa] max-w-lg mx-auto">
            My professional journey in software development and academic background
          </p>
        </div>

        {/* Work Experience */}
        <div className="mb-12">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-purple-500/15 border border-indigo-100 dark:border-purple-500/25 flex items-center justify-center">
              <Briefcase className="w-4 h-4 text-indigo-600 dark:text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold text-[#0f172a] dark:text-[#fafafa]">
              Work Experience
            </h3>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-indigo-200/90 dark:border-white/15 space-y-6">
            {EXPERIENCES.map((exp) => (
              <div key={exp.role} className="relative">
                {/* Timeline Dot */}
                <span
                  className={`absolute -left-[31px] sm:-left-[39px] top-6 w-3 h-3 rounded-full ring-4 ring-[#eef2ff] dark:ring-[#090714] ${
                    exp.current
                      ? 'bg-emerald-500'
                      : 'bg-indigo-500 dark:bg-purple-400'
                  }`}
                />

                <div className="p-6 sm:p-7 rounded-2xl bg-white/85 dark:bg-[#120e22]/85 border border-slate-200/90 dark:border-white/10 backdrop-blur-sm shadow-sm hover:shadow-md hover:border-indigo-300/80 dark:hover:border-purple-500/35 transition-all duration-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-base sm:text-lg font-semibold text-[#0f172a] dark:text-[#fafafa]">
                          {exp.role}
                        </h4>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                            exp.current
                              ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20'
                              : 'bg-slate-100 dark:bg-white/5 text-[#475569] dark:text-[#a1a1aa] border border-slate-200/80 dark:border-white/10'
                          }`}
                        >
                          {exp.type}
                        </span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm font-medium text-indigo-600 dark:text-purple-400">
                        {exp.organization}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#475569] dark:text-[#a1a1aa]">
                        <MapPin className="w-3.5 h-3.5 text-indigo-500/80 dark:text-purple-400/80 flex-shrink-0" />
                        <span>{exp.location}</span>
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 self-start sm:self-center px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-xs font-medium text-[#475569] dark:text-[#a1a1aa] whitespace-nowrap">
                      <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-purple-400" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-2.5 text-xs sm:text-sm text-[#475569] dark:text-[#a1a1aa] leading-relaxed">
                    {exp.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/80 dark:bg-purple-400/80 mt-[7px] flex-shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-purple-500/15 border border-indigo-100 dark:border-purple-500/25 flex items-center justify-center">
              <GraduationCap className="w-4 h-4 text-indigo-600 dark:text-purple-400" />
            </div>
            <h3 className="text-lg font-semibold text-[#0f172a] dark:text-[#fafafa]">
              Education
            </h3>
          </div>

          <div className="relative pl-6 sm:pl-8 border-l-2 border-indigo-200/90 dark:border-white/15">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="relative">
                <span className="absolute -left-[31px] sm:-left-[39px] top-6 w-3 h-3 rounded-full bg-indigo-500 dark:bg-purple-400 ring-4 ring-[#eef2ff] dark:ring-[#090714]" />

                <div className="p-6 sm:p-7 rounded-2xl bg-white/85 dark:bg-[#120e22]/85 border border-slate-200/90 dark:border-white/10 backdrop-blur-sm shadow-sm hover:shadow-md hover:border-indigo-300/80 dark:hover:border-purple-500/35 transition-all duration-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3">
                    <div>
                      <h4 className="text-base sm:text-lg font-semibold text-[#0f172a] dark:text-[#fafafa]">
                        {edu.degree}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm font-medium text-indigo-600 dark:text-purple-400">
                        {edu.institution}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#475569] dark:text-[#a1a1aa]">
                        <MapPin className="w-3.5 h-3.5 text-indigo-500/80 dark:text-purple-400/80 flex-shrink-0" />
                        <span>{edu.location}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 self-start sm:self-center">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-purple-500/15 border border-indigo-100 dark:border-purple-500/25 text-xs font-semibold text-indigo-700 dark:text-purple-300">
                        <Award className="w-3.5 h-3.5" />
                        <span>{edu.score}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-xs font-medium text-[#475569] dark:text-[#a1a1aa]">
                        <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-purple-400" />
                        <span>{edu.period}</span>
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#475569] dark:text-[#a1a1aa] mr-1">
                      Core Coursework:
                    </span>
                    {edu.coursework.map((subject) => (
                      <span
                        key={subject}
                        className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-[#334155] dark:text-[#d4d4d8]"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
