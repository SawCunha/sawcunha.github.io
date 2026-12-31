# Portfólio SawCunha

Acesso online: [sawcunha.sawcunhaos.com.br](https://sawcunha.sawcunhaos.com.br)

Portfólio pessoal construído com React e MUI. Deploy automático via GitHub Actions + GitHub Pages.

## Stack

| Categoria | Tecnologia |
|-----------|-----------|
| Ambiente | Node 26 LTS (`.nvmrc`), Yarn 1 |
| UI | React 19, MUI 9 |
| Estilo | styled-components 6, Emotion 11 |
| Build | Vite 8 |
| Linguagem | TypeScript 7 |
| Testes | Vitest 5 |
| Lint/Format | ESLint 10 (flat config), Prettier 3 |
| Deploy | gh-pages 6, GitHub Actions |

## Cores e tipografia

Escolhidas com as skills [color-and-type](https://github.com/SawCunha/color-and-type). As cores ficam em `src/tokens.css` e os tamanhos de texto em `src/configuration/theme/tokens.ts`.

- **Cores:** combinação nº 32 do volume 2 de *A Dictionary of Color Combinations*, de Sanzo Wada, com o teal da marca (`#80dbd9`).
- **Temas:** claro e escuro. Segue o sistema até a pessoa escolher no botão do topo.
- **Fontes:** Cunha nos títulos, criada para este site ([como foi feita](tools/fonte-cunha/README.md)), e Figtree no texto (licença OFL).

## Scripts

```bash
yarn start       # dev server (porta 3000)
yarn build       # build de produção → build/
yarn preview     # preview do build local
yarn test        # vitest run
yarn typecheck   # tsc (TypeScript 7)
yarn lint        # eslint
yarn format      # prettier
yarn deploy      # gh-pages deploy
```

## Seções

- **Presentation** — nome, cargo, bio, @nickname
- **About** — texto pessoal e links de redes sociais
- **Experiences** — experiências profissionais, com empresa, cargo e período
- **Projects** — apps em destaque, com tela e link para abrir, e os demais projetos
- **Skills** — tecnologias agrupadas por categoria

> O pacote `typescript` aponta para a versão 6 porque o typescript-eslint ainda não aceita a 7. O `tsc` já é o da 7 (`@typescript/native`). Quando houver suporte, basta voltar a um só.

## Segurança

0 CVEs (auditado com `yarn audit`).
