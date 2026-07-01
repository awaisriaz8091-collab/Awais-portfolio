import {
  Bug,
  Search,
  Code2,
  MonitorCheck,
  Repeat,
  FileText,
  Wrench,
  Users,
  type LucideIcon,
} from 'lucide-react';

export const PROFILE = {
  name: 'Awais Riaz',
  role: 'SQA Engineer',
  tagline: 'Quality-driven engineer ensuring reliable software through rigorous testing.',
  email: 'awaisriaz.sqa@gmail.com',
  location: 'Lahore, Pakistan',
  linkedin: 'https://www.linkedin.com/in/awais-riaz-sqa',
  github: 'https://github.com/',
  photo: '/assets/images/ChatGPT_Image_Jun_27,_2026,_06_32_31_PM.png',
  resume: '/assets/documents/Awais_resume_(1).pdf',
  summary:
    'SQA Engineer with 1+ year of hands-on experience in manual testing, API testing, and regression testing. Skilled in writing and executing comprehensive test cases, identifying defects early, and collaborating with developers to deliver high-quality software. Passionate about product quality, user experience, and continuous learning in modern testing practices.',
};

export const ABOUT = {
  summary: PROFILE.summary,
  education: [
    {
      degree: 'Bachelor of Computer Science (BSCS)',
      institution: 'University of the Punjab, Lahore',
      period: '2021 — 2025',
    },
  ],
  journey: [
    {
      year: '2024',
      title: 'Started QA Career',
      description:
        'Began professional journey as a Software Quality Assurance Engineer, focusing on manual testing and test case design.',
    },
    {
      year: '2024',
      title: 'Expanded into API Testing',
      description:
        'Gained hands-on experience with Postman and REST API testing, validating endpoints, status codes, and response payloads.',
    },
    {
      year: '2025',
      title: 'Automation & Modern Tools',
      description:
        'Exploring Playwright and automation frameworks to broaden testing capabilities and improve regression coverage.',
    },
  ],
  learning:
    'Currently learning Playwright for end-to-end automation and deepening knowledge of CI/CD integration for automated test pipelines.',
};

export interface Experience {
  company: string;
  role: string;
  duration: string;
  location: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
}

export const EXPERIENCES: Experience[] = [
  {
    company: 'Devsinc',
    role: 'Software Quality Assurance Engineer',
    duration: 'Jul 2024 — Present',
    location: 'Lahore, Pakistan',
    responsibilities: [
      'Perform manual functional, regression, and smoke testing across web and mobile applications.',
      'Write, review, and execute detailed test cases based on product requirements and user stories.',
      'Conduct API testing using Postman to validate REST endpoints, status codes, and response schemas.',
      'Log, track, and verify defects in Jira, collaborating closely with developers for timely resolution.',
      'Participate in sprint planning, grooming, and daily stand-ups within an Agile workflow.',
    ],
    achievements: [
      'Identified and reported 200+ defects across multiple releases, improving overall product stability.',
      'Reduced production-escaping defects by maintaining rigorous regression test cycles.',
      'Contributed to faster release cycles through organized test execution and clear bug documentation.',
    ],
    technologies: ['Manual Testing', 'Postman', 'Jira', 'API Testing', 'Regression Testing', 'Agile'],
  },
];

export interface Project {
  name: string;
  category: string;
  overview: string;
  testingScope: string[];
  responsibilities: string[];
  challenges: string[];
  tools: string[];
  results: string[];
}

