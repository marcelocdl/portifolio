// Dados que não mudam entre idiomas.
export const PROFILE = {
  name: 'Marcelo Costa de Lima',
  github: 'https://github.com/marcelocdl',
  linkedin: 'https://www.linkedin.com/in/marcelo-costa-de-lima/',
  doi: '10.5753/erbd.2024.238695',
} as const

export const GH = (repo: string) => `${PROFILE.github}/${repo}`
