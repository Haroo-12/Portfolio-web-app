import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Code2,
  Database,
  Globe,
  LayoutDashboard,
  Rocket,
  ShoppingBag,
} from 'lucide-react';
import { servicesHeaderData, servicesData } from '../ArraysOfAllPages/Services';

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ICONS = {
  Code2,
  Globe,
  ShoppingBag,
  LayoutDashboard,
  Database,
  Rocket,
};

const ServicesComponent = () => {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    let hasRevealedCards = false;
    let fallbackObserver = null;

    const ctx = gsap.context(() => {
      gsap.from('.services-header-reveal', {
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

      const cards = gsap.utils.toArray('.service-card');
      const revealCards = () => {
        if (hasRevealedCards || cards.length === 0) return;
        hasRevealedCards = true;
        gsap.to(cards, {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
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

      // Fallback observer ensures cards reveal even on instant anchor jumps or layout shifts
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
      {/* Header */}
      {servicesHeaderData.map((header) => (
        <div
          key={header.id}
          className="services-header-reveal flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12 lg:mb-14"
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

      {/* 6 Service Cards */}
      <div ref={gridRef} className="services-grid grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {servicesData.map((service) => {
          const IconComponent = SERVICE_ICONS[service.iconName] || Code2;
          return (
            <article
              key={service.id}
              className="service-card group flex flex-col justify-between rounded-2xl border border-white/10 bg-charcoal p-6 sm:p-7 transition-[border-color,background-color] duration-300 hover:border-white/35 hover:bg-surface"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-tile text-white transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                    <IconComponent className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <span className="font-sans text-lg font-bold text-gray-500 transition-colors duration-300 group-hover:text-white">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-6 font-sans text-xl font-bold tracking-tight text-white">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-400">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-gray-500 transition-colors duration-300 group-hover:text-gray-300">
                <span>Service {service.number}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-gray-300 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                  aria-hidden="true"
                />
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default ServicesComponent;
