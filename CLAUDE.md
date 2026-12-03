# Portfólio — instruções para o Claude

Site pessoal do Marcelo (Vue 3 + Vite + TS + Tailwind 3), visual de terminal/editor.
Ver README para comandos, estrutura e o sistema de temas.

## Conteúdo

- Os fatos de carreira vêm do perfil do currículo (`~/projects/curriculo/data/perfil.yaml`,
  fonte única da verdade). Ao mudar algo de carreira, atualizar lá primeiro e depois espelhar
  em `src/content/pt.ts`, `en.ts` e `es.ts` (espanhol da Espanha). **Nunca inventar** fatos, números ou tecnologias.
- `en.ts` e `es.ts` reaproveitam ids/stack/links de `pt.ts` e só traduzem textos.
- Tom: primeira pessoa, dissertativo, genérico (tipo de sistema, não nome interno), sem métricas
  de repositório (commits, MRs). Mesmo guia de estilo do currículo.
- Nada de dados de clientes, cidadãos, colegas ou detalhes internos da AVMB. Clientes só como
  "universidades federais", "órgãos públicos".
- Só linkar repositórios **públicos** do GitHub (privados aparecem sem link).
- **Sem e-mail nem telefone na página** (decisão do Marcelo): contato só por LinkedIn e GitHub.

## Código

- Cores: só classes `term-*` (variáveis de tema em `src/style.css`). Nada de cores fixas
  (`slate-*`, `#hex`), senão o tema claro/alto contraste quebra. Cor nova = variável nova nos 3 temas.
- Âncoras: `#sobre`, `#experiencia`, `#projetos`, `#pesquisa`, `#stack`, `#contato`.
- Testar no celular (390px) sem rolagem horizontal; textos mono longos precisam de
  `[overflow-wrap:anywhere]`.
- HTML vindo do conteúdo só via `rich()` (escapa tudo, libera `<strong>`). Não usar `v-html`
  com outra fonte.
- Antes de concluir: `npm run build` (vue-tsc + vite) precisa passar.
- Dependências: só licenças permissivas (MIT/ISC/Apache). Avisar antes de qualquer GPL/AGPL/SSPL.

## Desempenho e acessibilidade

- Lighthouse só vale contra `npm run build && npm run preview`; o `npm run dev` não minifica.
- Sem requisições a terceiros: fontes via `@fontsource-variable/*` (importadas em `main.ts`, com
  preload do subconjunto latino no `index.html`). Não voltar para Google Fonts.
- Texto precisa de contraste AA (4.5:1) nos temas claro/escuro; conferir ao mexer em `--t-*`.
- Cada seção tem um `h2` (o "comando" `.prompt`); títulos internos são `h3`.
