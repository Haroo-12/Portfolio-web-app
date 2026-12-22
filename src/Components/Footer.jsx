import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { NAV_SECTIONS } from '../Context/navSections';
import { usePortfolioActions } from '../Context/PortfolioContext';
import { contactSocialLinks } from '../ArraysOfAllPages/Contact';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';

const Footer = () => {
  const { scrollToSection, scrollToTop } = usePortfolioActions();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => scrollToSection(sectionId), 80);
    } else {
      scrollToSection(sectionId);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-obsidian text-gray-400">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Identity */}
          <div>
            <p className="font-sans text-xl font-bold tracking-tight text-white">
              Muhammad <span className="font-medium text-gray-300">Haroon</span>
            </p>
            <p className="mt-1 text-sm text-gray-400">
              Frontend Engineer — Hyderabad, Sindh, Pakistan
            </p>
          </div>

          {/* Quick Navigation Links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              {NAV_SECTIONS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className="text-gray-400 transition-colors duration-200 hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials & Back to top */}
          <div className="flex items-center gap-3">
            {contactSocialLinks.map((social) => {
              const Icon = social.iconName === 'Linkedin' ? LinkedInIcon : GitHubIcon;
              return (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} profile (opens in new tab)`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-charcoal text-gray-300 transition-all duration-200 hover:border-white/40 hover:text-white"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              );
            })}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-1 inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-charcoal px-3.5 py-2 text-xs font-medium uppercase tracking-wider text-gray-300 transition-all duration-200 hover:border-white/40 hover:text-white"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5 text-white" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} Muhammad Haroon. All rights reserved.</p>
          <p>Designed &amp; engineered with React, Tailwind CSS, and GSAP.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
