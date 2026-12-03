import type { Content } from './types'
import pt from './pt'
import { PROFILE } from './shared'

// English layer: same facts as pt.ts, translated. Never add a fact here that is not in pt.ts.
const byId = <T extends { id: string }>(list: T[], id: string): T => {
  const found = list.find((i) => i.id === id)
  if (!found) throw new Error(`Missing id in pt.ts: ${id}`)
  return found
}
const p = (id: string) => byId(pt.projects.items, id)

const en: Content = {
  meta: {
    title: 'Marcelo Costa de Lima · Full Stack Developer',
    description:
      'Portfolio of Marcelo Costa de Lima — tech lead and full stack developer (Java, Spring Boot, Vue.js) based in Santa Maria, Brazil.',
    htmlLang: 'en',
  },
  ui: {
    aboutFile: 'about.md',
    readPaper: 'Read the paper',
    skills: 'Skills',
    community: 'Events, teaching and community',
    languages: 'Languages',
    sourceNote: 'Professional projects are described generically, without client names or internal details.',
    language: 'Language',
    theme: { label: 'Theme', auto: 'system', dark: 'dark', light: 'light', contrast: 'high contrast' },
  },
  hero: {
    greeting: "Hi, I'm",
    name: PROFILE.name,
    title: 'Tech Lead · Full Stack Developer',
    location: 'Santa Maria, RS · Brazil',
    tagline:
      'I build web systems for universities and public-sector organizations with **Java, Spring Boot and Vue.js**, on top of enterprise databases such as **IBM DB2, Oracle and PostgreSQL**.',
    ctaPrimary: 'See projects',
    ctaSecondary: 'Get in touch',
  },
  about: {
    heading: 'About me',
    paragraphs: [
      "I'm a full stack developer with nearly five years of experience building and evolving web systems for federal universities and public-sector organizations in Brazil. I started as an intern and now work as a development analyst and the team's tech lead, taking part in the whole delivery cycle, from gathering business requirements to shipping and supporting solutions in production.",
      "I work with **Java and Spring Boot** on the backend and **Vue.js** on the frontend, in environments with multiple enterprise databases, system integrations and security and data protection requirements (**LGPD**, Brazil's GDPR equivalent). I also mentor colleagues and interns, organize deliveries and help define the team's development standards — including the use of AI tools.",
      'I hold a degree in Internet Systems from the Federal University of Santa Maria (UFSM) and am pursuing a postgraduate specialization in Java Technology. I am especially interested in **architecture, databases and performance** — the topic of my undergraduate thesis, published at ERBD 2024.',
    ],
    facts: [
      { label: 'Role', value: 'Tech Lead at AVMB' },
      { label: 'Experience', value: 'Since 2022' },
      { label: 'Focus', value: 'Java · Spring · Vue' },
      { label: 'Domain', value: 'Public sector & education' },
    ],
  },
  experience: {
    heading: 'Experience',
    items: [
      {
        ...byId(pt.experience.items, 'avmb'),
        role: 'Development Analyst · Tech Lead',
        period: 'Feb 2024 — Present',
        location: 'Santa Maria, Brazil',
        summary:
          "I work on full stack development of products for universities and public-sector organizations. I take part in designing solutions with business stakeholders, implementing them and supporting them in production, and I act as the team's tech lead: mentoring colleagues and interns, organizing tasks and deliveries and defining development standards.",
        highlights: [
          "Developed, as one of the main contributors, an **archival and digitized document management system**, with digitization and validation workflows, deadline control, production metrics, billing and integrations with digital preservation services and cloud object storage.",
          'Implemented **security and data protection (LGPD)** features: digital certificate login, two-factor authentication, role-based access control, personal data anonymization and audit trails.',
          "Built **academic portals for students and professors** integrated with the institutions' ERP — enrollment, grades and attendance, library and verifiable document issuance — and optimized high-volume queries.",
          'Evolved the **digital diploma** platform, which generates academic records according to regulatory requirements, and integrated systems with **Moodle** and the **Oracle NetSuite** ERP.',
        ],
      },
      {
        ...byId(pt.experience.items, 'avmb-estagio'),
        role: 'Web Development Intern',
        period: 'Feb 2022 — Feb 2024',
        location: 'Santa Maria, Brazil',
        summary:
          'Developed web applications taking ownership of complete systems: built a **public diploma verification portal** and a **student re-registration platform**, and took part in the early development of the digital diploma platform and the academic portals.',
      },
    ],
  },
  projects: {
    heading: 'Projects',
    intro: 'A selection of things I have built at work, in college and on my own.',
    items: [
      {
        ...p('gestao-documental'),
        name: 'Archival & document management',
        kind: 'Professional',
        description:
          'System for digitizing, validating and storing documents, with deadline control, production metrics, billing, full-text search and integration with digital preservation and cloud storage.',
      },
      {
        ...p('portais-academicos'),
        name: 'Academic portals',
        kind: 'Professional',
        description:
          'Portals for students and professors integrated with the academic ERP: enrollment, grades and attendance, library and verifiable document issuance.',
      },
      {
        ...p('diploma-digital'),
        name: 'Digital diploma',
        kind: 'Professional',
        description:
          'Platform that generates digital diplomas according to regulatory requirements, with a public verification portal and status tracking for each document.',
      },
      {
        ...p('minerador-pilacoin'),
        name: 'PilaCoin Miner',
        kind: 'Academic · UFSM',
        description: 'Java miner for PilaCoin, a teaching cryptocurrency built in class, with a TypeScript web interface.',
        links: p('minerador-pilacoin').links.map((l) => ({ ...l, label: l.label === 'Minerador' ? 'Miner' : l.label })),
      },
      {
        ...p('clinica'),
        name: 'Clinic',
        kind: 'Academic · UFSM',
        description: 'Web application and REST API built for the Capstone Project course.',
      },
      {
        ...p('ordem-servico'),
        name: 'Service Orders',
        kind: 'Academic · UFSM',
        description: 'Flutter app with a Java API, built for the Mobile Programming course.',
      },
      {
        ...p('estacionamento'),
        name: 'Parking',
        kind: 'Academic · UFSM',
        description: 'Parking management system with an Angular frontend and a Spring API, from the Object-Oriented Web Programming courses.',
      },
      {
        ...p('sauti-studio'),
        kind: 'Personal',
        description: 'Website for an afro hair studio.',
      },
    ],
  },
  research: {
    ...pt.research,
    heading: 'Research',
    title: 'Evaluating DBMS Performance for Time Series Data Ingestion and Querying',
    venue: '19th Regional School of Databases (ERBD) · Brazilian Computer Society · 2024 (in Portuguese)',
    summary:
      'Paper based on my undergraduate thesis: experiments comparing **PostgreSQL, InfluxDB and TimescaleDB** for time series ingestion and querying across different data volumes.',
    tags: ['Databases', 'Time series', 'Performance'],
  },
  education: {
    heading: 'Education',
    items: [
      {
        ...byId(pt.education.items, 'pos-java'),
        course: 'Postgraduate Specialization in Java Technology',
        institution: 'Unopar Anhanguera (online)',
        status: 'in progress',
      },
      {
        ...byId(pt.education.items, 'graduacao-ufsm'),
        course: 'Technologist Degree in Internet Systems',
        institution: 'Federal University of Santa Maria (UFSM)',
        status: 'completed',
        details: 'Thesis on time series databases, published at ERBD 2024.',
      },
    ],
  },
  skills: [
    { group: 'Backend', items: ['Java', 'Spring Boot', 'Spring Security', 'JPA/Hibernate', 'REST APIs', 'Node.js', 'TypeScript'] },
    { group: 'Frontend', items: ['Vue.js', 'Quasar', 'Pinia', 'TypeScript', 'Angular'] },
    { group: 'Databases', items: ['IBM DB2', 'Oracle', 'PostgreSQL', 'MySQL', 'Redis'] },
    { group: 'Cloud & DevOps', items: ['AWS (S3, SES)', 'OCI Object Storage', 'Docker', 'GitLab CI/CD', 'Git', 'nginx'] },
    { group: 'Other', items: ['System integration', 'JWT, LDAP, 2FA', 'LGPD/GDPR compliance', 'AI-assisted development'] },
  ],
  community: [
    '2nd place at CodeRace 2024 — hackathon at Faculdade Antonio Meneghetti',
    'Co-instructor of an internal front-end workshop on Vue.js 3 and Quasar (12 h, 2024)',
    'TDC 2026 Florianópolis — Java Architecture, Technical Leadership and UX tracks (24 h)',
    'Hackathon mentor at AVMB (2025) and speaker at internal tech talks',
  ],
  languages: [
    { name: 'Portuguese', level: 'native' },
    { name: 'English', level: 'intermediate' },
    { name: 'Spanish', level: 'basic to intermediate' },
  ],
  contact: {
    ...pt.contact,
    heading: "Let's talk",
    text: "I'm open to conversations about opportunities, projects and ideas on software development, architecture and databases.",
  },
}

export default en
