import heroPortrait from '../HomrComponents/hero-portrait.webp';

export const homeHeroData = [
  {
    id: 'hero-primary',
    name: 'Muhammad Haroon',
    firstName: 'Muhammad',
    lastName: 'Haroon',
    role: 'Full Stack Developer',
    location: 'Hyderabad, Sindh, Pakistan',
    description:
      'I help businesses get online, save time and win more customers with fast, reliable websites and web apps.',
    portrait: heroPortrait,
    portraitWidth: 900,
    portraitHeight: 600,
    portraitAlt: 'Monochrome studio portrait of Muhammad Haroon, Full Stack Developer',
    primaryCta: {
      label: 'Explore My Work',
      targetId: 'projects',
    },
    secondaryCta: {
      label: 'Download CV',
      href: '/Muhammad-Haroon-CV.pdf', // PDF ko public/ folder mein isi naam se rakho
    },
  },
];

export const homeStatsData = [
  {
    id: 'stat-experience',
    value: '1.5+',
    label: 'Years of Hands-on Experience',
    index: '01',
  },
  {
    id: 'stat-projects',
    value: '4',
    label: 'Featured Projects',
    index: '02',
  },
  {
    id: 'stat-delivery',
    value: 'End-to-End',
    label: 'Development & Deployment',
    index: '03',
  },
  {
    id: 'stat-ownership',
    value: 'Full Ownership',
    label: 'From UI to Production',
    index: '04',
  },
];