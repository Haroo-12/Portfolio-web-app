import { lazy } from 'react';

// Below-the-fold sections are split out of the main bundle and fetched together,
// so they mount in one pass and GSAP ScrollTrigger measures the final layout.
let sectionsPromise = null;

export const loadSections = () => {
  if (!sectionsPromise) {
    sectionsPromise = Promise.all([
      import('../AboutComponents/AboutComponent'),
      import('../ProjectComponents/ProjectComponent'),
      import('../ServicesComponents/ServicesComponent'),
      import('../SkillsComponents/SkillsComponent'),
      import('../ContactComponents/ContactComponent'),
    ])
      .then(([about, project, services, skills, contact]) => ({
        About: about.default,
        Project: project.default,
        Services: services.default,
        Skills: skills.default,
        Contact: contact.default,
      }))
      .catch((error) => {
        sectionsPromise = null;
        throw error;
      });
  }
  return sectionsPromise;
};

const lazySection = (key) => lazy(() => loadSections().then((sections) => ({ default: sections[key] })));

export const LazyAboutComponent = lazySection('About');
export const LazyProjectComponent = lazySection('Project');
export const LazyServicesComponent = lazySection('Services');
export const LazySkillsComponent = lazySection('Skills');
export const LazyContactComponent = lazySection('Contact');
