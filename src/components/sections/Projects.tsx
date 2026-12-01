import { useRef, useEffect } from 'react';
import { resumeData } from '../../data/resume';
import { Github, ExternalLink, ArrowUpRight, Folder, Star } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { useGsap } from '../../hooks/useGsap';
import { ScrambleText } from '../ui/ScrambleText';
import { hasFinePointer, prefersReducedMotion } from '../../lib/media';

const RESTING_TRANSFORM = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';

const GLOW_STYLE = {
  opacity: 'var(--glow-opacity, 0)',
  background: 'radial-gradient(600px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.06), transparent 40%)',
};

const ProjectCard = ({ project }: { project: typeof resumeData.projects[0] }) => {
  const { t } = useLanguage();
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rectScrollYRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const frameRef = useRef<number | null>(null);
  const tiltEnabledRef = useRef(false);

  useEffect(() => () => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
  }, []);

  const getCategoryLabel = (category: string) => {
    const categoryMap: Record<string, string> = {
      'Full Stack': t('projects.category.fullStack'),
      'Mobile': t('projects.category.mobile'),
      'AI/ML': t('projects.category.aiMl'),
      'Research': t('projects.category.research'),
    };
    return categoryMap[category] || category;
  };

  // t() echoes the key back when a translation is missing.
  const descriptionKey = `projects.${project.title.toLowerCase().replace(/[^a-z0-9]/g, '')}.description`;
  const translatedDescription = t(descriptionKey);
  const description = translatedDescription === descriptionKey ? project.description : translatedDescription;

  const applyTilt = () => {
    frameRef.current = null;
    const card = cardRef.current;
    const glow = glowRef.current;
    const rect = rectRef.current;
    if (!card || !glow || !rect) return;
    // The rect is cached on mouseenter; compensate for scrolling while hovering.
    const top = rect.top - (window.scrollY - rectScrollYRef.current);
    const rotateX = (pointerRef.current.y - top - rect.height / 2) / 20;
    const rotateY = (pointerRef.current.x - rect.left - rect.width / 2) / 20;
    card.style.transform = `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
    glow.style.setProperty('--mx', `${50 - rotateY * 3}%`);
    glow.style.setProperty('--my', `${50 + rotateX * 3}%`);
    glow.style.setProperty('--glow-opacity', '1');
  };

  const handleMouseEnter = () => {
    tiltEnabledRef.current = hasFinePointer() && !prefersReducedMotion();
    if (!tiltEnabledRef.current || !cardRef.current) return;
    rectRef.current = cardRef.current.getBoundingClientRect();
    rectScrollYRef.current = window.scrollY;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tiltEnabledRef.current) return;
    pointerRef.current.x = e.clientX;
    pointerRef.current.y = e.clientY;
    if (frameRef.current === null) frameRef.current = requestAnimationFrame(applyTilt);
  };

  const handleMouseLeave = () => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    rectRef.current = null;
    if (!tiltEnabledRef.current) return;
    cardRef.current?.style.setProperty('transform', RESTING_TRANSFORM);
    glowRef.current?.style.setProperty('--glow-opacity', '0');
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="project-card group relative h-full rounded-2xl border border-gray-300 bg-white/80 transition-transform duration-200"
      style={{ transform: RESTING_TRANSFORM }}
    >
      {/* Gradient Glow Effect on Hover */}
      <div
        ref={glowRef}
        className="absolute inset-0 pointer-events-none transition-opacity duration-500"
        style={GLOW_STYLE}
      />
      <div className="relative p-4 sm:p-5 flex flex-col h-full">
        {/* Top Bar */}
        <div className="flex items-start justify-between mb-3 sm:mb-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-gray-100 border border-gray-300 group-hover:border-gray-400 transition-colors"
            >
              <Folder className="w-4 h-4 sm:w-5 sm:h-5 text-gray-900" />
            </div>
            <div className="flex flex-col">
              <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-gray-800 transition-colors leading-tight">
                {project.title}
              </h3>
              <span
                className="text-[9px] sm:text-[10px] font-mono font-bold uppercase tracking-wider mt-0.5 text-gray-700"
              >
                {getCategoryLabel(project.category)}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1 z-10">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 sm:p-2 rounded-full bg-gray-100 hover:bg-white hover:text-black text-gray-700 transition-colors border border-gray-300"
                title={t('projects.viewSource')}
                onMouseDown={(e) => e.stopPropagation()}
              >
                <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 sm:p-2 rounded-full bg-gray-100 hover:bg-white hover:text-black text-gray-700 transition-colors border border-gray-300"
                title={t('projects.liveDemo')}
                onMouseDown={(e) => e.stopPropagation()}
              >
                <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </a>
            )}
          </div>
        </div>
        {/* Description */}
        <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-3 sm:mb-4 line-clamp-3 flex-grow">
          {description}
        </p>
        <div className="mt-auto pt-3 sm:pt-4 border-t border-gray-300 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          {/* Tech Stack - Minimal Text */}
          <div className="flex flex-wrap gap-x-2 sm:gap-x-3 gap-y-1">
            {project.tech.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs text-gray-700 font-medium"
              >
                <span className="w-0.5 h-0.5 sm:w-1 sm:h-1 rounded-full bg-gray-500 group-hover:bg-white transition-colors" />
                {tech}
              </span>
            ))}
          </div>
          {project.featured && (
            <div className="flex items-center gap-1 px-1.5 sm:px-2 py-0.5 rounded-full bg-white/10 border border-white/20">
              <Star className="w-2 sm:w-2.5 h-2 sm:h-2.5 text-gray-900 fill-white" />
              <span className="text-[9px] sm:text-[10px] font-bold text-gray-900 uppercase tracking-wider">{t('projects.featured')}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export const Projects = () => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  useGsap(containerRef, ({ gsap }) => {
    gsap.from(".project-header", {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        once: true,
      },
      y: 30,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out"
    });
    // Only animate Y position, not opacity - prevents cards from staying dim
    gsap.from(".project-card", {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%",
        once: true,
      },
      y: 40,
      duration: 0.6,
      stagger: 0.1,
      ease: "power3.out"
    });
  });

  return (
    <section id="projects" ref={containerRef} className="relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <div className="project-header flex flex-col md:flex-row md:items-end md:justify-between gap-4 sm:gap-6 mb-12 sm:mb-16 lg:mb-20">
          <div className="max-w-2xl">
            <p className="text-gray-700 font-mono text-xs sm:text-sm tracking-widest uppercase mb-4 sm:mb-6">
              {t('projects.title')}
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
              {t('projects.heading')}{' '}
              <ScrambleText
                text={t('projects.built')}
                className="text-gray-900 min-w-[5ch] inline-block cursor-default"
              />
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed">
              {t('projects.description')}
            </p>
          </div>
          <a
            href={resumeData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full bg-white hover:bg-gray-200 text-black transition-colors font-medium text-sm sm:text-base"
          >
            <span>{t('projects.viewProfile')}</span>
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
        {/* Projects Grid - 2x4 Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {resumeData.projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
        {/* Bottom CTA */}
        <div className="project-header mt-12 sm:mt-16 lg:mt-20 text-center">
          <p className="text-gray-700 mb-4 sm:mb-6 text-base sm:text-lg">
            {t('projects.moreOnGitHub')}
          </p>
          <a
            href={`${resumeData.personal.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 rounded-full border border-gray-400 text-gray-900 hover:bg-gray-300 transition-colors font-medium text-sm sm:text-base"
          >
            <span>{t('projects.viewArchive')}</span>
            <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};
