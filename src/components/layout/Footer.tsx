import { Github, Linkedin, Mail, Instagram } from 'lucide-react';
import { resumeData } from '../../data/resume';
import { useLanguage } from '../../hooks/useLanguage';
import { scrollToId } from '../../lib/scroll';

const quickLinks = [
  { key: 'nav.about', id: 'about' },
  { key: 'nav.skills', id: 'skills' },
  { key: 'nav.projects', id: 'projects' },
  { key: 'nav.contact', id: 'contact' },
];

const { email, linkedin, instagram, github } = resumeData.personal;

const socialLinks = [
  { href: `mailto:${email}`, title: 'Email', icon: Mail, hover: 'hover:text-gray-900 hover:bg-white/10', external: false },
  { href: linkedin, title: 'LinkedIn', icon: Linkedin, hover: 'hover:text-[#0A66C2] hover:bg-[#0A66C2]/10', external: true },
  { href: instagram, title: 'Instagram', icon: Instagram, hover: 'hover:text-[#E1306C] hover:bg-[#E1306C]/10', external: true },
  { href: github, title: 'GitHub', icon: Github, hover: 'hover:text-gray-900 hover:bg-white/10', external: true },
];

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="py-10 sm:py-12 lg:py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-12 mb-8 sm:mb-10 lg:mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
              {t('footer.portfolio')}<span className="text-gradient">.</span>
            </h3>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3 sm:mb-4">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {quickLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId(item.id);
                    }}
                    className="text-sm sm:text-base text-gray-700 hover:text-gray-900 transition-colors link-underline"
                  >
                    {t(item.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-xs sm:text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3 sm:mb-4">
              {t('footer.connect')}
            </h4>
            <div className="flex gap-3 sm:gap-4">
              {socialLinks.map(({ href, title, icon: Icon, hover, external }) => (
                <a
                  key={title}
                  href={href}
                  title={title}
                  aria-label={title}
                  {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                  className={`p-2.5 sm:p-3 rounded-lg bg-white/5 text-gray-600 transition-colors ${hover}`}
                >
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 border-t border-white/5">
          <p className="text-gray-600 text-xs sm:text-sm text-center">
            {t('footer.copyright', { year: new Date().getFullYear() })}
          </p>
        </div>
      </div>
    </footer>
  );
};
