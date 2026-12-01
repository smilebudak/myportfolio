import { useState, useEffect } from 'react';
import { Menu, X, Terminal, Cpu, Layers, User, Mail } from 'lucide-react';
import { clsx } from 'clsx';
import { useLanguage } from '../../hooks/useLanguage';
import { useScrollFrame } from '../../hooks/useScrollFrame';
import { scrollToId, scrollToTop } from '../../lib/scroll';

const navItems = [
  { nameKey: 'nav.about', id: 'about', icon: User },
  { nameKey: 'nav.skills', id: 'skills', icon: Cpu },
  { nameKey: 'nav.projects', id: 'projects', icon: Layers },
  { nameKey: 'nav.contact', id: 'contact', icon: Mail },
];

const useScrolledPast = (threshold: number) => {
  const [scrolled, setScrolled] = useState(false);
  useScrollFrame(() => setScrolled(window.scrollY > threshold));
  return scrolled;
};

const useActiveSection = (ids: string[]) => {
  const [active, setActive] = useState('');

  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        // The last section (in document order) that crossed the top band wins.
        setActive([...ids].reverse().find((id) => visible.has(id)) ?? '');
      },
      { rootMargin: '-150px 0px -60% 0px' },
    );

    for (const id of ids) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
};

const sectionIds = navItems.map((item) => item.id);

export const Navbar = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const scrolled = useScrolledPast(50);
  const activeSection = useActiveSection(sectionIds);

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    scrollToId(id);
  };

  return (
    <nav className={clsx(
      "fixed top-0 w-full z-50 transition-colors duration-500",
      scrolled
        ? "bg-white/95 border-b border-gray-300/30"
        : "bg-transparent"
    )}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">

          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-3 group"
            aria-label="Back to top"
            onClick={(e) => { e.preventDefault(); scrollToTop(); }}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-200/30 rounded-lg sm:rounded-xl border border-gray-400/30 flex items-center justify-center group-hover:bg-gray-300/40 group-hover:border-gray-500/40 transition-colors duration-300">
              <Terminal className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.nameKey}
                href={`#${item.id}`}
                onClick={(e) => { e.preventDefault(); handleNavClick(item.id); }}
                className={clsx(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300",
                  activeSection === item.id
                    ? "text-gray-900 bg-gray-200/50"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/50"
                )}
              >
                {t(item.nameKey)}
              </a>
            ))}

            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'tr' : 'en')}
              className="ml-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100/50 transition-colors duration-300 flex items-center gap-2"
              title={language === 'en' ? 'Türkçe\'ye geç' : 'Switch to English'}
            >
              <span>{language === 'en' ? '🇹🇷' : '🇬🇧'}</span>
              <span>{language === 'en' ? 'TR' : 'EN'}</span>
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={clsx(
        "md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-300/30 transition-[max-height,opacity] duration-300 overflow-hidden",
        isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="px-4 sm:px-6 py-3 sm:py-4 space-y-2">
          {navItems.map((item) => (
            <a
              key={item.nameKey}
              href={`#${item.id}`}
              className={clsx(
                "flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-sm sm:text-base font-medium transition-colors duration-300",
                activeSection === item.id
                  ? "text-gray-900 bg-gray-200/50"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/50"
              )}
              onClick={(e) => { e.preventDefault(); handleNavClick(item.id); }}
            >
              <item.icon className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>{t(item.nameKey)}</span>
            </a>
          ))}

          {/* Mobile Language Toggle */}
          <button
            onClick={() => {
              setLanguage(language === 'en' ? 'tr' : 'en');
              setIsOpen(false);
            }}
            className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-sm sm:text-base font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100/50 transition-colors duration-300 w-full"
          >
            <span className="text-lg sm:text-xl">{language === 'en' ? '🇹🇷' : '🇬🇧'}</span>
            <span>{language === 'en' ? 'Türkçe' : 'English'}</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
