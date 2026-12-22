import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { projectsHeaderData, projectsData } from '../ArraysOfAllPages/Project';
import { usePortfolio } from '../Context/PortfolioContext';
import ProjectModal from './ProjectModal';

gsap.registerPlugin(ScrollTrigger);

const CARD_IMAGE_SIZES = '(min-width: 1152px) 530px, (min-width: 768px) 50vw, 100vw';

const ProjectComponent = () => {
  const { selectedProject, openProjectModal, closeProjectModal } = usePortfolio();
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    let hasRevealedCards = false;
    let fallbackObserver = null;

    const ctx = gsap.context(() => {
      gsap.from('.project-header-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 92%',
          once: true,
        },
      });

      const cards = gsap.utils.toArray('.project-card');
      const revealCards = () => {
        if (hasRevealedCards || cards.length === 0) return;
        hasRevealedCards = true;
        gsap.to(cards, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      };

      gsap.set(cards, { y: 24, opacity: 0 });

      ScrollTrigger.create({
        trigger: gridRef.current,
        start: 'top 95%',
        once: true,
        onEnter: revealCards,
      });

      // Fallback observer ensures cards reveal even on instant anchor jumps or lazy-image shifts
      fallbackObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            revealCards();
            fallbackObserver?.disconnect();
          }
        },
        { threshold: 0.01, rootMargin: '0px 0px -20px 0px' }
      );

      if (gridRef.current) {
        fallbackObserver.observe(gridRef.current);
      }

      ScrollTrigger.refresh();
    }, sectionRef);

    return () => {
      fallbackObserver?.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28 border-t border-white/10"
    >
      {/* Section Header */}
      {projectsHeaderData.map((header) => (
        <div
          key={header.id}
          className="project-header-reveal flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12 lg:mb-14"
        >
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gray-300">
              <span className="h-[1px] w-6 bg-white/60" aria-hidden="true" />
              <span>{header.label}</span>
            </div>
            <h2 className="mt-3 font-sans text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {header.headingLead}{' '}
              <span className="text-gray-400">
                {header.headingItalic}
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-gray-400 leading-relaxed">
            {header.subtitle}
          </p>
        </div>
      ))}

      {/* Projects Grid */}
      <div ref={gridRef} className="projects-grid grid grid-cols-1 gap-7 md:grid-cols-2">
        {projectsData.map((project) => (
          <article
            key={project.id}
            className="project-card group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-charcoal transition-[border-color,box-shadow] duration-300 hover:border-white/35"
          >
            <button
              type="button"
              onClick={() => openProjectModal(project)}
              aria-label={`View details for ${project.title}`}
              className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 rounded-2xl"
            >
              {/* Preview Image */}
            <div className="aspect-[2400/1182] w-full overflow-hidden rounded-xl bg-well">
  <img
    src={project.imageSmall}
    srcSet={project.imageSrcSet}
    sizes={CARD_IMAGE_SIZES}
    alt={project.imageAlt}
    width={project.imageWidth}
    height={project.imageHeight}
    loading="lazy"
    decoding="async"
    className="h-full w-full object-contain"
  />
</div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[11px] font-medium tracking-[0.2em] text-gray-500">
                        {project.index} — {project.subtitle}
                      </span>
                      <h3 className="mt-1.5 font-sans text-xl sm:text-2xl font-bold tracking-tight text-white">
                        {project.title}
                      </h3>
                    </div>

                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-raised text-gray-300 transition-all duration-300 group-hover:border-white/50 group-hover:bg-white group-hover:text-obsidian">
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-gray-400">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Tech Stack Badges & View Details */}
                <div className="mt-6 pt-5 border-t border-white/10">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={`${project.id}-${tech}`}
                        className="rounded-lg border border-white/10 bg-raised px-2.5 py-1 text-xs text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="rounded-lg border border-white/10 bg-raised px-2.5 py-1 text-xs text-gray-400">
                        +{project.techStack.length - 4}
                      </span>
                    )}
                  </div>

                  <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                    <span>View Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-gray-300" aria-hidden="true" />
                  </p>
                </div>
              </div>
            </button>
          </article>
        ))}
      </div>

      {/* Interactive Project Details Modal */}
      <ProjectModal project={selectedProject} onClose={closeProjectModal} />
    </div>
  );
};

export default ProjectComponent;
