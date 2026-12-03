# portifolio

Portfólio pessoal de **Marcelo Costa de Lima** — tech lead e desenvolvedor full stack (Java, Spring Boot, Vue.js).

Site estático de página única no estilo terminal/editor, em português, inglês e espanhol (Espanha),
com temas escuro, claro e alto contraste. Por padrão, tema e idioma seguem o sistema/navegador.

## Stack

| Ferramenta | Uso | Licença |
| --- | --- | --- |
| [Vue 3](https://vuejs.org) | UI | MIT |
| [Vite](https://vitejs.dev) | build/dev server | MIT |
| [TypeScript](https://www.typescriptlang.org) + vue-tsc | tipagem | Apache-2.0 / MIT |
| [Tailwind CSS 3](https://tailwindcss.com) | estilos | MIT |
| [Fontsource](https://fontsource.org) (Inter, JetBrains Mono, Space Grotesk, variáveis) | fontes servidas pelo próprio site | pacotes MIT, fontes OFL-1.1 |

## Comandos

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # checa tipos e gera dist/
npm run preview    # serve o dist/ (use este para medir com o Lighthouse, não o dev)
BASE_PATH=/portifolio/ npm run build   # se for publicar em subcaminho
```

## Estrutura

```
src/
  App.vue               # a página (seções como "comandos": cat, git log, ls…)
  components/
    TermHeader.vue      # abas + seletores de idioma e tema
    TermSelect.vue      # <select> nativo com visual --flag=valor
  composables/useTheme.ts  # tema: auto (sistema) | dark | light | contrast
  content/
    types.ts            # modelo de conteúdo
    pt.ts               # fonte dos fatos (português)
    en.ts, es.ts        # traduções: mesmos ids, sem fatos novos
    shared.ts           # e-mail, links, DOI
    index.ts            # idioma: escolha salva > idiomas do navegador > inglês
  directives/reveal.ts  # animação ao rolar (respeita prefers-reduced-motion)
  utils/rich.ts         # **negrito** -> <strong> com escape de HTML
  style.css             # variáveis de cor por tema
```

## Temas

As cores são variáveis CSS (`--t-bg`, `--t-fg`, `--t-accent`…) definidas em `src/style.css` para
cada `<html data-theme="dark|light|contrast">`. No Tailwind elas viram as classes `term-*`
(`bg-term-bg`, `text-term-accent`…). Use sempre essas classes, nunca cores fixas.

Sem escolha salva, o tema segue o sistema: `prefers-contrast: more` → alto contraste;
senão `prefers-color-scheme`. O script no `<head>` do `index.html` aplica a mesma regra antes da
primeira pintura (sem flash). Escolher "sistema" no seletor apaga a preferência salva.

## Editando o conteúdo

1. Fatos novos entram primeiro em `src/content/pt.ts`, depois traduzidos em `en.ts` e `es.ts`
   (espanhol da Espanha: "becario", "aparcamiento", "trabajo de fin de grado").
2. Textos aceitam `**negrito**`; o resto é escapado.
3. Projetos profissionais são descritos de forma genérica — sem nomes de clientes,
   produtos internos ou dados pessoais.

## Branches e deploy

`dev` → PR → `main` → PR → `prod`. Push na `prod` gera o build; a publicação em
`https://marcelolima.dev` é manual (Actions > Deploy Prod, com `main` selecionada).
Passo a passo em [docs/deploy.md](docs/deploy.md).
