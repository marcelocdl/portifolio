import type { Content } from './types'
import pt from './pt'
import { PROFILE } from './shared'

// Capa en español (España): mismos hechos que pt.ts, solo traducidos.
// Nunca añadir aquí un hecho que no esté en pt.ts.
const byId = <T extends { id: string }>(list: T[], id: string): T => {
  const found = list.find((i) => i.id === id)
  if (!found) throw new Error(`Missing id in pt.ts: ${id}`)
  return found
}
const p = (id: string) => byId(pt.projects.items, id)

const es: Content = {
  meta: {
    title: 'Marcelo Costa de Lima · Desarrollador Full Stack',
    description:
      'Portfolio de Marcelo Costa de Lima, tech lead y desarrollador full stack (Java, Spring Boot, Vue.js) en Santa Maria, Brasil.',
    htmlLang: 'es-ES',
  },
  ui: {
    aboutFile: 'sobre-mi.md',
    readPaper: 'Leer el artículo',
    skills: 'Competencias',
    community: 'Eventos, docencia y comunidad',
    languages: 'Idiomas',
    sourceNote: 'Los proyectos profesionales se describen de forma genérica, sin nombres de clientes ni detalles internos.',
    language: 'Idioma',
    theme: { label: 'Tema', auto: 'sistema', dark: 'oscuro', light: 'claro', contrast: 'alto contraste' },
  },
  hero: {
    greeting: 'Hola, soy',
    name: PROFILE.name,
    title: 'Tech Lead · Desarrollador Full Stack',
    location: 'Santa Maria, RS · Brasil',
    tagline:
      'Desarrollo sistemas web para universidades y organismos públicos con **Java, Spring Boot y Vue.js**, sobre bases de datos corporativas como **IBM DB2, Oracle y PostgreSQL**.',
    ctaPrimary: 'Ver proyectos',
    ctaSecondary: 'Hablemos',
  },
  about: {
    heading: 'Sobre mí',
    paragraphs: [
      'Soy desarrollador full stack con casi cinco años de experiencia en la construcción y evolución de sistemas web para universidades federales y organismos públicos de Brasil. Empecé como becario y hoy trabajo como analista de desarrollo y tech lead, participando en todo el ciclo de las soluciones, desde el levantamiento de las reglas de negocio hasta la puesta en producción.',
      'Trabajo con **Java y Spring Boot** en el backend y **Vue.js** en el frontend, en entornos con múltiples bases de datos corporativas, integraciones entre sistemas y requisitos de seguridad y cumplimiento de la **LGPD** (la ley brasileña de protección de datos, equivalente al RGPD). También oriento a compañeros y becarios, organizo entregas y ayudo a definir los estándares de desarrollo del equipo, incluido el uso de herramientas de IA.',
      'Soy titulado en Tecnología en Sistemas para Internet por la Universidad Federal de Santa Maria (UFSM) y curso un posgrado en Tecnología Java. Me interesan especialmente la **arquitectura, las bases de datos y el rendimiento**, tema de mi trabajo de fin de grado, publicado como artículo en la ERBD 2024.',
    ],
    facts: [
      { label: 'Puesto', value: 'Tech Lead en AVMB' },
      { label: 'Experiencia', value: 'Desde 2022' },
      { label: 'Enfoque', value: 'Java · Spring · Vue' },
      { label: 'Sector', value: 'Sector público y educación' },
    ],
  },
  experience: {
    heading: 'Experiencia',
    items: [
      {
        ...byId(pt.experience.items, 'avmb'),
        role: 'Analista de Desarrollo · Tech Lead',
        period: 'feb. 2024 — actualidad',
        location: 'Santa Maria, Brasil',
        summary:
          'Trabajo en el desarrollo full stack de productos para universidades y organismos públicos. Participo en la definición de soluciones con las áreas de negocio, en su implementación y en el soporte en producción, y lidero técnicamente al equipo: oriento a compañeros y becarios, organizo tareas y entregas y defino estándares de desarrollo.',
        highlights: [
          'Desarrollé, como uno de los principales contribuidores, un **sistema de gestión archivística y de documentos digitalizados**, con flujos de digitalización y validación, control de plazos, indicadores de producción, facturación e integración con servicios de preservación digital y almacenamiento en la nube.',
          'Implementé funcionalidades de **seguridad y cumplimiento de la LGPD**: autenticación con certificado digital, autenticación en dos factores, control de acceso por perfil, anonimización de datos personales y registros de auditoría.',
          'Construí **portales académicos para alumnos y profesores** integrados con el ERP de las instituciones (matrícula, notas y asistencia, biblioteca y emisión de documentos verificables) y optimicé consultas de gran volumen.',
          'Evolucioné la plataforma de **diploma digital**, que genera documentos académicos conforme a los requisitos normativos, e integré sistemas con **Moodle** y con el ERP **Oracle NetSuite**.',
        ],
      },
      {
        ...byId(pt.experience.items, 'avmb-estagio'),
        role: 'Becario de Desarrollo Web',
        period: 'feb. 2022 — feb. 2024',
        location: 'Santa Maria, Brasil',
        summary:
          'Desarrollé aplicaciones web asumiendo sistemas completos: creé un **portal público de consulta de diplomas** y una **plataforma de actualización de datos de alumnos**, y participé en el inicio de los proyectos de diploma digital y de los portales académicos.',
      },
    ],
  },
  projects: {
    heading: 'Proyectos',
    intro: 'Una selección de lo que he construido en el trabajo, en la universidad y por mi cuenta.',
    items: [
      {
        ...p('gestao-documental'),
        name: 'Gestión archivística y documental',
        kind: 'Profesional',
        description:
          'Sistema para digitalizar, validar y custodiar documentos, con control de plazos, indicadores de producción, facturación, búsqueda de texto completo e integración con preservación digital y almacenamiento en la nube.',
      },
      {
        ...p('portais-academicos'),
        name: 'Portales académicos',
        kind: 'Profesional',
        description:
          'Portales para alumnos y profesores integrados con el ERP académico: matrícula, notas y asistencia, biblioteca y emisión de documentos verificables.',
      },
      {
        ...p('diploma-digital'),
        name: 'Diploma digital',
        kind: 'Profesional',
        description:
          'Plataforma de generación de diplomas digitales conforme a los requisitos normativos, con un portal público de consulta y seguimiento del estado de cada documento.',
      },
      {
        ...p('minerador-pilacoin'),
        name: 'Minero PilaCoin',
        kind: 'Académico · UFSM',
        description: 'Minero en Java para PilaCoin, una criptomoneda didáctica desarrollada en clase, con una interfaz web en TypeScript.',
        links: p('minerador-pilacoin').links.map((l) => ({ ...l, label: l.label === 'Minerador' ? 'Minero' : l.label })),
      },
      {
        ...p('clinica'),
        name: 'Clínica',
        kind: 'Académico · UFSM',
        description: 'Aplicación web y API REST desarrolladas para la asignatura de Proyecto Integrador.',
      },
      {
        ...p('ordem-servico'),
        name: 'Órdenes de Servicio',
        kind: 'Académico · UFSM',
        description: 'Aplicación Flutter con API en Java, desarrollada para la asignatura de Programación Móvil.',
      },
      {
        ...p('estacionamento'),
        name: 'Aparcamiento',
        kind: 'Académico · UFSM',
        description: 'Sistema de gestión de aparcamiento con frontend en Angular y API en Spring, de las asignaturas de Programación Orientada a Objetos para la Web.',
      },
      {
        ...p('sauti-studio'),
        kind: 'Personal',
        description: 'Web corporativa para un estudio de peluquería afro.',
      },
    ],
  },
  research: {
    ...pt.research,
    heading: 'Investigación',
    title: 'Evaluación del rendimiento de SGBD en la inserción y consulta de datos de series temporales',
    venue: 'XIX Escuela Regional de Bases de Datos (ERBD) · Sociedad Brasileña de Computación · 2024 (en portugués)',
    summary:
      'Artículo derivado de mi trabajo de fin de grado: experimentos que comparan **PostgreSQL, InfluxDB y TimescaleDB** en la inserción y consulta de series temporales con distintos volúmenes de datos.',
    tags: ['Bases de datos', 'Series temporales', 'Rendimiento'],
  },
  education: {
    heading: 'Formación',
    items: [
      {
        ...byId(pt.education.items, 'pos-java'),
        course: 'Posgrado en Tecnología Java',
        institution: 'Unopar Anhanguera (a distancia)',
        status: 'en curso',
      },
      {
        ...byId(pt.education.items, 'graduacao-ufsm'),
        course: 'Tecnólogo en Sistemas para Internet',
        institution: 'Universidad Federal de Santa Maria (UFSM), Brasil',
        status: 'finalizado',
        details: 'Trabajo de fin de grado sobre bases de datos de series temporales, publicado en la ERBD 2024.',
      },
    ],
  },
  skills: [
    { group: 'Backend', items: ['Java', 'Spring Boot', 'Spring Security', 'JPA/Hibernate', 'APIs REST', 'Node.js', 'TypeScript'] },
    { group: 'Frontend', items: ['Vue.js', 'Quasar', 'Pinia', 'TypeScript', 'Angular'] },
    { group: 'Bases de datos', items: ['IBM DB2', 'Oracle', 'PostgreSQL', 'MySQL', 'Redis'] },
    { group: 'Cloud y DevOps', items: ['AWS (S3, SES)', 'OCI Object Storage', 'Docker', 'GitLab CI/CD', 'Git', 'nginx'] },
    { group: 'Otros', items: ['Integración de sistemas', 'JWT, LDAP, 2FA', 'LGPD/RGPD', 'Desarrollo asistido por IA'] },
  ],
  community: [
    '2.º puesto en el CodeRace 2024, hackathon de la Faculdade Antonio Meneghetti',
    'Coinstructor de un taller interno de frontend con Vue.js 3 y Quasar (12 h, 2024)',
    'TDC 2026 Florianópolis: itinerarios de Arquitectura Java, Liderazgo Técnico y UX (24 h)',
    'Mentor en el hackathon de AVMB (2025) y ponente en charlas técnicas internas',
  ],
  languages: [
    { name: 'Portugués', level: 'nativo' },
    { name: 'Inglés', level: 'intermedio' },
    { name: 'Español', level: 'básico a intermedio' },
  ],
  contact: {
    ...pt.contact,
    heading: '¿Hablamos?',
    text: 'Estoy abierto a conversar sobre oportunidades, proyectos e ideas sobre desarrollo de software, arquitectura y bases de datos.',
  },
}

export default es
