import rkFragranceFull from '../assets/rk-fragrance-mockup.webp';
import rkFragranceSmall from '../assets/rk-fragrance-mockup-1200.webp';
import restaurantSaasFull from '../assets/cafe-dashboard-mockup.webp';
import restaurantSaasSmall from '../assets/cafe-dashboard-mockup-1200.webp';
import crmFull from '../assets/autocore-crm-mockup.webp';
import crmSmall from '../assets/autocore-crm-mockup-1200.webp';
import dentalFull from '../assets/dental-website-mockup.webp';
import dentalSmall from '../assets/dental-website-mockup-1200.webp';

// Full-size (2400w) and card-size (1200w) WebP variants of each preview
const previewImage = (full, small, width, height) => ({
  image: full,
  imageSmall: small,
  imageSrcSet: `${small} 1200w, ${full} 2400w`,
  imageWidth: width,
  imageHeight: height,
});

const rkFragrancePreview = previewImage(rkFragranceFull, rkFragranceSmall, 2400, 1199);
const restaurantSaasPreview = previewImage(restaurantSaasFull, restaurantSaasSmall, 2400, 1182);
const crmPreview = previewImage(crmFull, crmSmall, 2400, 1199);
const dentalPreview = previewImage(dentalFull, dentalSmall, 2400, 1199);

export const projectsHeaderData = [
  {
    id: 'projects-header',
    label: 'SELECTED WORK',
    headingLead: 'Featured',
    headingItalic: 'Projects',
    subtitle:
      'Production websites, full-stack commerce applications, and SaaS interfaces engineered from concept to deployment.',
  },
];

export const projectsData = [
  {
    id: 'project-autocore-crm',
    index: '01',
    title: 'AutoCore Dealership CRM',
    subtitle: 'Lead Management Panel for Car Showrooms',
    category: 'CRM / SaaS Application',
    status: 'Completed',
    ...crmPreview,
    imageAlt: 'Preview screenshot of AutoCore CRM dashboard for car dealership lead management',
    shortDescription:
      'A simple CRM panel that replaced a dealership\'s Excel-based Facebook lead tracking with one-click status updates, follow-ups, and date-range sales reports.',
    detailedDescription:
      'A showroom client was collecting Facebook Ads leads in Excel and coloring rows by hand to track pending, follow-up, cancelled, visited, and purchased leads. It became unmanageable beyond 100 leads. I built AutoCore CRM so the whole sales workflow lives in one place: leads arrive from Facebook Ads, WhatsApp, the website, or manual entry, advisors update status in one click, and the owner checks real numbers for any date range. It is designed to be simple enough for a non-technical team member to use on day one.',
    techStack: ['React.js', 'Tailwind CSS', 'Supabase', 'React Router DOM', 'Lucide React', 'Vercel'],
    features: [
      'Live dashboard with total, today\'s, pending, cancelled, and purchased leads plus conversion rate',
      'One-click status updates across 7 stages with automatic color-coded badges',
      'Follow-up manager with Today, Overdue, Upcoming, and Completed views',
      'Custom date-range reports with source share (Facebook, WhatsApp, Website, Walk-in)',
      'Customer profiles with activity timeline, notes, and WhatsApp shortcut',
      'Integration-ready for WhatsApp Business and Meta Lead Ads with 20-minute SLA tracking',
    ],
    liveUrl: 'https://crm-panel-car.vercel.app/',
    githubUrl: null,
  },
  {
    id: 'project-restaurant-management',
    index: '02',
    title: 'Restaurant Management System',
    subtitle: 'Online Ordering, POS & Owner Dashboard',
    category: 'SaaS Application',
    status: 'Completed',
    ...restaurantSaasPreview,
    imageAlt: 'Preview screenshot of Restaurant Management System with POS and dashboard',
    shortDescription:
      'A complete restaurant system built in 4 days with AI assistance: direct online ordering, POS, table and inventory management, and sales reports.',
    detailedDescription:
      'Built to help restaurants run smoothly and depend less on third-party food ordering platforms. It includes a customer-facing ordering website, separate Owner and Manager dashboards, and a POS for dine-in, takeaway, and walk-in orders. The POS keeps working even when the internet is down, while online customer ordering requires a connection. The focus was on authentication, Row Level Security, database design, performance, and clean, maintainable code.',
    techStack: ['React.js', 'Tailwind CSS', 'Supabase', 'Role-Based Access', 'Row Level Security (RLS)', 'Vercel'],
    features: [
      'Customer-facing website for direct online food ordering',
      'POS for dine-in, takeaway, and walk-in orders with offline support',
      'Separate Owner and Manager dashboards with role-based access',
      'Table, menu, inventory, and stock management',
      'Thermal printer integration for printing orders',
      'Daily, weekly, and monthly sales and profit reports with order cancellation tracking and day closing',
    ],
    liveUrl: 'https://resturant-managment-system-kappa.vercel.app/',
    githubUrl: null,
  },
  {
    id: 'project-dental-website',
    index: '03',
    title: 'Dental Clinic Website',
    subtitle: 'Turning Social Presence into Patient Trust',
    category: 'Business Website',
    status: 'Completed',
    ...dentalPreview,
    imageAlt: 'Preview screenshot of Dental Clinic business website',
    shortDescription:
      'A clean, professional clinic website that gives patients one place to see treatments, results, reviews, doctors, offers, and appointment options.',
    detailedDescription:
      'The doctor already had a strong Instagram presence but no online home outside social media. A potential patient could not easily find services, results, reviews, pricing, or appointment details in one place. I designed the website around one goal: make it easier for patients to understand the clinic, build trust, and take the next step, with a mobile-first experience and easy appointment and WhatsApp contact options.',
    techStack: ['React.js', 'Tailwind CSS', 'Responsive Web Design', 'Vercel'],
    features: [
      'Clear services and treatments presentation',
      'Before and after results and patient reviews sections',
      'Doctors and team profiles with offers and pricing',
      'Easy appointment information and WhatsApp contact',
      'Clean, professional, mobile-friendly design',
    ],
    liveUrl: 'https://dentist-template-omega-three.vercel.app/',
    githubUrl: null,
  },
  {
    id: 'project-rk-fragrance',
    index: '04',
    title: 'RK Fragrance',
    subtitle: 'Full-Stack E-commerce Website with Admin Panel',
    category: 'E-commerce',
    status: 'Production',
    ...rkFragrancePreview,
    imageAlt: 'Preview screenshot of RK Fragrance full-stack e-commerce website',
    shortDescription:
      'A fast, simple perfume store with a complete admin panel, built to fix order mix-ups and lost sales from social media chats.',
    detailedDescription:
      'The owner\'s orders were coming through Facebook, Instagram, TikTok, and WhatsApp, causing order mix-ups, delayed replies, and lost sales. Before writing code, I studied how orders were being handled and planned the website around those problems. After the client chose from a few design directions, I built RK Fragrance with an Admin Panel for easier product and order management, optimized for speed, SEO, and simplicity.',
    techStack: ['React.js', 'Supabase', 'Cloudinary', 'Tailwind CSS', 'React Helmet Async', 'Vercel'],
    features: [
      'Responsive and simple storefront UI',
      'Admin panel for product and order management',
      'WebP image optimization, lazy loading, and component optimization for fast loading',
      'SEO with React Helmet Async, sitemap, and robots.txt',
      'Production deployment on Vercel with custom domain',
    ],
    liveUrl: 'https://rkfragranceofficial.com',
    githubUrl: null,
  },
];
