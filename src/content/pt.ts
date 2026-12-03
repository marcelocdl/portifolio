import type { Content } from './types'
import { GH, PROFILE } from './shared'

// Fonte dos fatos: perfil do currículo (projeto ~/projects/curriculo/data/perfil.yaml)
// e repositórios públicos do GitHub. Não inventar fatos aqui — atualizar lá primeiro.
const pt: Content = {
  meta: {
    title: 'Marcelo Costa de Lima · Desenvolvedor Full Stack',
    description:
      'Portfólio de Marcelo Costa de Lima — tech lead e desenvolvedor full stack (Java, Spring Boot, Vue.js) em Santa Maria, RS.',
    htmlLang: 'pt-BR',
  },
  ui: {
    aboutFile: 'sobre.md',
    readPaper: 'Ler o artigo',
    skills: 'Competências',
    community: 'Eventos, ensino e comunidade',
    languages: 'Idiomas',
    sourceNote: 'Projetos profissionais são descritos de forma genérica, sem nomes de clientes ou detalhes internos.',
    language: 'Idioma',
    theme: { label: 'Tema', auto: 'sistema', dark: 'escuro', light: 'claro', contrast: 'alto contraste' },
  },
  hero: {
    greeting: 'Olá, eu sou',
    name: PROFILE.name,
    title: 'Tech Lead · Desenvolvedor Full Stack',
    location: 'Santa Maria, RS · Brasil',
    tagline:
      'Construo sistemas web para universidades e órgãos públicos com **Java, Spring Boot e Vue.js**, sobre bancos corporativos como **IBM DB2, Oracle e PostgreSQL**.',
    ctaPrimary: 'Ver projetos',
    ctaSecondary: 'Fale comigo',
  },
  about: {
    heading: 'Sobre mim',
    paragraphs: [
      'Sou desenvolvedor full stack com quase cinco anos de experiência na construção e evolução de sistemas web para universidades federais e órgãos públicos. Comecei como estagiário e hoje atuo como analista de desenvolvimento e tech lead, participando de todo o ciclo das soluções, do levantamento de regras de negócio à entrega em produção.',
      'Trabalho com **Java e Spring Boot** no backend e **Vue.js** no frontend, em ambientes com múltiplos bancos de dados corporativos, integrações entre sistemas e requisitos de segurança e conformidade com a **LGPD**. Também oriento colegas e estagiários, organizo entregas e ajudo a definir padrões de desenvolvimento do time — incluindo o uso de ferramentas de IA.',
      'Sou formado em Tecnologia em Sistemas para Internet pela UFSM e curso pós-graduação em Tecnologia Java. Tenho interesse especial por **arquitetura, bancos de dados e desempenho** — tema do meu TCC, publicado como artigo na ERBD 2024.',
    ],
    facts: [
      { label: 'Atuação', value: 'Tech Lead na AVMB' },
      { label: 'Experiência', value: 'Desde 2022' },
      { label: 'Foco', value: 'Java · Spring · Vue' },
      { label: 'Domínio', value: 'Setor público e educação' },
    ],
  },
  experience: {
    heading: 'Experiência',
    items: [
      {
        id: 'avmb',
        company: 'AVMB Soluções em TI',
        role: 'Analista de Desenvolvimento · Tech Lead',
        period: 'fev/2024 — atual',
        location: 'Santa Maria, RS',
        summary:
          'Atuo no desenvolvimento full stack de produtos voltados a universidades e órgãos públicos. Participo da definição de soluções junto às áreas de negócio, da implementação e da sustentação em produção, e lidero tecnicamente o time: oriento colegas e estagiários, organizo tarefas e entregas e defino padrões de desenvolvimento.',
        highlights: [
          'Desenvolvi, como um dos principais contribuidores, um sistema de **gestão arquivística e de documentos digitalizados**, com fluxos de digitalização e validação, controle de prazos, indicadores de produção, faturamento e integração com preservação digital e armazenamento em nuvem.',
          'Implementei recursos de **segurança e conformidade com a LGPD**: autenticação com certificado digital, autenticação em dois fatores, controle de acesso por perfil, anonimização de dados pessoais e trilhas de auditoria.',
          'Construí **portais acadêmicos para alunos e professores** integrados ao ERP das instituições — matrícula, notas e frequência, biblioteca e emissão de documentos com validação — e otimizei consultas de alto volume.',
          'Evoluí a plataforma de **diploma digital**, que gera documentos acadêmicos conforme as exigências regulatórias, e integrei sistemas ao **Moodle** e ao ERP **Oracle NetSuite**.',
        ],
        stack: ['Java', 'Spring Boot', 'Vue.js', 'Quasar', 'IBM DB2', 'Oracle', 'PostgreSQL', 'AWS S3', 'OCI', 'Docker', 'GitLab CI/CD'],
      },
      {
        id: 'avmb-estagio',
        company: 'AVMB Soluções em TI',
        role: 'Estagiário de Desenvolvimento Web',
        period: 'fev/2022 — fev/2024',
        location: 'Santa Maria, RS',
        summary:
          'Desenvolvi aplicações web assumindo sistemas completos: criei um **portal público de consulta de diplomas** e uma **plataforma de recadastramento de alunos**, e participei do início dos projetos de diploma digital e dos portais acadêmicos.',
        highlights: [],
        stack: ['Java', 'Spring Boot', 'Angular', 'Vue.js', 'nginx'],
      },
    ],
  },
  projects: {
    heading: 'Projetos',
    intro:
      'Uma seleção do que construí no trabalho, na graduação e por conta própria.',
    items: [
      {
        id: 'gestao-documental',
        name: 'Gestão arquivística e documental',
        kind: 'Profissional',
        description:
          'Sistema para digitalização, validação e guarda de documentos, com controle de prazos, indicadores de produção, faturamento, busca textual e integração com preservação digital e armazenamento em nuvem.',
        stack: ['Java', 'Spring Boot', 'Vue.js', 'AWS S3', 'OCI Object Storage'],
        links: [],
      },
      {
        id: 'portais-academicos',
        name: 'Portais acadêmicos',
        kind: 'Profissional',
        description:
          'Portais para alunos e professores integrados ao ERP acadêmico: matrícula, notas e frequência, biblioteca e emissão de documentos com validação.',
        stack: ['Java', 'Spring Boot', 'Vue.js', 'DB2', 'Oracle'],
        links: [],
      },
      {
        id: 'diploma-digital',
        name: 'Diploma digital',
        kind: 'Profissional',
        description:
          'Plataforma de geração de diplomas digitais conforme exigências regulatórias, com portal público de consulta e acompanhamento do status de cada documento.',
        stack: ['Node.js', 'Java', 'Vue 3', 'MySQL'],
        links: [],
      },
      {
        id: 'minerador-pilacoin',
        name: 'Minerador PilaCoin',
        kind: 'Acadêmico · UFSM',
        description:
          'Minerador em Java para a PilaCoin, criptomoeda didática desenvolvida em sala de aula, acompanhado de uma interface web em TypeScript.',
        stack: ['Java', 'TypeScript'],
        links: [
          { label: 'Minerador', href: GH('minerador-pilacoin') },
          { label: 'Web', href: GH('pilacoin-web') },
        ],
      },
      {
        id: 'clinica',
        name: 'Clínica',
        kind: 'Acadêmico · UFSM',
        description: 'Aplicação web e API REST desenvolvidas para a disciplina de Projeto Integrador.',
        stack: ['Java', 'TypeScript'],
        links: [
          { label: 'Frontend', href: GH('clinica') },
          { label: 'API', href: GH('backend_clinica') },
        ],
      },
      {
        id: 'ordem-servico',
        name: 'Ordem de Serviço',
        kind: 'Acadêmico · UFSM',
        description: 'Aplicativo Flutter com API em Java, desenvolvido para a disciplina de Programação Mobile.',
        stack: ['Flutter', 'Dart', 'Java'],
        links: [
          { label: 'App', href: GH('app_ordemServico') },
          { label: 'API', href: GH('backend_ordemservico') },
        ],
      },
      {
        id: 'estacionamento',
        name: 'Estacionamento',
        kind: 'Acadêmico · UFSM',
        description: 'Sistema de estacionamento com frontend Angular e API Spring, das disciplinas de Programação Orientada a Objetos para Web.',
        stack: ['Angular', 'TypeScript', 'Spring', 'Java'],
        links: [
          { label: 'Frontend', href: GH('estacionamentoAngular') },
          { label: 'API', href: GH('spring_estacionamento') },
        ],
      },
      {
        id: 'sauti-studio',
        name: 'Sauti Studio',
        kind: 'Pessoal',
        description: 'Site institucional para um estúdio de cabelo afro.',
        stack: ['Vue 3', 'TypeScript', 'Tailwind CSS'],
        links: [],
      },
    ],
  },
  research: {
    heading: 'Pesquisa',
    title: 'Avaliando a Performance de SGBDs na Inserção e Consulta de Dados de Séries Temporais',
    venue: 'XIX Escola Regional de Banco de Dados (ERBD) · SBC · 2024',
    summary:
      'Artigo derivado do meu TCC: experimentos comparando **PostgreSQL, InfluxDB e TimescaleDB** na inserção e consulta de séries temporais, variando o volume de dados.',
    doi: PROFILE.doi,
    tags: ['Bancos de dados', 'Séries temporais', 'Desempenho'],
  },
  education: {
    heading: 'Formação',
    items: [
      {
        id: 'pos-java',
        course: 'Pós-graduação em Tecnologia Java',
        institution: 'Unopar Anhanguera (EAD)',
        period: '2026 — 2027',
        status: 'em andamento',
      },
      {
        id: 'graduacao-ufsm',
        course: 'Tecnologia em Sistemas para Internet',
        institution: 'Universidade Federal de Santa Maria (UFSM)',
        period: '2020 — 2024',
        status: 'concluído',
        details: 'TCC sobre bancos de dados de séries temporais, publicado na ERBD 2024.',
      },
    ],
  },
  skills: [
    { group: 'Backend', items: ['Java', 'Spring Boot', 'Spring Security', 'JPA/Hibernate', 'APIs REST', 'Node.js', 'TypeScript'] },
    { group: 'Frontend', items: ['Vue.js', 'Quasar', 'Pinia', 'TypeScript', 'Angular'] },
    { group: 'Bancos de dados', items: ['IBM DB2', 'Oracle', 'PostgreSQL', 'MySQL', 'Redis'] },
    { group: 'Cloud e DevOps', items: ['AWS (S3, SES)', 'OCI Object Storage', 'Docker', 'GitLab CI/CD', 'Git', 'nginx'] },
    { group: 'Outros', items: ['Integração de sistemas', 'JWT, LDAP, 2FA', 'LGPD', 'Desenvolvimento assistido por IA'] },
  ],
  community: [
    '2º lugar no CodeRace 2024 — hackathon da Faculdade Antonio Meneghetti',
    'Instrutor do workshop interno de frontend com Vue.js 3 e Quasar (12 h, 2024)',
    'TDC 2026 Florianópolis — trilhas Arquitetura Java, Liderança Técnica e UX (24 h)',
    'Mentor no hackathon da AVMB (2025) e palestrante em Tech Talks internos',
  ],
  languages: [
    { name: 'Português', level: 'nativo' },
    { name: 'Inglês', level: 'intermediário' },
    { name: 'Espanhol', level: 'básico a intermediário' },
  ],
  contact: {
    heading: 'Vamos conversar?',
    text: 'Estou aberto a conversas sobre oportunidades, projetos e troca de ideias sobre desenvolvimento, arquitetura e bancos de dados.',
    // Sem e-mail na página (decisão de 2026-12-03, evitar spam): contato só por LinkedIn/GitHub.
    links: [
      { label: 'LinkedIn', href: PROFILE.linkedin },
      { label: 'GitHub', href: PROFILE.github },
    ],
  },
}

export default pt
