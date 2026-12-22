import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { NAV_SECTIONS } from './navSections';

const PortfolioContext = createContext(null);
// Stable callbacks only, so action-only consumers skip re-renders on scroll/state changes
const PortfolioActionsContext = createContext(null);

export const PortfolioProvider = ({ children }) => {
  const location = useLocation();
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openProjectModal = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const closeProjectModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  const scrollToSection = useCallback((sectionId) => {
    setIsMobileMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (!target) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const navbarOffset = 96;
    const elementTop = target.getBoundingClientRect().top + window.scrollY;
    const targetPosition = Math.max(0, elementTop - navbarOffset);

    window.scrollTo({
      top: targetPosition,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    setActiveSection(sectionId);
  }, []);

  const scrollToTop = useCallback(() => {
    setIsMobileMenuOpen(false);
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
    setActiveSection('home');
  }, []);

  // Track the currently visible section on scroll
  useEffect(() => {
    const sectionIds = NAV_SECTIONS.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  const actions = useMemo(
    () => ({
      setActiveSection,
      openProjectModal,
      closeProjectModal,
      toggleMobileMenu,
      closeMobileMenu,
      scrollToSection,
      scrollToTop,
    }),
    [openProjectModal, closeProjectModal, toggleMobileMenu, closeMobileMenu, scrollToSection, scrollToTop]
  );

  const value = useMemo(
    () => ({ ...actions, activeSection, selectedProject, isMobileMenuOpen }),
    [actions, activeSection, selectedProject, isMobileMenuOpen]
  );

  return (
    <PortfolioActionsContext.Provider value={actions}>
      <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
    </PortfolioActionsContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};

// eslint-disable-next-line react-refresh/only-export-components
export const usePortfolioActions = () => {
  const context = useContext(PortfolioActionsContext);
  if (!context) {
    throw new Error('usePortfolioActions must be used within a PortfolioProvider');
  }
  return context;
};
