import React, { useEffect, useRef } from 'react';
import { ExternalLink, X, CheckCircle2, Layers, Sparkles } from 'lucide-react';
import { GitHubIcon } from '../Components/SocialIcons';

const statusStyles = {
  Production: { dot: 'bg-emerald-400', text: 'text-emerald-300', border: 'border-emerald-400/30', bg: 'bg-emerald-400/10' },
  'In Development': { dot: 'bg-amber-400', text: 'text-amber-300', border: 'border-amber-400/30', bg: 'bg-amber-400/10' },
  Completed: { dot: 'bg-sky-400', text: 'text-sky-300', border: 'border-sky-400/30', bg: 'bg-sky-400/10' },
};

const ProjectModal = ({ project, onClose }) => {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const hasAnyLink = Boolean(project.liveUrl || project.githubUrl);
  const status = statusStyles[project.status] || statusStyles.Completed;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-white/10 bg-modal text-ivory shadow-modal [scrollbar-width:thin] [scrollbar-color:var(--color-scrollbar)_transparent]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-modal/90 backdrop-blur-xl px-5 py-3.5 sm:px-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-gray-300">
              {project.category}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${status.border} ${status.bg} ${status.text}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} aria-hidden="true" />
              {project.status}
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition-all hover:border-white/40 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-8 space-y-8">
          {/* Preview Image: poori image dikhegi, crop nahi hogi */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-well h-56 sm:h-80 md:h-[26rem]">
            {/* Blurred backdrop (khali jagah bharne ke liye) */}
            <img
              src={project.imageSmall}
              alt=""
              aria-hidden="true"
              width={project.imageWidth}
              height={project.imageHeight}
              decoding="async"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-modal/50 via-transparent to-transparent" />
            {/* Main image */}
            <img
              src={project.image}
              srcSet={project.imageSrcSet}
              sizes="(min-width: 896px) 830px, 100vw"
              alt={project.imageAlt}
              width={project.imageWidth}
              height={project.imageHeight}
              decoding="async"
              className="relative z-10 h-full w-full object-contain p-2 sm:p-4"
            />
            {project.index && (
              <span className="absolute left-4 top-4 z-20 rounded-lg border border-white/15 bg-black/50 px-2.5 py-1 text-xs font-semibold tracking-widest text-white backdrop-blur-md">
                {project.index}
              </span>
            )}
          </div>

          {/* Title & Description */}
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-gray-400">
              {project.subtitle}
            </p>
            <h3
              id="project-modal-title"
              className="mt-2 font-sans text-2xl sm:text-4xl font-bold tracking-tight text-white"
            >
              {project.title}
            </h3>
            <div className="mt-4 h-px w-16 bg-gradient-to-r from-white/60 to-transparent" />
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-gray-300">
              {project.detailedDescription}
            </p>
          </div>

          {/* Features */}
          <div>
            <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Key Highlights &amp; Features
            </h4>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.features.map((feature, index) => (
                <li
                  key={`${project.id}-feature-${index}`}
                  className="group flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-sm text-gray-300 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span className="leading-snug">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Technologies Used
            </h4>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={`${project.id}-modal-${tech}`}
                  className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-gray-200 transition-colors hover:border-white/30 hover:bg-white/10"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
            {hasAnyLink ? (
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-gray-200 to-gray-400 px-5 py-2.5 text-sm font-semibold text-obsidian shadow-lg shadow-white/5 transition-all hover:from-ivory hover:to-gray-300"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-ivory transition-colors hover:border-white/50 hover:bg-white/10"
                  >
                    <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            ) : (
              <p className="text-xs text-gray-400">
                Project links are currently private or pending publication.
              </p>
            )}

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:border-white/25 hover:text-white"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;