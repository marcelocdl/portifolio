// Modelo de conteúdo do portfólio. Textos aceitam **negrito** (ver utils/rich.ts).
export type Locale = 'pt' | 'en' | 'es'

export interface Link {
  label: string
  href: string
}

export interface Experience {
  id: string
  company: string
  role: string
  period: string
  location: string
  summary: string
  highlights: string[]
  stack: string[]
}

export interface Project {
  id: string
  name: string
  kind: string // ex.: "Profissional", "Acadêmico", "Pessoal"
  description: string
  stack: string[]
  links: Link[]
}

export interface Education {
  id: string
  course: string
  institution: string
  period: string
  status: string
  details?: string
}

export interface SkillGroup {
  group: string
  items: string[]
}

export interface Content {
  meta: { title: string; description: string; htmlLang: string }
  ui: {
    aboutFile: string // nome do "arquivo" da seção Sobre (ex.: sobre.md)
    readPaper: string
    skills: string
    community: string
    languages: string
    sourceNote: string
    language: string // rótulo do seletor de idioma
    theme: { label: string; auto: string; dark: string; light: string; contrast: string }
  }
  hero: {
    greeting: string
    name: string
    title: string
    location: string
    tagline: string
    ctaPrimary: string
    ctaSecondary: string
  }
  about: { heading: string; paragraphs: string[]; facts: { label: string; value: string }[] }
  experience: { heading: string; items: Experience[] }
  projects: { heading: string; intro: string; items: Project[] }
  research: { heading: string; title: string; venue: string; summary: string; doi: string; tags: string[] }
  education: { heading: string; items: Education[] }
  skills: SkillGroup[]
  community: string[]
  languages: { name: string; level: string }[]
  contact: { heading: string; text: string; links: Link[] } // links[0] = botão principal
}
