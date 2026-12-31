# build-toolchain Specification

## Purpose
TBD - created by archiving change portfolio-modernization. Update Purpose after archive.

## Requirements

### Requirement: Vite replaces CRA as build tool

The project SHALL use Vite (`vite` + `@vitejs/plugin-react`) as the build and dev server, removing `react-scripts` entirely. `index.html` SHALL reside at project root with `<script type="module" src="/src/index.tsx">`. Build output SHALL go to `build/` (`vite.config.ts: build.outDir: 'build'`) for compatibility with existing `gh-pages` deploy script.

#### Scenario: Development server starts

- **WHEN** developer runs `yarn start`
- **THEN** Vite dev server starts on `http://localhost:3000` with HMR enabled

#### Scenario: Production build succeeds

- **WHEN** developer runs `yarn build`
- **THEN** `build/` directory is created with optimized static assets

#### Scenario: CNAME preserved in build

- **WHEN** `yarn build` runs
- **THEN** `public/CNAME` is copied to `build/CNAME` (Vite copies `public/` contents automatically)

#### Scenario: GitHub Pages deploy works

- **WHEN** developer runs `yarn deploy`
- **THEN** `gh-pages` publishes `build/` to `gh-pages` branch and site is accessible at `sawcunha.sawcunhaos.com.br`

### Requirement: Zero high/critical CVEs

No dependency SHALL have a known CVE at severity high or critical after migration.

#### Scenario: No high/critical CVEs

- **WHEN** `yarn audit` is run after migration
- **THEN** zero high or critical severity vulnerabilities are reported

### Requirement: Node LTS

The project SHALL run on the Node LTS named in `.nvmrc` (26). Both workflows SHALL read the version from that file and run lint, typecheck, tests and build.

#### Scenario: Same Node everywhere

- **WHEN** the PR or the release workflow runs
- **THEN** it uses the version in `.nvmrc`

### Requirement: TypeScript 7 with the TypeScript 6 API for ESLint

`tsc` SHALL come from TypeScript 7, installed as `@typescript/native`. While typescript-eslint does not support TypeScript 7, `typescript` SHALL be the alias `npm:@typescript/typescript6`. `tsconfig.json` SHALL use `"moduleResolution": "bundler"`, `"target": "ES2020"`, `"module": "ESNext"`. All type errors SHALL be resolved.

#### Scenario: Type check passes

- **WHEN** `yarn typecheck` is run
- **THEN** zero type errors are reported

### Requirement: ESLint flat config

ESLint SHALL use flat config format (`eslint.config.js`). `.eslintrc.yml` SHALL be removed. Config SHALL include `eslint-config-love`, `eslint-config-prettier`, `eslint-plugin-react`, `eslint-plugin-prettier`.

#### Scenario: Lint passes

- **WHEN** `yarn lint` is run
- **THEN** zero errors are reported

#### Scenario: Format check passes

- **WHEN** `yarn format --check` is run
- **THEN** all files are formatted according to Prettier v3 rules
