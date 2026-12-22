import React, { useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { NAV_SECTIONS } from '../Context/navSections';
import { usePortfolio } from '../Context/PortfolioContext';
import { GitHubIcon, LinkedInIcon } from '../Components/SocialIcons';
import { contactSocialLinks } from '../ArraysOfAllPages/Contact';

const socialBtn =
  'inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 backdrop-blur-md transition-all duration-300 hover:-translate-y-[3px] hover:border-white/30 hover:text-white hover:shadow-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70';

const NAV_SOCIAL_LINKS = [...contactSocialLinks].sort((a, b) =>
  a.iconName === 'Github' ? -1 : b.iconName === 'Github' ? 1 : 0
);

const NavSocials = () =>
  NAV_SOCIAL_LINKS.map((social) => {
    const Icon = social.iconName === 'Linkedin' ? LinkedInIcon : GitHubIcon;
    return (
      <a
        key={social.id}
        href={social.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${social.name} profile`}
        className={socialBtn}
      >
        <Icon className="h-4 w-4" />
      </a>
    );
  });

const Navbar = () => {
  const { activeSection, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu, scrollToSection } = usePortfolio();
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (sectionId) => {
    closeMobileMenu();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => scrollToSection(sectionId), 80);
    } else {
      scrollToSection(sectionId);
    }
  };

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') closeMobileMenu();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen, closeMobileMenu]);

  return (
    <header className="pointer-events-none sticky top-4 z-40 w-full px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto mx-auto w-full max-w-6xl rounded-2xl border border-white/10 bg-charcoal/85 shadow-nav backdrop-blur-md transition-colors duration-300 lg:w-[88%]"
      >
        <div className="flex items-center justify-between px-5 py-3 sm:px-7">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="group flex items-center gap-2.5 rounded-md px-1 text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            aria-label="Muhammad Haroon - Go to top"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-tile font-sans text-sm font-bold text-white transition-transform duration-300 group-hover:scale-105">
              MH
            </span>
            <span className="font-sans text-base font-bold tracking-tight whitespace-nowrap text-white sm:text-lg">
              Muhammad <span className="font-medium text-gray-300">Haroon</span>
            </span>
          </a>

          {/* Desktop */}
          <div className="hidden items-center gap-1 lg:flex lg:gap-2">
            <ul className="flex items-center gap-1 lg:gap-1.5">
              {NAV_SECTIONS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`relative whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors duration-200 xl:px-3 ${
                        isActive ? 'text-white' : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute inset-x-2.5 -bottom-0.5 h-[1.5px] origin-left rounded-full bg-white transition-transform duration-300 xl:inset-x-3 ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* GitHub + LinkedIn sit beside Let's Talk; hidden below lg, shown in the mobile/tablet menu */}
            <div className="ml-2 hidden items-center gap-2 lg:flex">
              <NavSocials />
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('contact');
              }}
              className="ml-2 inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-xl bg-gradient-to-r from-gray-200 to-gray-400 px-4 py-2 text-sm font-semibold text-obsidian shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:from-white hover:to-gray-300"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4 text-obsidian" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile / Tablet toggle */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-raised p-2 text-gray-200 transition-colors hover:border-white/40 hover:text-white lg:hidden"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile / Tablet drawer */}
        {isMobileMenuOpen && (
          <div id="mobile-navigation-menu" className="border-t border-white/10 px-5 pb-5 pt-3 lg:hidden">
            <ul className="flex flex-col gap-1">
              {NAV_SECTIONS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-white/15 bg-selected text-white'
                          : 'text-gray-400 hover:bg-raised hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-3 flex items-center gap-2">
              <NavSocials />
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('contact');
                }}
                className="ml-1 flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gray-300 to-gray-400 px-4 py-2 text-sm font-semibold text-obsidian transition-all hover:from-ivory hover:to-gray-300"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight className="h-4 w-4 text-obsidian" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;