/** All site copy lives here so text changes never touch the templates. */

export const profile = {
  name: 'Chirag Prajapati',
  initials: 'CP',
  location: 'Ahmedabad, India',
  email: 'chiragprajapati8112000@gmail.com',
  phone: '+91 84870 01610',
  phoneHref: 'tel:+918487001610',
  linkedin: 'https://www.linkedin.com/in/chirag-prajapati1',
  github: 'https://github.com/chiragp81',
  medium: 'https://medium.com/@chirag-p',
  resume: 'resume.pdf',
  resumeFileName: 'Chirag_Prajapati_Resume.pdf',
  photo: 'images/chirag-480.webp',
};

export const hero = {
  status: 'Open to roles in Pune, Bengaluru, Hyderabad, Mumbai or remote',
  lines: ['Angular developer.', 'I build features'],
  accentLine: 'businesses run on.',
};

export interface Stat {
  prefix?: string;
  /** Number to count up to; omit for a fixed text value. */
  count?: number;
  from?: number;
  suffix?: string;
  text?: string;
  label: string;
}

export const stats: Stat[] = [
  { count: 4, suffix: '+', label: 'years building with Angular' },
  { count: 3, label: 'production products worked on' },
  { prefix: '14 → ', count: 21, from: 14, label: 'Angular versions kept current' },
  { text: '100s', label: 'of businesses use a widget I build for' },
];

export const marquee = ['Angular', 'TypeScript', 'RxJS', 'Signals', 'Angular Elements', 'Playwright', 'Stripe', 'NestJS', 'Tailwind CSS', 'Vite'];

export type ArtKind = 'card' | 'ticket' | 'grid' | 'stack';

export interface Project {
  label: string;
  title: string;
  paragraphs: { lead?: string; text: string }[];
  tech: string[];
  art: ArtKind;
}

export const projects: Project[] = [
  {
    label: 'Appointment-booking SaaS',
    title: 'Features for an embedded booking widget',
    paragraphs: [
      { text: 'The widget is an Angular custom element that hundreds of businesses place on their own websites.' },
      {
        lead: 'What I built.',
        text: 'Card payments, deposits and pay-by-invoice with Stripe; a group-events analytics dashboard; guest booking; and a Playwright end-to-end suite of a few hundred tests.',
      },
    ],
    tech: ['Angular', 'Angular Elements', 'Stripe.js', 'Chart.js', 'Playwright'],
    art: 'card',
  },
  {
    label: 'Everyticket',
    title: 'Ticketing for a museum',
    paragraphs: [
      {
        text: 'Contributed to the Angular and Tailwind frontend of a ticketing platform live at the Museum of Art & Photography, Bengaluru: UI components and parts of the booking flow.',
      },
    ],
    tech: ['Angular', 'Tailwind CSS', 'RxJS'],
    art: 'ticket',
  },
  {
    label: 'MIS web application',
    title: 'Real-time attendance',
    paragraphs: [
      {
        text: 'Built Angular features for a management information system, including an attendance view that stays in sync live through RxJS streams.',
      },
    ],
    tech: ['Angular', 'RxJS', 'REST APIs'],
    art: 'grid',
  },
  {
    label: 'Full-stack project',
    title: 'Angular + NestJS app',
    paragraphs: [
      {
        text: 'An in-house project built end to end: Angular frontend and a NestJS API on MongoDB, with JWT login, role-based access control and request validation.',
      },
    ],
    tech: ['Angular', 'NestJS', 'MongoDB', 'JWT'],
    art: 'stack',
  },
];

export const jobs = [
  {
    period: 'Jul 2022 – Present',
    title: 'Software Engineer',
    company: 'ViitorCloud Technologies · Ahmedabad',
    points: [
      {
        lead: 'Appointment-booking SaaS (Aug 2024 – present).',
        text: 'Features for the customer-facing booking widget, an Angular custom element, and the Angular admin dashboard.',
      },
      {
        lead: 'Everyticket (2023 – 2024).',
        text: 'Contributed to the Angular and Tailwind frontend of a ticketing platform live at the Museum of Art & Photography, Bengaluru.',
      },
      {
        lead: 'MIS web application (2022 – 2023).',
        text: 'Angular features including a real-time attendance system with RxJS.',
      },
    ],
  },
  {
    period: 'Jan 2022 – Jun 2022',
    title: 'Front End Developer, Intern',
    company: 'ViitorCloud Technologies · Ahmedabad',
    points: [{ lead: '', text: 'Responsive UI components in Angular, HTML, CSS and JavaScript, integrated with REST APIs.' }],
  },
];

export const skillGroups = [
  {
    title: 'Angular & Frontend',
    items: ['Angular', 'TypeScript', 'RxJS', 'Signals', 'Angular Elements', 'Reactive Forms', 'Angular Material', 'Tailwind CSS', 'SCSS'],
  },
  { title: 'Testing & Quality', items: ['Playwright', 'Jasmine/Karma', 'Performance', 'XSS-safe sanitisation', 'Code review'] },
  { title: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'MongoDB', 'REST', 'Webhooks', 'JWT'] },
  { title: 'Payments & Tools', items: ['Stripe', 'bexio', 'Chart.js', 'Vite', 'Git', 'Figma'] },
];
