import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  MapPin,
  Copy,
  Check,
  Send,
  ArrowUpRight,
} from 'lucide-react';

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

function LinkedinMark({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
  );
}

export default function ContactSection({ links }) {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subjectLine = formData.subject.trim()
      || `Portfolio Inquiry from ${formData.name.trim() || 'Visitor'}`;
    const bodyLines = [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      '',
      formData.message.trim(),
    ].join('\n');

    const mailtoUrl = `mailto:${links.email}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyLines)}`;
    window.location.href = mailtoUrl;

    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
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
            Get In Touch
          </h2>
          <p className="mt-2.5 text-sm text-[#475569] dark:text-[#a1a1aa] max-w-xl mx-auto leading-relaxed">
            Looking to hire for a role or need a project built? Reach me directly at{' '}
            <a
              href={`mailto:${links.email}`}
              className="font-medium text-indigo-600 dark:text-purple-400 hover:underline"
            >
              {links.email}
            </a>{' '}
            or fill out the form — I&apos;ll reply within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Direct Details & Links */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex-1 p-6 rounded-2xl bg-white/85 dark:bg-[#120e22]/85 border border-slate-200/90 dark:border-white/10 backdrop-blur-sm shadow-sm flex flex-col justify-between gap-5">
              <div className="inline-flex items-center self-start gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200/80 dark:border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Available for Opportunities</span>
              </div>

              {/* Email */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-purple-500/15 border border-indigo-100 dark:border-purple-500/25 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-4 h-4 text-indigo-600 dark:text-purple-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b] dark:text-[#94a3b8]">
                      Email
                    </p>
                    <a
                      href={`mailto:${links.email}`}
                      className="text-sm font-medium text-[#0f172a] dark:text-[#fafafa] hover:text-indigo-600 dark:hover:text-purple-400 transition-colors break-all"
                    >
                      {links.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title="Copy email address"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-white/5 hover:bg-slate-200/80 dark:hover:bg-white/10 text-[#334155] dark:text-[#e4e4e7] border border-slate-200/80 dark:border-white/10 transition-colors cursor-pointer flex-shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Location */}
              <div className="flex items-start gap-3 pt-4 border-t border-slate-200/75 dark:border-white/10">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 dark:bg-purple-500/15 border border-indigo-100 dark:border-purple-500/25 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-indigo-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#64748b] dark:text-[#94a3b8]">
                    Location
                  </p>
                  <p className="text-sm font-medium text-[#0f172a] dark:text-[#fafafa]">
                    Erode, Tamil Nadu, India
                  </p>
                </div>
              </div>
            </div>

            {/* Social Profile Cards */}
            <div className="grid grid-cols-2 gap-3.5">
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-2xl bg-white/85 dark:bg-[#120e22]/85 border border-slate-200/90 dark:border-white/10 backdrop-blur-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-indigo-300/80 dark:hover:border-purple-500/35 transition-all duration-200 flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <GithubMark className="w-4 h-4 text-[#0f172a] dark:text-[#fafafa]" />
                  <span className="text-sm font-semibold text-[#0f172a] dark:text-[#fafafa]">
                    GitHub
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#64748b] group-hover:text-indigo-600 dark:group-hover:text-purple-400 transition-colors" />
              </a>

              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-4 rounded-2xl bg-white/85 dark:bg-[#120e22]/85 border border-slate-200/90 dark:border-white/10 backdrop-blur-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 hover:border-indigo-300/80 dark:hover:border-purple-500/35 transition-all duration-200 flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <LinkedinMark className="w-4 h-4 text-[#0A66C2]" />
                  <span className="text-sm font-semibold text-[#0f172a] dark:text-[#fafafa]">
                    LinkedIn
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#64748b] group-hover:text-indigo-600 dark:group-hover:text-purple-400 transition-colors" />
              </a>
            </div>
          </div>

          {/* Right Column: Direct Message Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 h-full p-6 sm:p-7 rounded-2xl bg-white/85 dark:bg-[#120e22]/85 border border-slate-200/90 dark:border-white/10 backdrop-blur-sm shadow-sm flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#334155] dark:text-[#d4d4d8] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Vignesh M"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50/90 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/10 text-[#0f172a] dark:text-[#fafafa] placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 dark:focus:ring-purple-500/40 focus:border-indigo-400 dark:focus:border-purple-400 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#334155] dark:text-[#d4d4d8] mb-1.5"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50/90 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/10 text-[#0f172a] dark:text-[#fafafa] placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 dark:focus:ring-purple-500/40 focus:border-indigo-400 dark:focus:border-purple-400 transition-all"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-[#334155] dark:text-[#d4d4d8] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration or job opportunity"
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50/90 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/10 text-[#0f172a] dark:text-[#fafafa] placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 dark:focus:ring-purple-500/40 focus:border-indigo-400 dark:focus:border-purple-400 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#334155] dark:text-[#d4d4d8] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me a little about your project or role..."
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm bg-slate-50/90 dark:bg-white/[0.04] border border-slate-200/90 dark:border-white/10 text-[#0f172a] dark:text-[#fafafa] placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 dark:focus:ring-purple-500/40 focus:border-indigo-400 dark:focus:border-purple-400 transition-all resize-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0f172a] text-white dark:bg-[#fafafa] dark:text-[#090714] text-sm font-semibold hover:opacity-90 hover:-translate-y-0.5 transition-all duration-200 shadow-sm cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>

              {submitted && (
                <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  Opening your email client to send the message!
                </p>
              )}
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
