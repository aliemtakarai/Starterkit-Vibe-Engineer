import { CommandBar } from './components/CommandBar'
import {
  ArrowUpRightIcon,
  FileCodeIcon,
  FolderIcon,
  LayersIcon,
  SparkleIcon,
} from './components/Icons'
import { StarterChecklist } from './components/StarterChecklist'
import { ThemeToggle } from './components/ThemeToggle'
import { Badge } from './components/ui/Badge'
import { Card } from './components/ui/Card'
import {
  CHECKLIST_ITEMS,
  COMMAND_ITEMS,
  PROJECT_ENTRIES,
  RESOURCE_LINKS,
  STACK_ITEMS,
} from './data/starterContent'

export default function App() {
  return (
    <div className="min-h-svh bg-surface text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-foreground focus:shadow-md focus:outline-hidden"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-border/80 bg-surface/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 rounded-lg text-sm font-semibold tracking-tight text-foreground focus:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <span className="flex size-8 items-center justify-center rounded-xl bg-accent text-accent-foreground shadow-xs">
              <SparkleIcon className="size-4" />
            </span>
            <span>starter-vibe-engineer</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm text-muted md:flex"
          >
            <a
              href="#stack"
              className="rounded-md transition-colors hover:text-foreground focus:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Stack
            </a>
            <a
              href="#workspace"
              className="rounded-md transition-colors hover:text-foreground focus:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Workspace
            </a>
            <a
              href="#resources"
              className="rounded-md transition-colors hover:text-foreground focus:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Docs
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Badge variant="success" className="hidden sm:inline-flex">
              <span
                className="size-1.5 rounded-full bg-success"
                aria-hidden="true"
              />
              Ready to build
            </Badge>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="main-content">
        <section
          id="top"
          className="relative overflow-hidden border-b border-border"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_40%,transparent_100%)]"
          />

          <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="flex justify-center">
                <Badge variant="accent">
                  React 19 · TypeScript 6 · Vite 8 · Tailwind v4
                </Badge>
              </div>

              <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                A sharp, modern starter built to ship fast.
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">
                Start editing{' '}
                <code className="rounded-md border border-border bg-code-bg px-1.5 py-0.5 font-mono text-sm text-foreground">
                  src/App.tsx
                </code>{' '}
                to see instant HMR updates. Strict TypeScript, type-aware ESLint,
                semantic Tailwind v4 tokens, and reusable UI primitives are
                already wired up.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="#workspace"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-accent px-5 text-sm font-medium text-accent-foreground shadow-xs transition-colors motion-reduce:transition-none hover:bg-accent-hover focus:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  Start building
                </a>
                <a
                  href="#stack"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface-elevated px-5 text-sm font-medium text-foreground shadow-xs transition-colors motion-reduce:transition-none hover:border-border-strong hover:bg-surface-subtle focus:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <LayersIcon />
                  Explore stack
                </a>
              </div>
            </div>

            <div className="mx-auto mt-12 max-w-2xl">
              <CommandBar commands={COMMAND_ITEMS} />
            </div>
          </div>
        </section>

        <section
          id="stack"
          aria-labelledby="stack-heading"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Pre-configured stack
            </p>
            <h2
              id="stack-heading"
              className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              Everything tuned for velocity and craft
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              Zero boilerplate bloat—just current-generation tooling, strict
              defaults, and clean design tokens out of the box.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STACK_ITEMS.map((item) => (
              <Card key={item.id} interactive className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    {item.name}
                  </h3>
                  <Badge variant="neutral">{item.version}</Badge>
                </div>
                <p className="flex-1 text-sm leading-relaxed text-muted">
                  {item.summary}
                </p>
                <p className="border-t border-border pt-3 text-xs font-medium text-accent">
                  {item.highlight}
                </p>
              </Card>
            ))}
          </div>
        </section>

        <section
          id="workspace"
          aria-labelledby="workspace-heading"
          className="border-y border-border bg-surface-subtle/50"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                Workspace map
              </p>
              <h2
                id="workspace-heading"
                className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                Know where to start
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                Follow the checklist to verify your workflow or jump straight
                into the key files below.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <StarterChecklist items={CHECKLIST_ITEMS} />

              <Card className="flex flex-col gap-4">
                <div>
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    Project layout
                  </h3>
                  <p className="text-xs text-muted">
                    Key files and folders included in this starter repository.
                  </p>
                </div>

                <ul className="divide-y divide-border">
                  {PROJECT_ENTRIES.map((entry) => (
                    <li
                      key={entry.id}
                      className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                    >
                      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-subtle text-accent">
                        {entry.kind === 'folder' ? (
                          <FolderIcon className="size-3.5" />
                        ) : (
                          <FileCodeIcon className="size-3.5" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <code className="block truncate font-mono text-xs font-semibold text-foreground sm:text-sm">
                          {entry.path}
                        </code>
                        <p className="text-xs leading-relaxed text-muted">
                          {entry.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </section>

        <section
          id="resources"
          aria-labelledby="resources-heading"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                References
              </p>
              <h2
                id="resources-heading"
                className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
              >
                Documentation &amp; guides
              </h2>
            </div>
            <p className="text-sm text-muted">
              Official manuals for the core libraries in this repo.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {RESOURCE_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface-elevated p-5 shadow-xs transition-colors motion-reduce:transition-none hover:border-border-strong hover:bg-surface-subtle/60 focus:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-foreground group-hover:text-accent">
                      {link.label}
                    </span>
                    <ArrowUpRightIcon className="text-muted transition-transform motion-reduce:transition-none group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </div>
                  <p className="text-xs leading-relaxed text-muted">
                    {link.description}
                  </p>
                </div>
                <span className="truncate font-mono text-xs text-muted/80">
                  {link.href.replace(/^https:\/\//, '')}
                </span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-surface-subtle/40">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-xs text-muted sm:flex-row sm:px-6 lg:px-8">
          <p>
            <span className="font-medium text-foreground">
              starter-vibe-engineer
            </span>{' '}
            · Built with React 19, TypeScript 6, Vite 8, and Tailwind CSS v4.
          </p>
          <a
            href="#top"
            className="rounded-md font-medium text-muted transition-colors hover:text-foreground focus:outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Back to top
          </a>
        </div>
      </footer>
    </div>
  )
}
