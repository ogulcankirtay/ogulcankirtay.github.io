// All site content lives here — edit this file to update the page.

export const profile = {
  name: 'Oğulcan Kırtay',
  title: 'Software Engineer',
  location: 'Ankara, Turkey',
  email: 'ogulcankirtay8@gmail.com',
  linkedin: 'https://www.linkedin.com/in/o%C4%9Fulcan-k%C4%B1rtay/',
  github: 'https://github.com/ogulcankirtay',
  cv: '/Ogulcan-Kirtay-CV.pdf',
  tagline:
    'Software engineer focused on secure, reliable Java & Spring Boot services — shaped by two years of shipping digital banking apps.',
  about: [
    'Software engineer with a background in banking technology. At Veripark I worked on high-scale mobile banking apps for Alternatif Bank, Ziraat Azerbaijan and Akbank Germany — secure login flows, biometric authentication, money transfers, FX trading and accessibility.',
    'Today at Quick Order I own backend work end to end: Spring Boot microservices, JWT-based auth, SaaS subscription management, high-volume imports, Liquibase migrations and integrations with hardware like digital scales and label printers.',
    'I care about clean architecture, predictable APIs and code that is easy to debug in production. I use AI tools as a pair programmer, with local setups that keep sensitive data private.',
  ],
}

export const stats = [
  { value: '2+', label: 'years in banking tech' },
  { value: '3', label: 'banking apps shipped' },
  { value: '3.32', label: 'GPA, Computer Eng.' },
]

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Quick Order',
    period: 'Aug 2026 — Present',
    place: 'Ankara',
    points: [
      'Design and maintain high-performance Spring Boot microservices and core platform modules.',
      'Built JWT-based authentication and authorization for the admin pricing module and multi-tier SaaS subscriptions.',
      'Developed scalable REST APIs for restaurant stock management and high-volume batch menu imports.',
      'Introduced Liquibase for version-controlled migrations across new modules such as allergen and calorie tracking.',
      'Designed integration layers for hardware devices — digital scales (RS-232) and label printers (TSPL).',
      'Refactored global exception handling across services and standardised API responses.',
    ],
    tags: ['Java', 'Spring Boot', 'JWT', 'Liquibase', 'PostgreSQL', 'Microservices'],
  },
  {
    role: 'Software Developer',
    company: 'Veripark',
    period: 'Jul 2023 — Aug 2025',
    points: [
      'Worked on high-scale mobile banking apps for Ziraat Azerbaijan and Alternatif Bank.',
      'Implemented features in Kotlin using MVVM and a modular architecture.',
      'Built secure login flows with biometric authentication and session management.',
      'Collaborated with QA and backend teams on stable releases; took part in code reviews and release processes.',
    ],
    tags: ['Kotlin', 'Java', 'Android', 'MVVM', 'REST', 'Git'],
  },
]

export const projects = [
  {
    name: 'Vigil',
    org: 'Open source · personal project',
    period: '2026',
    description:
      'Uptime monitoring with public status pages: HTTP, TCP and heartbeat checks, incidents, e-mail and webhook alerts, and a live dashboard. Safe to run on several instances (SKIP LOCKED claims with leases), and alerts go through a transactional outbox so none is lost or sent twice.',
    tags: ['Spring Boot 4', 'Java 25', 'PostgreSQL', 'SSE', 'React', 'Testcontainers'],
    link: 'https://github.com/ogulcankirtay/vigil',
  },
  {
    name: 'Slotly',
    org: 'Open source · personal project',
    period: '2026',
    description:
      'Online appointment booking for small businesses: a shareable booking page, self-service cancel and reschedule, reminders, staff calendars and insights. A PostgreSQL exclusion constraint makes double booking impossible, even under concurrent requests.',
    tags: ['Spring Boot 4', 'Java 25', 'PostgreSQL', 'React', 'Docker', 'Testcontainers'],
    link: 'https://github.com/ogulcankirtay/slotly',
  },
  {
    name: 'Alternatif Bank Mobile',
    org: 'Veripark',
    period: '2023 — 2024',
    description:
      'End-to-end development of the bank\'s mobile app: money transfers, foreign-exchange trading, account management, card operations and accessibility. Provided six months of post-launch support at the client\'s request.',
    tags: ['Kotlin', 'MVVM', 'Banking', 'Accessibility'],
  },
  {
    name: 'Ziraat Azerbaijan',
    org: 'Veripark',
    description:
      'Maintenance and further development of the mobile banking application — keeping it stable while shipping new features.',
    tags: ['Kotlin', 'Android', 'Banking'],
  },
  {
    name: 'Akbank Germany',
    org: 'Veripark',
    description:
      'Implemented accessibility features across the entire mobile application, improving usability for every user.',
    tags: ['Accessibility', 'Android'],
  },
  {
    name: 'AI-Driven Engineering Workflow',
    org: 'Veripark',
    description:
      'Used LLM tools as a pair programmer across all banking projects for architectural analysis, Clean Architecture modules and documentation — with local AI CLI setups to meet strict data-privacy requirements.',
    tags: ['LLM tooling', 'Clean Architecture', 'Privacy'],
  },
]

export const skills = [
  {
    group: 'Backend',
    items: ['Java', 'Spring Boot', 'Spring', 'Hibernate', 'JPA', 'REST APIs', 'Microservices', 'Clean Architecture'],
  },
  { group: 'Mobile', items: ['Kotlin', 'Android', 'MVVM', 'Modular Architecture'] },
  { group: 'Data', items: ['PostgreSQL', 'SQL', 'MongoDB', 'Liquibase'] },
  { group: 'Tools', items: ['Docker', 'Docker Compose', 'Maven', 'Git', 'Postman', 'Claude Code', 'Cursor'] },
]

export const education = {
  degree: 'B.Sc. Computer Engineering',
  school: 'Kocaeli University',
  period: '2019 — 2023',
  note: 'GPA 3.32',
}

export const languages = ['Turkish (native)', 'English']
