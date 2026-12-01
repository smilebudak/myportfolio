import { memo, useState, useRef, useEffect, useMemo } from 'react';
import { resumeData } from '../../data/resume';
import { Mail, Linkedin, Github, Send, CheckCircle, Loader2, AlertCircle, ArrowUpRight, Copy, Check, Instagram } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useGsap } from '../../hooks/useGsap';
import { ScrambleText } from '../ui/ScrambleText';

const INPUT_CLASS = "w-full px-4 sm:px-5 py-3 sm:py-4 rounded-lg sm:rounded-xl bg-gray-100/50 border border-gray-300 text-sm sm:text-base text-gray-900 placeholder-gray-500 outline-none transition-[background-color,border-color,box-shadow] duration-300 focus:border-gray-900 focus:ring-1 focus:ring-gray-900 focus:bg-gray-100";

const useTimeout = () => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timeoutRef.current !== null) clearTimeout(timeoutRef.current);
  }, []);

  return (callback: () => void, ms: number) => {
    if (timeoutRef.current !== null) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(callback, ms);
  };
};

const ContactForm = memo(() => {
  const { t } = useLanguage();
  const formRef = useRef<HTMLFormElement>(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const schedule = useTimeout();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setStatus('sending');

    try {
      const response = await fetch("https://formspree.io/f/mvzabzzg", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          message: formState.message
        })
      });

      if (response.ok) {
        setStatus('success');
        setFormState({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Network error:', error);
      setStatus('error');
    }
    schedule(() => setStatus('idle'), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      action="#"
      method="POST"
      className="contact-fade p-5 sm:p-6 md:p-8 lg:p-10 rounded-xl sm:rounded-2xl border border-gray-300 bg-white/80"
    >
      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8">{t('contact.sendMessage')}</h3>

      <div className="space-y-4 sm:space-y-6">
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          <div>
            <label htmlFor="name" className="block text-xs sm:text-sm font-medium text-gray-700 mb-2 sm:mb-3">
              {t('contact.name')}
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formState.name}
              onChange={handleChange}
              required
              className={INPUT_CLASS}
              placeholder={t('contact.namePlaceholder')}
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-gray-700 mb-2 sm:mb-3">
              {t('contact.email')}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formState.email}
              onChange={handleChange}
              required
              className={INPUT_CLASS}
              placeholder={t('contact.emailPlaceholder')}
            />
          </div>
        </div>

        <div>
          <label htmlFor="message" className="block text-xs sm:text-sm font-medium text-gray-700 mb-2 sm:mb-3">
            {t('contact.message')}
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={formState.message}
            onChange={handleChange}
            required
            className={`${INPUT_CLASS} resize-none`}
            placeholder={t('contact.messagePlaceholder')}
          />
        </div>

        <button
          type="submit"
          disabled={status === 'sending' || status === 'success'}
          className={`w-full flex items-center justify-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 font-semibold rounded-lg sm:rounded-xl transition-[color,background-color,opacity] duration-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base ${
            status === 'error'
              ? 'bg-red-500 hover:bg-red-600 text-gray-900'
              : 'bg-white hover:bg-zinc-200 text-black'
          }`}
        >
          {status === 'idle' && (
            <>
              <span>{t('contact.sendMessage')}</span>
              <Send className="w-4 h-4 sm:w-5 sm:h-5" />
            </>
          )}
          {status === 'sending' && (
            <>
              <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
              <span>{t('contact.sending')}</span>
            </>
          )}
          {status === 'success' && (
            <>
              <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>{t('contact.success')}</span>
            </>
          )}
          {status === 'error' && (
            <>
              <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>{t('contact.tryAgain')}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
});

export const Contact = () => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const schedule = useTimeout();

  useGsap(containerRef, ({ gsap }) => {
    gsap.from(".contact-fade", {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
        once: true,
      },
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out"
    });
  });

  const copyEmail = () => {
    navigator.clipboard.writeText(resumeData.personal.email);
    setCopied(true);
    schedule(() => setCopied(false), 2000);
  };

  const socialLinks = useMemo(() => [
    {
      icon: Mail,
      label: 'Email',
      value: resumeData.personal.email,
      href: `mailto:${resumeData.personal.email}`,
      color: '#ffffff'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: t('contact.connectWithMe'),
      href: resumeData.personal.linkedin,
      color: '#0A66C2'
    },
    {
      icon: Instagram,
      label: 'Instagram',
      value: t('contact.followMe'),
      href: resumeData.personal.instagram,
      color: '#E1306C'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: t('contact.viewMyCode'),
      href: resumeData.personal.github,
      color: '#ffffff'
    }
  ], [t]);

  return (
    <section id="contact" ref={containerRef} className="relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">

        {/* Section Header */}
        <div className="contact-fade text-center mb-12 sm:mb-16 lg:mb-20">
          <p className="text-gray-700 font-mono text-xs sm:text-sm tracking-widest uppercase mb-4 sm:mb-6">
            {t('contact.title')}
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
            {t('contact.heading')}{' '}
            <ScrambleText
              text={t('contact.touch')}
              className="text-gray-900 min-w-[5ch] inline-block cursor-default"
            />
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-700 max-w-2xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-start">

          {/* Left Column - Contact Info */}
          <div className="space-y-4 sm:space-y-6">
            {/* Email Card - Prominent */}
            <div className="contact-fade p-5 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl border border-gray-300 bg-white/80">
              <p className="text-xs sm:text-sm text-gray-700 mb-2">{t('contact.reachMe')}</p>
              <div className="flex items-center justify-between gap-3 sm:gap-4">
                <a
                  href={`mailto:${resumeData.personal.email}`}
                  className="text-sm sm:text-base lg:text-lg xl:text-xl font-medium text-gray-900 hover:text-gray-800 transition-colors truncate"
                >
                  {resumeData.personal.email}
                </a>
                <button
                  onClick={copyEmail}
                  className="p-1.5 sm:p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors shrink-0 border border-gray-300"
                  title={t('contact.copyEmail')}
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-900" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-700" />
                  )}
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="contact-fade space-y-3 sm:space-y-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.label !== 'Email' ? '_blank' : undefined}
                  rel={link.label !== 'Email' ? 'noopener noreferrer' : undefined}
                  className="group flex items-center justify-between p-4 sm:p-5 rounded-lg sm:rounded-xl border border-gray-300 bg-white/80 hover:border-gray-400 transition-colors"
                >
                  <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
                    <div
                      className="p-2.5 sm:p-3 rounded-lg bg-gray-100 border border-gray-300 shrink-0"
                    >
                      <link.icon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-sm sm:text-base text-gray-900 group-hover:text-gray-800 transition-colors truncate">
                        {link.label}
                      </p>
                      <p className="text-xs sm:text-sm text-gray-700 truncate">{link.value}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-600 group-hover:text-gray-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-[color,translate] shrink-0 ml-2" />
                </a>
              ))}
            </div>

            {/* Location */}
            <div className="contact-fade p-4 sm:p-5 lg:p-6 rounded-lg sm:rounded-xl border border-gray-300 bg-white/80">
              <p className="text-xs sm:text-sm text-gray-700 mb-1">{t('contact.basedIn')}</p>
              <p className="text-sm sm:text-base text-gray-900 font-medium">{resumeData.personal.location}</p>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <ContactForm />
        </div>
      </div>
    </section>
  );
};
