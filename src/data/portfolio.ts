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
  linkedin: 'https://www.linkedin.com/in/awais-riaz-281117229?utm_source=share_via&utm_content=profile&utm_medium=member_android',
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
      institution: 'National College Of Business Adminstration & Economics (NCBA&E), Lahore',
      period: 'Oct 2020 — Feb 2025',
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
    company: 'Evolverstech',
    role: 'SQA Engineer',
    duration: 'Dec 2025 — May 2026',
    location: 'Lahore, Pakistan',
    responsibilities: [
      'Designed and executed 80–100 test cases across multiple web applications.',
      'Performed manual functional, regression, smoke, and UI testing.',
      'Validated complex end-to-end workflows and third-party integrations.',
      'Reported and tracked defects using Trello while collaborating closely with developers.',
      'Ensured application quality before production releases through structured testing.',
    ],
    achievements: [
      'Identified and reported 50+ defects per release cycle.',
      'Improved application stability through comprehensive regression testing.',
      'Contributed to smoother release cycles by validating critical workflows.',
    ],
    technologies: [
      'Manual Testing',
      'Regression Testing',
      'UI Testing',
      'Trello',
      'API Testing',
      'End-to-End Testing',
    ],
  },

  {
    company: 'Horizam-tech',
    role: 'Jr. SQA Engineer',
    duration: 'Mar 2025 — Nov 2025',
    location: 'Lahore, Pakistan',
    responsibilities: [
      'Conducted manual testing across web and mobile applications (iOS & Android).',
      'Designed and executed 70+ functional and regression test cases.',
      'Performed smoke, sanity, and regression testing after every build.',
      'Worked closely with cross-functional teams to resolve software defects.',
      'Participated in requirement analysis and early defect identification.',
    ],
    achievements: [
      'Maintained consistent product quality across multiple releases.',
      'Improved testing efficiency through structured test execution.',
      'Helped reduce production defects with early-stage testing.',
    ],
    technologies: [
      'Manual Testing',
      'Regression Testing',
      'Smoke Testing',
      'Sanity Testing',
      'Postman',
      'Jira',
      'Mobile Testing',
    ],
  },

  {
    company: 'Service Providers.pk',
    role: 'SQA Intern',
    duration: 'Dec 2024 — Feb 2025',
    location: 'Lahore, Pakistan',
    responsibilities: [
      'Performed manual testing on ERP modules including attendance, client management, and guard management.',
      'Designed and executed functional and regression test cases.',
      'Reported software defects and verified fixes.',
      'Worked with the QA team to improve system quality before releases.',
    ],
    achievements: [
      'Tested 15+ ERP modules successfully.',
      'Designed and executed 20+ test cases.',
      'Contributed to improved ERP system stability through continuous testing.',
    ],
    technologies: [
      'Manual Testing',
      'ERP Testing',
      'Regression Testing',
      'Bug Reporting',
      'Postman',
    ],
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
  name: 'Travel Booking Platform (Netherlands-Based)',
  category: 'Web Application & API Testing',
  overview:
    'An international travel booking platform serving European markets. The platform allows users to search, book, and manage hotels, flights, and transport services while integrating with multiple third-party providers.',
  testingScope: [
    'End-to-end hotel, flight, and transport booking workflows',
    'Third-party API integration validation',
    'Booking lifecycle and payment validation',
    'Regression and exploratory testing',
    'Cross-browser functional testing',
  ],
  responsibilities: [
    'Executed end-to-end manual testing across complete booking workflows.',
    'Validated third-party API integrations using Postman.',
    'Designed and executed functional and regression test cases.',
    'Reported and tracked defects in collaboration with developers.',
    'Verified bug fixes before production releases.',
  ],
  challenges: [
    'Testing multiple third-party service integrations.',
    'Validating booking consistency across different providers.',
    'Ensuring pricing and booking accuracy throughout the booking lifecycle.',
  ],
  tools: [
    'Postman',
    'Manual Testing',
    'API Testing',
    'Browser DevTools',
    'Bug Reporting',
  ],
  results: [
    'Identified critical pre-production defects before release.',
    'Improved booking reliability and customer experience.',
    'Validated seamless integration between external travel services.',
  ],
},

