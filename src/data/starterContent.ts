export interface StackItem {
  readonly id: string
  readonly name: string
  readonly version: string
  readonly summary: string
  readonly highlight: string
}

export interface ProjectEntry {
  readonly id: string
  readonly path: string
  readonly kind: 'file' | 'folder'
  readonly description: string
}

export interface CommandItem {
  readonly id: string
  readonly label: string
  readonly command: string
  readonly description: string
}

export interface ChecklistItem {
  readonly id: string
  readonly title: string
  readonly detail: string
}

export interface ResourceLink {
  readonly id: string
  readonly label: string
  readonly description: string
  readonly href: string
}

export const STACK_ITEMS: readonly StackItem[] = [
  {
    id: 'react',
    name: 'React',
    version: 'v19',
    summary: 'StrictMode enabled with modern hooks and ref-as-a-prop function components.',
    highlight: 'Pure renders & clean effects',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    version: 'v6',
    summary: 'Bundler resolution with verbatimModuleSyntax, erasableSyntaxOnly, and zero any.',
    highlight: 'Strict type safety',
  },
  {
    id: 'vite',
    name: 'Vite',
    version: 'v8',
    summary: 'Instant dev server startup, fast HMR, and optimized production bundling.',
    highlight: 'Sub-second feedback loop',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    version: 'v4',
    summary: 'CSS-first setup via @tailwindcss/vite with semantic @theme inline tokens.',
    highlight: 'Light & dark themes built in',
  },
  {
    id: 'eslint',
    name: 'ESLint',
    version: 'v10',
    summary: 'Flat config with strictTypeChecked, react-hooks, and react-refresh guardrails.',
    highlight: 'Type-aware linting',
  },
  {
    id: 'skills',
    name: 'Workspace Skills',
    version: '3 loaded',
    summary: 'Curated React, reusable component, and Tailwind best-practice guides in .agents/.',
    highlight: 'AI-ready conventions',
  },
]

export const PROJECT_ENTRIES: readonly ProjectEntry[] = [
  {
    id: 'app',
    path: 'src/App.tsx',
    kind: 'file',
    description: 'Replace or extend this starter page to build your application.',
  },
  {
    id: 'css',
    path: 'src/index.css',
    kind: 'file',
    description: 'Tailwind v4 entrypoint and semantic light/dark design tokens.',
  },
  {
    id: 'ui',
    path: 'src/components/ui/',
    kind: 'folder',
    description: 'Domain-agnostic Button, Badge, and Card primitives ready to reuse.',
  },
  {
    id: 'skills',
    path: '.agents/skills/',
    kind: 'folder',
    description: 'On-demand engineering playbooks for React, components, and Tailwind.',
  },
  {
    id: 'agents',
    path: 'AGENTS.md',
    kind: 'file',
    description: 'Project rules, verification commands, and TypeScript/React standards.',
  },
]

export const COMMAND_ITEMS: readonly CommandItem[] = [
  {
    id: 'dev',
    label: 'Dev Server',
    command: 'npm run dev',
    description: 'Start the local Vite dev server with hot module replacement.',
  },
  {
    id: 'lint',
    label: 'Lint',
    command: 'npm run lint',
    description: 'Run ESLint 10 with strict type-checked TypeScript and React rules.',
  },
  {
    id: 'build',
    label: 'Build',
    command: 'npm run build',
    description: 'Run tsc -b project typechecking and emit the production Vite bundle.',
  },
  {
    id: 'preview',
    label: 'Preview',
    command: 'npm run preview',
    description: 'Serve the built dist/ output locally to inspect the production bundle.',
  },
]

export const CHECKLIST_ITEMS: readonly ChecklistItem[] = [
  {
    id: 'edit-app',
    title: 'Customize src/App.tsx',
    detail: 'Swap in your first feature view and watch instant HMR updates.',
  },
  {
    id: 'tune-tokens',
    title: 'Tune design tokens in src/index.css',
    detail: 'Adjust --accent, surfaces, and typography once for both light and dark modes.',
  },
  {
    id: 'build-primitives',
    title: 'Extend src/components/ui/',
    detail: 'Add shared inputs, dialogs, or badges using the reusable-components pattern.',
  },
  {
    id: 'verify-build',
    title: 'Verify with lint & build',
    detail: 'Run npm run lint && npm run build before committing changes.',
  },
]

export const RESOURCE_LINKS: readonly ResourceLink[] = [
  {
    id: 'react-docs',
    label: 'React 19 Docs',
    description: 'Hooks, Server/Client patterns, and React 19 APIs.',
    href: 'https://react.dev/',
  },
  {
    id: 'vite-docs',
    label: 'Vite Guide',
    description: 'Dev server, plugins, and production bundling.',
    href: 'https://vite.dev/guide/',
  },
  {
    id: 'tailwind-docs',
    label: 'Tailwind CSS v4',
    description: 'CSS-first @theme tokens, container queries, and utilities.',
    href: 'https://tailwindcss.com/docs',
  },
  {
    id: 'ts-docs',
    label: 'TypeScript Handbook',
    description: 'Strict typing, narrowing, and modern module syntax.',
    href: 'https://www.typescriptlang.org/docs/',
  },
]
