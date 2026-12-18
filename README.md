# Currículo / Portfólio

Portfólio pessoal, publicado em
[diegocs.dev](https://diegocs.dev).

## Tecnologias

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- next/font (`Inter` e `Silkscreen`)
- Exportação estática para GitHub Pages
- Internacionalização PT/EN com React Context
- Temas claro e escuro

## Desenvolvimento local

Pré-requisitos: Node.js 24 e npm.

```powershell
npm install
npm run dev
```

Abra `http://localhost:3000`. Caso a porta esteja ocupada, use a URL exibida no
terminal.

## Validação e build

```powershell
npm run lint
npm run build
```

O build gera os arquivos estáticos em `out/`. Para testar essa saída:

```powershell
npx serve out
```

## Estrutura relevante

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    sitemap.ts
  components/
    Portfolio.tsx
  context/
    LanguageContext.tsx
  data/
    i18n.ts
    experience.ts
    projects.ts
    publications.ts
    trajectory.ts
    stack.ts
    certifications.ts
public/
  CNAME
  .nojekyll
  robots.txt
  pixel.png
```

## Conteúdo

Os textos bilíngues PT/EN estão em `src/data/i18n.ts`. Dados separados de
experiência, projetos, publicações, trajetória, stack e certificações estão em
`src/data/`.

O idioma e o tema são persistidos no `localStorage`. Nas primeiras visitas,
Português e modo escuro são usados como padrões.

## Deploy

O repositório utiliza GitHub Actions e GitHub Pages. A configuração está em
`.github/workflows/deploy.yml`: o workflow instala as dependências, executa
`npm run build` e publica `out/` com `actions/deploy-pages`.

O domínio customizado é definido em `public/CNAME`, e `public/.nojekyll`
permite que o GitHub Pages sirva arquivos internos do diretório `_next`.
