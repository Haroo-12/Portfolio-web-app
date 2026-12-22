export const contactHeaderData = [
  {
    id: 'contact-header',
    label: 'CONTACT',
    headingLead: "Let's Build Something",
    headingItalic: 'Together.',
    description:
      'Have a web application, business website, or e-commerce platform in mind? Feel free to reach out via LinkedIn, GitHub, or the inquiry form.',
    location: 'Hyderabad, Sindh, Pakistan',
    identity: 'Muhammad Haroon — Frontend Engineer',
  },
];

export const contactDetailsList = [
  {
    id: 'detail-location',
    label: 'Location',
    value: 'Hyderabad, Sindh, Pakistan',
    iconName: 'MapPin',
  },
  {
    id: 'detail-role',
    label: 'Role',
    value: 'Frontend Engineer (1.5+ Years Experience)',
    iconName: 'Briefcase',
  },
];

export const contactSocialLinks = [
  {
    id: 'social-linkedin',
    name: 'LinkedIn',
    handle: 'muhammad-haroon',
    url: 'https://www.linkedin.com/in/muhammad-haroon-b7014a399/',
    iconName: 'Linkedin',
  },
  {
    id: 'social-github',
    name: 'GitHub',
    handle: 'Haroo-12',
    url: 'https://github.com/Haroo-12',
    iconName: 'Github',
  },
];

export const contactFormFields = [
  {
    id: 'fullName',
    name: 'fullName',
    label: 'Full Name',
    type: 'text',
    placeholder: 'Your full name',
    required: true,
    autoComplete: 'name',
  },
  {
    id: 'email',
    name: 'email',
    label: 'Email Address',
    type: 'email',
    placeholder: 'you@example.com',
    required: true,
    autoComplete: 'email',
  },
  {
    id: 'subject',
    name: 'subject',
    label: 'Subject',
    type: 'text',
    placeholder: 'Project inquiry, freelance work, or collaboration',
    required: true,
    autoComplete: 'off',
  },
  {
    id: 'message',
    name: 'message',
    label: 'Message',
    type: 'textarea',
    placeholder: 'Tell me a bit about your project, goals, or timeline...',
    required: true,
    rows: 5,
  },
];
