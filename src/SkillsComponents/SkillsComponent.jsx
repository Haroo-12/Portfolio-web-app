import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Atom,
  Braces,
  Cloud,
  Cpu,
  Database,
  FileCode2,
  FileType2,
  Flame,
  Gauge,
  GitBranch,
  Globe,
  Grid3x3,
  HardDrive,
  KeyRound,
  Layout,
  Lock,
  Palette,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  Table2,
  Triangle,
  Webhook,
  Wind,
  Wrench,
} from 'lucide-react';
import { skillsHeaderData, skillCategoriesData } from '../ArraysOfAllPages/Skills';

gsap.registerPlugin(ScrollTrigger);

const SKILL_ICONS = {
  Atom,
  Braces,
  Cloud,
  Cpu,
  Database,
  FileCode2,
  FileType2,
  Flame,
  Gauge,
  GitBranch,
  Globe,
  Grid3x3,
  HardDrive,
  KeyRound,
  Layout,
  Lock,
  Palette,
  Search,
  Server,
  ShieldCheck,
  Smartphone,
  Table2,
  Triangle,
  Webhook,
  Wind,
  Wrench,
};

const SkillsComponent = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.skills-header-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.skills-category-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.skills-categories-grid',
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.skill-badge-item', {
        y: 12,
        opacity: 0,
        duration: 0.45,
        stagger: 0.03,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.skills-categories-grid',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28 border-t border-white/10"
    >
      {/* Header */}
      {skillsHeaderData.map((header) => (
        <div
          key={header.id}
          className="skills-header-reveal flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12 lg:mb-14"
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

      {/* Three Skill Category Panels */}
      <div className="skills-categories-grid grid grid-cols-1 gap-6 lg:grid-cols-3">
        {skillCategoriesData.map((group) => {
          const CategoryIcon = SKILL_ICONS[group.iconName] || Layout;
          return (
            <section
              key={group.id}
              aria-labelledby={`${group.id}-title`}
              className="skills-category-card flex flex-col rounded-2xl border border-white/10 bg-charcoal p-6 sm:p-7 transition-colors duration-300 hover:border-white/25"
            >
              <div className="flex items-center gap-3.5 border-b border-white/10 pb-5">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-raised text-white">
                  <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3
                    id={`${group.id}-title`}
                    className="font-sans text-xl font-bold tracking-tight text-white"
                  >
                    {group.category}
                  </h3>
                  <p className="text-xs text-gray-400">{group.subtitle}</p>
                </div>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2.5">
                {group.skills.map((skill) => {
                  const SkillIcon = SKILL_ICONS[skill.iconName] || Braces;
                  return (
                    <li key={skill.id} className="skill-badge-item">
                      <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-raised px-3.5 py-2 text-sm text-gray-200 transition-all duration-200 hover:border-white/40 hover:bg-raised-hover hover:text-white">
                        <SkillIcon
                          className="h-3.5 w-3.5 text-gray-300"
                          aria-hidden="true"
                        />
                        <span>{skill.name}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
};

export default SkillsComponent;