export const PROJECTS: Project[] = [
  {
    name: 'E-Commerce Web Platform',
    category: 'Web Application Testing',
    overview:
      'A full-featured e-commerce platform with product catalog, cart, checkout, and user account management. Tested end-to-end user flows to ensure a seamless shopping experience.',
    testingScope: [
      'Functional testing of product search, filtering, and cart operations',
      'Checkout flow validation including payment and order confirmation',
      'Regression testing across new feature releases',
      'Cross-browser and responsive UI testing',
    ],
    responsibilities: [
      'Authored 150+ test cases covering critical user journeys',
      'Performed API testing for product, cart, and order endpoints using Postman',
      'Logged and tracked defects in Jira with detailed reproduction steps',
    ],
    challenges: [
      'Handling dynamic content and asynchronous loading during UI testing',
      'Validating complex discount and coupon logic across checkout scenarios',
    ],
    tools: ['Postman', 'Jira', 'Chrome DevTools', 'TestRail'],
    results: [
      'Improved checkout reliability by catching edge-case defects pre-release',
      'Reduced post-release hotfixes through thorough regression coverage',
    ],
  },
  {
    name: 'Healthcare Appointment System',
    category: 'Web & API Testing',
    overview:
      'A healthcare scheduling platform enabling patients to book, reschedule, and cancel appointments with doctors. Required careful validation of time slots, notifications, and role-based access.',
    testingScope: [
      'Appointment booking, rescheduling, and cancellation flows',
      'Role-based access testing for patient, doctor, and admin accounts',
      'API testing for appointment, availability, and notification endpoints',
      'Validation of email and in-app notification triggers',
    ],
    responsibilities: [
      'Designed and executed test cases for booking and availability logic',
      'Tested REST APIs in Postman, validating status codes and response payloads',
      'Reported defects with clear steps, expected vs. actual results, and severity',
    ],
    challenges: [
      'Testing timezone-sensitive scheduling logic across user roles',
      'Verifying notification delivery under varying network conditions',
    ],
    tools: ['Postman', 'Jira', 'REST APIs', 'Browser DevTools'],
    results: [
      'Ensured accurate appointment scheduling with zero critical defects in production',
      'Improved confidence in release quality through structured regression cycles',
    ],
  },
  {
    name: 'Internal Admin Dashboard',
    category: 'Web Application Testing',
    overview:
      'An internal admin dashboard for managing users, content, and platform configuration. Tested CRUD operations, permissions, and data integrity across modules.',
    testingScope: [
      'CRUD operations for user and content management modules',
      'Permission and role-based access validation',
      'Data integrity testing for form submissions and imports',
      'UI and usability testing across dashboard screens',
    ],
    responsibilities: [
      'Created and executed test cases for each admin module',
      'Performed API testing for admin endpoints using Postman',
      'Collaborated with developers to reproduce and resolve complex issues',
    ],
    challenges: [
      'Testing interdependent modules where changes in one affected others',
      'Validating bulk data import and error handling scenarios',
    ],
    tools: ['Postman', 'Jira', 'Chrome DevTools', 'Spreadsheet'],
    results: [
      'Identified permission-related defects before release, improving security',
      'Streamlined admin workflows by surfacing usability issues early',
    ],
  },
];

export interface SkillGroup {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Manual Testing',
    icon: Search,
    skills: ['Functional Testing', 'Smoke Testing', 'Sanity Testing', 'Exploratory Testing'],
  },
  {
    title: 'API Testing',
    icon: Code2,
    skills: ['REST APIs', 'Postman', 'Status Codes', 'Response Validation'],
  },
  {
    title: 'Automation',
    icon: Bug,
    skills: ['Playwright (Learning)', 'Test Scripts', 'Selectors', 'Assertions'],
  },
  {
    title: 'UI Testing',
    icon: MonitorCheck,
    skills: ['Cross-Browser Testing', 'Responsive Testing', 'Form Validation', 'Usability'],
  },
  {
    title: 'Regression Testing',
    icon: Repeat,
    skills: ['Regression Cycles', 'Impact Analysis', 'Re-testing', 'Release Validation'],
  },
  {
    title: 'Bug Reporting',
    icon: FileText,
    skills: ['Defect Logging', 'Jira', 'Reproduction Steps', 'Severity & Priority'],
  },
  {
    title: 'Tools',
    icon: Wrench,
    skills: ['Postman', 'Jira', 'Chrome DevTools', 'TestRail'],
  },
  {
    title: 'Soft Skills',
    icon: Users,
    skills: ['Attention to Detail', 'Communication', 'Collaboration', 'Problem Solving'],
  },
];

export const TOOLS = [
  { name: 'Postman', category: 'API Testing' },
  { name: 'Jira', category: 'Bug Tracking' },
  { name: 'Chrome DevTools', category: 'Debugging' },
  { name: 'TestRail', category: 'Test Management' },
  { name: 'REST APIs', category: 'API Testing' },
  { name: 'Agile / Scrum', category: 'Methodology' },
];

export const PROCESS_STEPS = [
  {
    title: 'Requirement Analysis',
    description: 'Review requirements and user stories to understand expected behavior and identify testable conditions.',
  },
  {
    title: 'Test Planning',
    description: 'Define scope, strategy, resources, and timelines for the testing effort.',
  },
  {
    title: 'Test Case Design',
    description: 'Write clear, reusable test cases covering positive, negative, and edge-case scenarios.',
  },
  {
    title: 'Test Execution',
    description: 'Execute test cases across modules, documenting actual results and capturing defects.',
  },
  {
    title: 'Bug Reporting',
    description: 'Log defects in Jira with detailed steps, expected vs. actual results, and severity.',
  },
  {
    title: 'Regression Testing',
    description: 'Re-run critical test cases after fixes to ensure no new issues are introduced.',
  },
  {
    title: 'Release',
    description: 'Confirm release readiness through final validation and sign-off.',
  },
];
