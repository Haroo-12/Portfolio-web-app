import React from 'react';
import { motion as Motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, Download, Braces, Code2, Mail, Terminal } from 'lucide-react';

import { GitHubIcon, LinkedInIcon } from '../Components/SocialIcons';
import { homeHeroData, homeStatsData } from '../ArraysOfAllPages/Home';
import { contactSocialLinks } from '../ArraysOfAllPages/Contact';
import { usePortfolioActions } from '../Context/PortfolioContext';

const EASE_OUT = [0.22, 1, 0.36, 1];

const iconClass =
  'inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/60 transition hover:-translate-y-0.5 hover:border-white/40 hover:text-white';

const sectionLinks = [
  { id: 'projects', label: 'View projects', Icon: Code2 },
  { id: 'skills', label: 'View skills', Icon: Terminal },
  { id: 'services', label: 'View services', Icon: Braces },
  { id: 'contact', label: 'Contact', Icon: Mail },
];

const HomeComponent = () => {
  const { scrollToSection } = usePortfolioActions();
  const reduceMotion = useReducedMotion();

  const reveal = (delay) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: EASE_OUT },
        };

  return (
    <main className="relative overflow-hidden bg-obsidian text-ivory">
      {/* Dotted background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-grid-dot)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]"
      />

      {homeHeroData.map((hero) => (
        <div key={hero.id} className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <section className="grid content-center justify-items-center gap-y-5 py-6 text-center lg:min-h-[75svh] lg:grid-cols-[1.25fr_0.75fr] lg:justify-items-start lg:gap-x-12 lg:text-left">
            {/* Status */}
            <Motion.div
              {...reveal(0)}
              className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 lg:col-start-1 lg:row-start-1 lg:self-end"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span className="text-xs font-medium text-emerald-100">{hero.role}</span>
            </Motion.div>

            {/* Portrait */}
            <Motion.div
              {...reveal(0.1)}
              className="relative lg:top-5 h-[240px] w-[220px] overflow-hidden rounded-[32px] border border-white/10 bg-portrait lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-[420px] lg:w-full lg:max-w-[340px] lg:self-center lg:justify-self-end"
            >
              <img
                src={hero.portrait}
                alt={hero.portraitAlt}
                width={hero.portraitWidth}
                height={hero.portraitHeight}
                loading="eager"
                fetchPriority="high"
                className="h-full w-full object-cover object-top"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian/80 to-transparent" />
            </Motion.div>

            {/* Text */}
            <Motion.div
              {...reveal(0.2)}
              className="flex w-full flex-col items-center lg:col-start-1 lg:row-start-2 lg:items-start lg:self-start"
            >
              <h1 className="text-4xl font-extrabold leading-[0.95] tracking-tighter text-white sm:text-6xl lg:text-7xl">
                {hero.firstName}{' '}
                <span className="bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
                  {hero.lastName}
                </span>
              </h1>
              <h2 className="mt-4 text-base font-semibold text-white/90 sm:text-xl">
                I Build Websites That Grow Your Business.
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-white/55">{hero.description}</p>

              <div className="mt-5 grid w-full max-w-sm grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection(hero.primaryCta.targetId)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white px-3 py-3 text-xs font-semibold text-black transition hover:-translate-y-0.5 sm:text-sm"
                >
                  {hero.primaryCta.label}
                  <ArrowDownRight size={16} />
                </button>
                <a
                  href={hero.secondaryCta.href}
                  download
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 px-3 py-3 text-xs font-medium text-white transition hover:-translate-y-0.5 hover:border-white/50 sm:text-sm"
                >
                  {hero.secondaryCta.label}
                  <Download size={16} />
                </a>
              </div>

              {/* Icons: laptop only */}
              <div className="mt-6 hidden gap-2.5 lg:flex">
                {contactSocialLinks.map((social) => {
                  const Icon = social.iconName === 'Linkedin' ? LinkedInIcon : GitHubIcon;
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.name} profile (opens in new tab)`}
                      className={iconClass}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
                {sectionLinks.map(({ id, label, Icon }) => (
                  <button key={id} type="button" onClick={() => scrollToSection(id)} aria-label={label} className={iconClass}>
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </Motion.div>
          </section>

          {/* Stats */}
          <section aria-label="Statistics" className="lg:pt-10 pt-6 grid grid-cols-2 gap-3 pb-10 lg:grid-cols-4 lg:gap-4">
            {homeStatsData.map((stat) => (
              <Motion.div
                key={stat.id}
                {...reveal(0.3)}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-left transition hover:border-white/30 hover:bg-white/[0.06]"
              >
                <p className=" text-2xl lg:text-3xl font-bold tracking-tight text-white">{stat.value}</p>
                <p className="mt-1 text-xs text-white/50 sm:text-sm">{stat.label}</p>
              </Motion.div>
            ))}
          </section>
        </div>
      ))}
    </main>
  );
};

export default HomeComponent;