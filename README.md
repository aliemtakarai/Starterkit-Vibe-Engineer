# starter-vibe-engineer

A modern starter workspace built with **React 19**, **TypeScript 6**, **Vite 8**, and **Tailwind CSS v4** — pre-configured with strict type-aware ESLint rules, semantic OKLCH light/dark design tokens, reusable UI primitives, and AI-ready engineering conventions.

## Tech Stack

| Layer | Tooling | Highlights |
| --- | --- | --- |
| **UI** | React 19 | `<StrictMode>` enabled, modern hooks, `ref` as a standard prop |
| **Language** | TypeScript 6 | Bundler resolution, `verbatimModuleSyntax`, `erasableSyntaxOnly`, strict checks |
| **Build** | Vite 8 | Fast HMR via `@vitejs/plugin-react` and optimized production builds |
| **Styling** | Tailwind CSS v4 | CSS-first config via `@tailwindcss/vite`, semantic `@theme inline` tokens, dark mode |
| **Linting** | ESLint 10 | Flat config with `strictTypeChecked`, `stylisticTypeChecked`, `react-hooks`, and `react-refresh` |
| **Agent Skills** | `.agents/skills/` | On-demand playbooks for React, reusable components, and Tailwind CSS |

## Getting Started

Make sure you have **Node.js** and **npm** installed, then install dependencies and start the development server:

```bash
npm install
npm run dev
```

Edit `src/App.tsx` or `src/index.css` to see instant hot module replacement (HMR) updates in the browser.

## Available Scripts

Use `npm` for all package and script commands:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run lint` | Run ESLint 10 across the repository with strict type-checked rules |
| `npm run build` | Run `tsc -b` project typechecking and build the production bundle into `dist/` |
| `npm run preview` | Preview the built production bundle locally |

## Project Structure

```text
starter-vibe-engineer/
├── .agents/
│   └── skills/
│       ├── react-best-practices/       # React patterns, hooks, and performance guidelines
│       ├── reusable-components/        # Shared UI primitive design & composition guide
│       └── tailwindcss-best-practices/ # Tailwind v4 token architecture & styling guide
├── public/                             # Static assets served as-is
├── src/
│   ├── components/
│   │   ├── ui/                         # Domain-agnostic primitives (Badge, Button, Card)
│   │   ├── CommandBar.tsx              # Interactive command selector with clipboard copy
│   │   ├── Icons.tsx                   # Inline SVG icon components
│   │   ├── StarterChecklist.tsx        # Interactive first-run checklist with progress bar
│   │   └── ThemeToggle.tsx             # Light/dark theme switcher persisted in localStorage
│   ├── data/
│   │   └── starterContent.ts           # Typed content for the starter page
│   ├── lib/
│   │   └── cn.ts                       # Lightweight className concatenation helper
│   ├── App.tsx                         # Starter landing page entrypoint
│   ├── index.css                       # Tailwind v4 import, semantic tokens, and custom utilities
│   └── main.tsx                        # React 19 root mount with <StrictMode>
├── AGENTS.md                           # Project rules and verification standards for coding agents
├── eslint.config.js                    # ESLint 10 flat configuration
├── index.html                          # HTML shell
├── tsconfig.json                       # TypeScript project references
├── tsconfig.app.json                   # App TypeScript config (ES2023, bundler mode)
├── tsconfig.node.json                  # Node/Vite config TypeScript settings
└── vite.config.ts                      # Vite + React + Tailwind v4 plugin configuration
```

## Styling & Theming

Tailwind CSS v4 is integrated via `@tailwindcss/vite` with a CSS-first configuration in `src/index.css`:

- **Semantic OKLCH tokens** (`--surface`, `--foreground`, `--muted`, `--border`, `--accent`, `--success`, `--ring`, etc.) are mapped to Tailwind utilities through `@theme inline`.
- **Light and dark modes** work automatically via `prefers-color-scheme` and can be toggled manually via `ThemeToggle` (which sets `data-theme="light" | "dark"` on `<html>` and persists the choice in `localStorage`).
- **Custom variants & utilities** are defined directly in CSS using `@custom-variant` and `@utility` (no legacy `tailwind.config.*` file).

## Code Quality & Conventions

Project rules are documented in `AGENTS.md` and enforced by TypeScript and ESLint:

- Use `import type` / `export type` for type-only imports and exports (`verbatimModuleSyntax`).
- Avoid non-erasable TypeScript syntax such as `enum`, `namespace`, or parameter properties (`erasableSyntaxOnly`).
- Avoid `any`; prefer explicit types, generics, or `unknown` with type narrowing.
- Keep `src/components/ui/` domain-agnostic and composable, accepting `ref` as a standard prop in React 19.
- Before finishing changes, verify both linting and the production build:

```bash
npm run lint && npm run build
```