{
  name: 'ERP – Security Guard Management System',
  category: 'ERP Web Application Testing',
  overview:
    'An ERP solution designed to manage security guard operations including attendance, client management, leave policies, role-based access, and operational workflows.',
  testingScope: [
    'Guard Management',
    'Attendance Management',
    'Client Management',
    'Leave Management',
    'Role-based Access Control',
    'Regression Testing',
    'Functional Testing',
  ],
  responsibilities: [
    'Tested more than 15 ERP modules.',
    'Prepared and executed functional and regression test cases.',
    'Validated business workflows and user permissions.',
    'Reported bugs and verified fixes after deployment.',
    'Collaborated with developers during defect resolution.',
  ],
  challenges: [
    'Testing interconnected ERP modules.',
    'Validating role-based permissions across multiple users.',
    'Maintaining data consistency throughout the system.',
  ],
  tools: [
    'Manual Testing',
    'Postman',
    'Bug Reporting',
    'Regression Testing',
    'Browser DevTools',
  ],
  results: [
    'Improved ERP system stability before production.',
    'Reduced production defects through comprehensive regression testing.',
    'Ensured reliable business workflow execution.',
  ],
},
{
  name: 'Ride Booking Mobile App (Limo 911)',
  category: 'Mobile Application Testing (iOS & Android)',
  overview:
    'Limo 911 is a ride-booking mobile application that enables users to book rides, select vehicles, manage trips, and track bookings across iOS and Android platforms.',
  testingScope: [
    'Ride booking workflows',
    'Vehicle selection',
    'Trip management',
    'UI/UX validation',
    'Functional Testing',
    'Regression Testing',
    'Cross-device Testing',
  ],
  responsibilities: [
    'Performed manual testing on both Android and iOS applications.',
    'Executed functional, UI, and usability testing.',
    'Validated ride booking and vehicle selection workflows.',
    'Reported defects with detailed reproduction steps.',
    'Verified resolved issues before production deployment.',
  ],
  challenges: [
    'Testing multiple ride booking scenarios.',
    'Validating application behavior across Android and iOS devices.',
    'Ensuring consistent user experience on different screen sizes.',
  ],
  tools: [
    'Manual Testing',
    'Android',
    'iOS',
    'Bug Reporting',
    'BrowserStack',
  ],
  results: [
    'Identified multiple edge-case defects before release.',
    'Improved booking stability and overall mobile user experience.',
    'Enhanced application quality through comprehensive regression testing.',
  ],
},

{
  name: 'VLinq E-Commerce Platform',
  category: 'E-Commerce Web Application Testing',
  overview:
    'VLinq Store is a multi-vendor e-commerce platform that allows businesses to create and manage online stores similar to Shopify. The platform includes store management, product management, order processing, inventory control, and payment workflows.',
  testingScope: [
    'Store Creation & Configuration',
    'Product Management',
    'Inventory Management',
    'Order Processing',
    'Checkout & Payment Flow',
    'User Authentication',
    'Role-based Access',
    'Regression Testing',
    'API Validation',
  ],
  responsibilities: [
    'Performed end-to-end testing of complete e-commerce workflows.',
    'Validated store creation, product management, and inventory modules.',
    'Executed checkout and payment flow testing.',
    'Performed smoke, functional, regression, and exploratory testing.',
    'Validated REST APIs using Postman.',
    'Collaborated with developers to verify fixes before release.',
  ],
  challenges: [
    'Testing multiple store configurations.',
    'Validating complete checkout and payment lifecycle.',
    'Ensuring data consistency across stores and user roles.',
  ],
  tools: [
    'Postman',
    'Jira',
    'REST APIs',
    'Browser DevTools',
    'Manual Testing',
  ],
  results: [
    'Identified critical functional defects before production deployment.',
    'Improved overall platform stability and user experience.',
    'Ensured reliable order processing and payment workflows.',
  ],
}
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
