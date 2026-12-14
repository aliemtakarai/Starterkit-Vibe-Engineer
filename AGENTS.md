# AGENTS.md

Project instructions and conventions for coding agents working in `starter-vibe-engineer`.

## Tech Stack

- **Package Manager / Runner:** npm
- **Framework:** React 19 (`<StrictMode>` enabled in `src/main.tsx`)
- **Language:** TypeScript 6 (bundler mode)
- **Build Tool:** Vite 8 (`@vitejs/plugin-react`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Linting:** ESLint 10 flat config (`typescript-eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

## Commands

Use `npm` for all package and script operations (do not introduce `bun`/`yarn`/`pnpm` lockfiles):

```bash
npm install        # Install dependencies
npm run dev        # Start Vite dev server with HMR
npm run lint       # Run ESLint across the repository
npm run build      # Typecheck (tsc -b) and build production bundle (vite build)
npm run preview    # Preview the production build locally
```

## Project Layout

- `src/` — Application source code (`main.tsx`, `App.tsx`, `index.css`, `assets/`)
- `public/` — Static assets served as-is
- `.agents/skills/` — Reusable agent skills (loaded on demand)
- `vite.config.ts` — Vite + React + Tailwind v4 plugin configuration
- `eslint.config.js` — ESLint flat configuration
- `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json` — TypeScript project references

## Workspace Skills

Consult the matching skill in `.agents/skills/` before making substantive changes in its domain:

- **React components, hooks, state, effects, or performance:** `.agents/skills/react-best-practices/SKILL.md`
- **Designing or extracting shared/reusable UI components:** `.agents/skills/reusable-components/SKILL.md`
- **Tailwind CSS styling, themes, tokens, or responsive layouts:** `.agents/skills/tailwindcss-best-practices/SKILL.md`

## Project-Specific Rules

### TypeScript (`tsconfig.app.json`)
- **`verbatimModuleSyntax` is enabled:** Always use `import type` / `export type` for type-only imports and exports.
- **`erasableSyntaxOnly` is enabled:** Do **not** use TypeScript `enum`, `namespace`, or constructor parameter properties. Use `as const` objects and string/discriminated unions instead.
- **`noUnusedLocals` and `noUnusedParameters` are enabled:** Keep code free of unused variables, imports, and parameters.
- **Never use the `any` type:** Do not use explicit or implicit `any` (including `as any`). Use `unknown` with type narrowing, generics, or explicit interfaces/types instead, and avoid unnecessary type assertions.

### React 19
- Accept `ref` as a standard prop on function components instead of wrapping with `React.forwardRef`.
- Keep renders pure and effects idempotent with cleanup so everything behaves cleanly under `<StrictMode>`.
- Respect `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh` (avoid mixing unrelated non-component exports in component files when it breaks Fast Refresh).

### Tailwind CSS v4
- Tailwind v4 is configured via `@tailwindcss/vite` (CSS-first). Do **not** create a legacy v3 `tailwind.config.*` file—define tokens with `@theme` / `@theme inline`, custom variants with `@custom-variant`, and custom utilities with `@utility` in CSS.
- Ensure `@import "tailwindcss";` is loaded in the main stylesheet (`src/index.css`) before relying on Tailwind utilities.
- Keep all utility class names statically detectable (never assemble class names with string interpolation).

### Scope & Dependencies
- Prefer existing project dependencies and native web/React APIs before adding new packages.
- Keep edits focused on the user's request and avoid unrelated formatting churn.

## Verification

Before completing any code change:
1. Run `npm run lint` and fix all errors and warnings.
2. Run `npm run build` to verify both `tsc -b` typechecking and the Vite production bundle succeed cleanly.
