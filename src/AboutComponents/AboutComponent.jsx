import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MapPin } from 'lucide-react';
import {
  aboutHeaderData,
  aboutParagraphs,
  aboutHighlightCards,
} from '../ArraysOfAllPages/About';
import { usePortfolioActions } from '../Context/PortfolioContext';

gsap.registerPlugin(ScrollTrigger);

const AboutComponent = () => {
  const { scrollToSection } = usePortfolioActions();
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    let hasRevealed = false;
    let fallbackObserver = null;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray('.about-reveal');
      const revealItems = () => {
        if (hasRevealed || items.length === 0) return;
        hasRevealed = true;
        gsap.to(items, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      };

      gsap.set(items, { y: 20, opacity: 0 });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 92%',
        once: true,
        onEnter: revealItems,
      });

      fallbackObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            revealItems();
            fallbackObserver?.disconnect();
          }
        },
        { threshold: 0.01, rootMargin: '0px 0px -20px 0px' }
      );

      if (sectionRef.current) {
        fallbackObserver.observe(sectionRef.current);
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
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24 border-t border-white/10"
    >
      {aboutHeaderData.map((header) => (
        <div
          key={header.id}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-center"
        >
          {/* Left Column: Balanced Monochrome Portrait-Style Visual */}
          <div className="about-reveal lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:mx-0 overflow-hidden rounded-2xl border border-white/15 bg-frame shadow-portrait">
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src={header.visual}
                  alt={header.visualAlt}
                  width={header.visualWidth}
                  height={header.visualHeight}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center grayscale contrast-115"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl"
                />
              </div>

              {/* Subtle Identity Footer inside Visual Frame */}
              <div className="border-t border-white/10 bg-panel/95 px-5 py-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-white">{header.name}</p>
                  <p className="text-xs text-gray-400">{header.role}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-gray-400">
                  <MapPin className="h-3.5 w-3.5 text-gray-300" aria-hidden="true" />
                  <span>Hyderabad, PK</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Concise Introduction, Status, Highlights & CTA */}
          <div className="lg:col-span-7 space-y-6">
            {/* Section Label & Availability Pill */}
            <div className="about-reveal flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-gray-300">
                <span className="h-[1px] w-6 bg-white/60" aria-hidden="true" />
                <span>{header.label}</span>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-charcoal px-3.5 py-1.5 text-xs font-medium text-gray-200">
                <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
                <span>{header.availability}</span>
              </span>
            </div>

            {/* Balanced Heading (No italics, not oversized) */}
            <h2 className="about-reveal font-sans text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] text-white">
              {header.headingLead}{' '}
              <span className="text-gray-400">{header.headingAccent}</span>
            </h2>

            {/* Concise Introduction */}
            <div className="about-reveal space-y-4">
              {aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={paragraph.id}
                  className={
                    idx === 0
                      ? 'text-base sm:text-[17px] leading-relaxed text-gray-200'
                      : 'text-sm sm:text-base leading-relaxed text-gray-400'
                  }
                >
                  {paragraph.text}
                </p>
              ))}
            </div>

            {/* Compact Focus Strip */}
            <div className="about-reveal grid grid-cols-1 gap-3 sm:grid-cols-3 pt-1">
              {aboutHighlightCards.map((card) => (
                <div
                  key={card.id}
                  className="rounded-xl border border-white/10 bg-panel p-4 transition-colors duration-200 hover:border-white/25"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">
                    {card.index} — {card.title}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-gray-300">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA & Location Line */}
            <div className="about-reveal flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => scrollToSection(header.ctaTargetId)}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gray-200 to-gray-400 px-6 py-3 text-xs sm:text-sm font-semibold text-obsidian shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:from-white hover:to-gray-300"
              >
                <span>{header.ctaLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </button>

              <span className="inline-flex items-center gap-2 text-xs sm:text-sm text-gray-400">
                <MapPin className="h-4 w-4 text-gray-300" aria-hidden="true" />
                <span>{header.location}</span>
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AboutComponent;
