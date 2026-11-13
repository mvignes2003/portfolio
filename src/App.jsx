import React, { useState, useEffect } from 'react';
import { 
  House, User, Briefcase, FolderGit2, Mail, BookOpen, 
  Sun, Moon, Menu, X 
} from 'lucide-react';

// Brand SVGs matching stellar2703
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

function LeetcodeIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} role="img" viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

function CredlyIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} role="img" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.8 13.154a.299.299 0 0 0-.101-.024.407.407 0 0 0-.202.048c-.06.028-.092.08-.127.136-.087.128-.15.268-.226.4-.107.187-.246.351-.38.515-.135.156-.286.291-.424.44-.028.027-.072.043-.107.027-.028-.016-.036-.056-.032-.088.04-.38.075-.763.123-1.138.02-.172.043-.336.063-.512.028-.247.056-.487.087-.735l.234-1.824c.02-.128.032-.372-.135-.52a.446.446 0 0 0-.233-.116.46.46 0 0 0-.254.06c-.226.16-.297.504-.365.76-.142.603-.178 1.241-.471 1.804a1.772 1.772 0 0 1-.202.316.668.668 0 0 1-.186.18.332.332 0 0 1-.246.051.365.365 0 0 1-.238-.207.871.87 0 0 1-.063-.324 4.499 4.499 0 0 1 .24-1.585c.045-.132.089-.252.104-.383.028-.156.028-.38-.114-.516-.131-.128-.337-.18-.504-.128-.194.056-.31.244-.372.392-.198.463-.25.95-.317 1.446-.044.327-.127.64-.293.926a2.717 2.717 0 0 1-.603.72c-.118.087-.222.123-.328.107a.376.376 0 0 1-.278-.208.875.875 0 0 1-.095-.315 3.361 3.36 0 0 1-.036-.616c.004-.223 0-.44.044-.658.075-.39.678-1.937.808-2.345.135-.407.262-.823.353-1.246.08-.38.123-.767.11-1.15-.007-.277-.07-.576-.288-.736a.611.61 0 0 0-.603-.048.968.968 0 0 0-.455.428 2.53 2.53 0 0 0-.226.59 12.01 12.01 0 0 0-.266 1.29c-.071.429-.138.848-.206 1.268-.06.355-.206 1.614-.261 1.88-.06.272-.175.54-.301.787-.131.268-.258.536-.408.791a.694.694 0 0 1-.175.224c-.08.06-.182.088-.27.048-.102-.048-.146-.176-.166-.292-.075-.435-.012-.875.072-1.302.083-.431.44-2.4.519-2.851.099-.532.24-1.05.285-1.59.028-.388.09-.88-.202-1.187-.115-.136-.31-.16-.44-.136-.174.036-.31.176-.388.296-.1.128-.186.28-.258.467-.115.284-.186.615-.261.91l-.032.129c-.083.383-.143.77-.186 1.162a16.95 16.948 0 0 0-.06.632c-.008.1-.016.203-.027.307 0 .08.007.168-.028.244a.304.304 0 0 1-.052.068c-.08.072-.202.06-.31.056-.557-.016-1.045.3-1.35.755-.18.252-.281.542-.39.834-.01.048-.034.1-.054.152-.051.143-.13.327-.222.511a3.037 3.037 0 0 1-.317.46 3.285 3.285 0 0 1-.384.41 1.123 1.123 0 0 1-.515.26c-.174.04-.384-.043-.543-.203a.916.916 0 0 1-.206-.54c-.004-.055-.004-.115.028-.163.05-.068.146-.072.23-.076a1.623 1.623 0 0 0 1.375-1.015c.138-.34.178-.698.122-1.046a1.193 1.193 0 0 0-.19-.48.9.9 0 0 0-.396-.323c-.293-.14-.658-.127-1.01.004-.575.232-.951.74-1.134 1.562l-.02.088c-.114.487-.23 1-.582 1.354-.127.12-.261.163-.368.143-.044-.004-.08-.04-.103-.075-.096-.16.003-.532.15-1a4.1 4.1 0 0 0 .1-.366.925.925 0 0 0-.108-.495.783.783 0 0 0-.372-.324c-.143-.064-.31-.06-.468-.06h-.047c-.044 0-.103 0-.151-.012a.215.215 0 0 1-.147-.127.485.485 0 0 1 .016-.232c.004-.02.012-.048.016-.072a.368.368 0 0 0-.162-.412.509.509 0 0 0-.468-.036.768.768 0 0 0-.364.348.769.769 0 0 0-.103.48c.04.13.07.32.043.475-.055.28-.222.51-.384.74-.04.05-.072.106-.107.16a4.96 4.96 0 0 1-.706.825c-.372.335-.804.575-1.232.67-.745.165-1.506-.06-1.91-.734-.222-.38-.32-.827-.348-1.266a5.425 5.425 0 0 1 .424-2.516c.328-.76.816-1.52 1.715-1.614.353-.04.753.083.912.4.115.23.075.506 0 .75-.072.244-.175.49-.18.75-.003.26.124.54.37.616.238.072.495-.08.634-.29.138-.21.186-.46.245-.704a6.282 6.281 0 0 1 .662-1.634c.139-.236.297-.488.254-.76a.543.543 0 0 0-.373-.415.543.543 0 0 0-.535.144c-.134.148-.206.371-.387.43-.17.06-.35-.055-.507-.134-.6-.32-1.336-.312-1.963-.048-.634.25-1.146.735-1.526 1.294C.462 8.53.098 9.508.022 10.48c-.027.34-.031.695 0 1.038.036.46.1.854.214 1.206.139.423.317.79.547 1.094.266.34.587.6.94.747.372.148.784.22 1.192.208a3.172 3.172 0 0 0 1.177-.283 4.29 4.29 0 0 0 1.026-.68c.309-.26.594-.559.84-.89.162-.224.309-.46.44-.708a4.83 4.83 0 0 0 .178-.383c.044-.104.087-.215.202-.26.056-.043.15-.02.202.013.064.04.115.075.135.135.048.116.02.232-.004.332v.012c-.028.1-.055.203-.091.303-.14.424-.238.811-.16 1.195.045.207.128.387.25.527a.84.84 0 0 0 .504.264c.246.04.51-.028.725-.132.143-.068.278-.156.397-.26.06-.06.122-.12.174-.184.044-.06.087-.147.178-.143a.15.15 0 0 1 .107.064c.028.031.04.071.06.115.23.52.776.84 1.335.84h.07c.27 0 .556-.093.79-.22.27-.14.48-.348.7-.552.02-.016.045-.04.073-.044.035-.008.07.012.099.044a.26.26 0 0 1 .047.1c.135.34.46.6.824.66a1.1 1.1 0 0 0 .99-.356c.056-.06.104-.128.167-.176.064-.044.15-.076.222-.044.107.04.135.164.182.268.107.235.357.371.615.375.289 0 .554-.148.764-.34.195-.183.353-.399.516-.61a.328.328 0 0 1 .106-.096c.04-.024.096-.028.13 0 .033.024.045.06.06.091.163.4.587.652 1.01.648.417-.004.809-.224 1.103-.516.095-.092.194-.2.32-.21.14-.017.207.114.254.22.072.142.115.238.25.338.158.116.36.152.547.1.17-.04.34-.156.47-.316.072-.088.112-.204.19-.284.092-.087.132.028.136.1.016.116.016.236.008.352-.016.236-.052.471-.08.703-.011.068-.02.136-.063.188-.06.068-.166.08-.253.064a2.898 2.898 0 0 0-.321-.028l-.14-.016c-.201-.012-.4-.036-.61-.044h-.185c-.404 0-.733.048-1.03.16-.48.187-.852.57-1.003 1.018a1.305 1.305 0 0 0-.052.64c.04.203.13.403.282.587.265.315.68.515 1.149.543.408.02.852-.064 1.292-.26.848-.367 1.482-1.094 1.696-1.95 0-.02.01-.039.023-.043.298-.104.57-.248.813-.428.245-.187.467-.399.65-.643.09-.12.174-.243.253-.37.07-.125.13-.257.202-.38a.906.906 0 0 0 .13-.316.411.411 0 0 0-.05-.328.257.257 0 0 0-.135-.124" />
    </svg>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  // Active Section Spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'skills', 'experience', 'projects', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offset = elementRect - bodyRect - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  // Nav Items exactly matching stellar2703
  const navItems = [
    { id: 'hero', label: 'Home', icon: House },
    { id: 'skills', label: 'Skills', icon: User },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  // Left Floating Dock Items matching stellar2703 & screenshot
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
      label: 'LeetCode', 
      href: 'https://leetcode.com', 
      icon: <LeetcodeIcon className="w-[18px] h-[18px] flex-shrink-0 fill-current text-black dark:text-[#FFA116]" /> 
    },
    { 
      label: 'Credly', 
      href: 'https://www.credly.com', 
      icon: <CredlyIcon className="w-[20px] h-[18px] flex-shrink-0 fill-current text-black dark:text-[#FF6B00]" /> 
    },
    { 
      label: 'Portfolio', 
      href: '#hero', 
      icon: <span className="w-4 h-4 rounded-full bg-[#9d7cfc] inline-block shadow-sm" /> 
    },
    { 
      label: 'Email', 
      href: 'mailto:vignesh@example.com', 
      icon: <span className="w-4 h-4 rounded-[5px] bg-[#ea4335] inline-block shadow-sm" /> 
    },
  ];

  return (
    <div className="min-h-screen bg-[#eef2ff] dark:bg-[#090714] text-[#0f172a] dark:text-[#fafafa] font-sans relative selection:bg-purple-600 selection:text-white transition-colors duration-300">
      
      {/* Subtle Background Radial Grid Pattern matching stellar2703 */}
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

      {/* 🌟 1. TOP NAVBAR (Identical UI to https://stellar2703.github.io/) */}
      <nav 
        className="fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 bg-white/85 dark:bg-[#120e22]/85 border-slate-200/80 dark:border-purple-500/15 backdrop-blur-md"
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
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors relative ${
                      isActive 
                        ? 'text-[#0f172a] dark:text-[#fafafa]' 
                        : 'text-[#475569] dark:text-[#a1a1aa] hover:text-[#0f172a] dark:hover:text-[#fafafa]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <item.icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </span>

                    {/* Active highlight pill outline & background matching stellar2703 */}
                    {isActive && (
                      <div className="absolute inset-0 bg-[#0f172a]/5 dark:bg-white/10 rounded-lg border border-[#0f172a]/10 dark:border-white/15 pointer-events-none transition-all" />
                    )}
                  </button>
                );
              })}

              {/* Blog Link */}
              <a 
                href="https://stellar2703.github.io/blog" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="px-4 py-2 rounded-lg text-sm font-medium text-[#475569] hover:text-[#0f172a] dark:text-[#a1a1aa] dark:hover:text-[#fafafa] transition-colors flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>Blog</span>
              </a>

              {/* Vertical Divider */}
              <span className="w-px h-5 bg-slate-200 dark:bg-white/10 mx-2" />

              {/* Theme Toggle Button */}
              <button
                onClick={() => setIsDark(!isDark)}
                aria-label="Toggle Theme"
                className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-[#475569] dark:text-[#a1a1aa] hover:text-[#0f172a] dark:hover:text-[#fafafa] transition-colors active:scale-95"
                title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              >
                {isDark ? (
                  <Sun className="w-4 h-4 text-amber-400" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Mobile Menu Actions */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-[#475569] dark:text-[#a1a1aa] hover:text-[#0f172a] dark:hover:text-[#fafafa] transition-colors"
                aria-label="Toggle Theme"
              >
                {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 text-[#475569] dark:text-[#a1a1aa] hover:text-[#0f172a] dark:hover:text-[#fafafa] transition-colors"
                aria-label="Open Menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Slide Drawer with Backdrop */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 md:hidden">
            <div 
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" 
            />
            <div className="absolute right-0 top-0 bottom-0 w-64 bg-[#eef2ff] dark:bg-[#120e22] border-l border-slate-200 dark:border-white/10 p-6 shadow-2xl flex flex-col gap-2 pt-20">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`flex items-center gap-3 py-2.5 px-3 rounded-lg text-sm font-medium transition text-left ${
                    activeSection === item.id 
                      ? 'bg-black/5 dark:bg-white/10 text-[#0f172a] dark:text-[#fafafa] font-semibold' 
                      : 'text-[#475569] dark:text-[#a1a1aa] hover:text-[#0f172a] dark:hover:text-[#fafafa]'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              ))}
              <a
                href="https://stellar2703.github.io/blog"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 py-2.5 px-3 rounded-lg text-sm font-medium text-[#475569] dark:text-[#a1a1aa] hover:text-[#0f172a] dark:hover:text-[#fafafa] py-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>Blog</span>
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* 🚀 2. LEFT FLOATING SIDE MENU (Confirmed matching screenshot) */}
      <aside className="fixed left-5 top-1/2 -translate-y-1/2 z-50 hidden lg:block">
        <div className="flex flex-col gap-2 p-1.5 rounded-2xl bg-white/90 dark:bg-[#120e22]/90 border border-black/5 dark:border-white/10 shadow-lg backdrop-blur-md">
          {leftDockItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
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

      {/* 🌟 3. CLEAN EMPTY BODY (All contents removed as requested) */}
      <main className="relative z-10 min-h-screen pt-24 px-6 max-w-7xl mx-auto flex flex-col justify-center items-center">
        
        {/* Navigation Anchors for Smooth Nav Switching */}
        <div id="hero" className="w-full py-32 flex flex-col items-center justify-center text-center">
          <p className="text-sm font-medium text-purple-600 dark:text-purple-400 mb-2">Portfolio UI Ready</p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#0f172a] dark:text-white">
            Vignesh M
          </h1>
          <p className="mt-4 text-base text-[#475569] dark:text-[#a1a1aa] max-w-md">
            Top Navbar & Left Floating Side Menu matching <span className="font-semibold text-purple-600 dark:text-purple-400">stellar2703</span>.
          </p>
        </div>

        {/* Minimal Anchor Placeholders for active section spy */}
        <div id="skills" className="w-full py-16" />
        <div id="experience" className="w-full py-16" />
        <div id="projects" className="w-full py-16" />
        <div id="contact" className="w-full py-16" />

      </main>

    </div>
  );
}
