import type { Award, Certification, Education, Profile, Project, Role, SkillGroup } from './models';

/**
 * Single source of truth for the site's content.
 * Keep in sync with resume/resume.html when experience or projects change.
 */

export const PROFILE: Profile = {
  name: 'Mohammed Shekeeb K',
  headline: 'Full Stack Developer',
  stacks: ['MEAN', 'MERN', 'NestJS', 'Next.js', 'React Native'],
  location: 'Kochi, Kerala, India',
  email: 'shekeebmohammed10@gmail.com',
  phone: '+91 8714535257',
  photo: 'images/profile.webp',
  resumeUrl: 'files/Mohammed-Shekeeb-K-Resume.pdf',
  githubUrl: 'https://github.com/Shekeeb',
  summary:
    '2+ years building web, mobile and desktop applications with Angular, React, NestJS, Node.js and ' +
    'MongoDB — from responsive interfaces to REST APIs and system integrations.',
  about: [
    'I build production applications end to end — responsive interfaces in Angular and React, REST APIs in ' +
      'NestJS and Express, and data models in MongoDB and PostgreSQL. My work covers authentication, payment ' +
      'integration, real-time features and third-party system integrations.',
    'At Inno8ive I work across the Angular + NestJS stack and on an Electron desktop application that keeps ' +
      'business data in sync with TallyPrime. Previously I shipped MERN and React Native applications at ' +
      'Acqodis Technologies.',
  ],
  domains: ['Business software', 'E-commerce', 'Logistics', 'Healthcare', 'Food delivery'],
  links: [
    { label: 'GitHub', href: 'https://github.com/Shekeeb', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shekeeb', icon: 'linkedin' },
    { label: 'Email', href: 'mailto:shekeebmohammed10@gmail.com', icon: 'mail' },
  ],
};

export const EXPERIENCE: readonly Role[] = [
  {
    company: 'Inno8ive',
    title: 'Full Stack Developer',
    location: 'Kochi, Kerala',
    start: '2026-05',
    highlights: [
      'Develop and maintain full-stack features using Angular, TypeScript, NestJS and MongoDB.',
      'Build REST APIs and backend business logic for invoicing and compliance modules, documented with Swagger.',
      'Develop an Electron + Angular desktop app for two-way data sync with TallyPrime through its XML API.',
      'Sync ledgers, customers, invoices, credit notes and payments with multi-currency support and auto-updates.',
      'Write backend unit tests with Jest and frontend tests with Jasmine and Karma.',
      'Work with Docker and CI/CD workflows for builds and deployments to staging and production.',
    ],
    stack: ['Angular', 'TypeScript', 'NestJS', 'MongoDB', 'Electron', 'Jest', 'Docker', 'Swagger'],
  },
  {
    company: 'Acqodis Technologies',
    title: 'Junior Software Engineer',
    location: 'Kochi, Kerala',
    start: '2024-12',
    end: '2026-03',
    highlights: [
      'Designed and developed full-stack applications using React, Node.js, Express and MongoDB.',
      'Developed reusable React components, responsive user interfaces and RESTful APIs.',
      'Handled database design and query optimization using MongoDB and PostgreSQL.',
      'Integrated AWS S3 for file storage on applications hosted on AWS EC2.',
      'Contributed to React Native mobile application development and backend API integration.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'AWS', 'React Native'],
  },
  {
    company: 'Zoople Technologies',
    title: 'MERN Stack Developer Trainee',
    location: 'Kochi, Kerala',
    start: '2024-06',
    end: '2024-10',
    highlights: [
      'Built multiple web projects using HTML, CSS, React, Node.js, Express and MongoDB.',
      'Developed responsive user interfaces and integrated them with backend APIs.',
      'Recognized as a top performer and awarded a Certificate of Excellence.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
  },
];

export const PROJECTS: readonly Project[] = [
  {
    name: 'SwiftBox',
    summary: 'Multi-city courier platform with live tracking.',
    highlights: [
      'Package booking and delivery management across multiple cities.',
      'Live GPS tracking and real-time customer–driver chat using Socket.io.',
      'Smart driver assignment using MongoDB geospatial queries.',
      'Interactive maps with Leaflet.js and OpenStreetMap; email and push notifications.',
    ],
    stack: [
      'Next.js 14',
      'TypeScript',
      'MongoDB',
      'Socket.io',
      'NextAuth.js',
      'Leaflet.js',
      'Tailwind CSS',
    ],
    liveUrl: 'https://swiftbox-murex.vercel.app',
    sourceUrl: 'https://github.com/Shekeeb/swiftbox',
  },
  {
    name: 'Nike Store',
    summary: 'Full-stack e-commerce application.',
    highlights: [
      'Product browsing and cart management.',
      'User authentication using JWT.',
      'Stripe payment integration.',
      'Backend APIs for product and order management.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'Tailwind CSS'],
    sourceUrl: 'https://github.com/Shekeeb/Nike',
  },
  {
    name: 'Xpense',
    summary: 'Cross-platform expense tracking mobile app.',
    highlights: [
      'Track income and expenses on Android and iOS.',
      'Firebase Authentication and Firestore for user data.',
      'Profile image uploads using Cloudinary.',
      'Charts and statistics to visualize financial activity.',
    ],
    stack: ['React Native', 'TypeScript', 'Expo', 'Firebase', 'Cloudinary'],
    sourceUrl: 'https://github.com/Shekeeb/Xpense',
  },
  {
    name: 'Shopify Countdown Timer',
    summary: 'Shopify app for configurable sale countdown timers.',
    highlights: [
      'Merchant admin built with React and Shopify Polaris.',
      'Express + MongoDB backend using the Shopify Admin API.',
      'Storefront timer widget delivered as a theme app extension.',
    ],
    stack: ['React', 'Polaris', 'Express', 'MongoDB', 'Shopify API', 'Liquid'],
    sourceUrl: 'https://github.com/Shekeeb/countdown-timer-shopify-app-helixo',
  },
  {
    name: 'EatZilla',
    summary: 'Food delivery application.',
    highlights: [
      'Responsive ordering interfaces integrated with backend APIs.',
      'Order-related features and Stripe payment integration.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
    liveUrl: 'https://eatzilla-frontend.onrender.com/',
    sourceUrl: 'https://github.com/Shekeeb/EatZilla',
  },
  {
    name: 'MediConnect',
    summary: 'Hospital management application.',
    highlights: [
      'Patient appointment booking.',
      'Admin panel for doctor management.',
      'Appointment approval and rejection workflows.',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Bootstrap'],
    sourceUrl: 'https://github.com/Shekeeb/Medi-Connect',
  },
];

export const SKILLS: readonly SkillGroup[] = [
  { name: 'Languages', skills: ['JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'SCSS', 'SQL'] },
  {
    name: 'Frontend',
    skills: ['Angular', 'React', 'Next.js', 'RxJS', 'PrimeNG', 'Tailwind CSS', 'Bootstrap'],
  },
  { name: 'Backend', skills: ['Node.js', 'NestJS', 'Express', 'REST APIs', 'Socket.io', 'JWT'] },
  { name: 'Mobile & Desktop', skills: ['React Native', 'Expo', 'Electron'] },
  { name: 'Databases', skills: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase Firestore', 'Redis'] },
  { name: 'Testing', skills: ['Jest', 'Jasmine', 'Karma', 'Postman'] },
  {
    name: 'DevOps & Tools',
    skills: ['Docker', 'CI/CD', 'Git', 'GitHub', 'Swagger', 'Jira', 'Confluence', 'AWS S3/EC2'],
  },
  {
    name: 'Integrations',
    skills: ['TallyPrime (XML API)', 'Stripe', 'Cloudinary', 'Shopify API', 'Leaflet.js'],
  },
];

export const EDUCATION: readonly Education[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Federal Institute of Science and Technology (FISAT), Angamaly',
    period: '2022 – 2024',
    grade: 'CGPA 8.08',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'GEMS Arts and Science College, Malappuram',
    period: '2019 – 2022',
    grade: 'CGPA 7.58',
  },
];

export const AWARDS: readonly Award[] = [
  {
    name: 'Certificate of Excellence',
    issuer: 'Zoople Technologies',
    detail: 'Top performer, MERN Stack training',
  },
];

export const CERTIFICATIONS: readonly Certification[] = [
  { name: 'MERN Stack Development', issuer: 'Zoople Technologies', date: 'Oct 2024' },
  {
    name: 'MERN Stack Application Development',
    issuer: 'Logix Space Technologies',
    date: 'Feb 2024',
  },
  { name: 'Cloud Computing', issuer: 'NPTEL', date: 'Nov 2023' },
  { name: 'Database Management System', issuer: 'NPTEL', date: 'Oct 2023' },
  { name: 'React – The Complete Developer Course', issuer: 'Udemy', date: 'Jan 2023' },
  {
    name: 'Full Stack Development with React and Drupal',
    issuer: 'University of Calicut',
    date: 'Jan 2022',
  },
];

/** EmailJS browser keys are public by design; restrict allowed origins in the EmailJS dashboard. */
export const EMAILJS = {
  endpoint: 'https://api.emailjs.com/api/v1.0/email/send',
  serviceId: 'service_jg0xghe',
  templateId: 'template_yow9xna',
  publicKey: '_v7TujphcFvutv-_w',
} as const;
