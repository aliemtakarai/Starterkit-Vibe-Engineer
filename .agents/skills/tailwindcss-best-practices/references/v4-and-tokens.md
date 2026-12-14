# Tailwind v4 vs v3, Semantic Tokens, and Dark Mode

## 1. Tailwind CSS v4 (CSS-First Configuration)

In Tailwind v4, configuration lives directly in CSS rather than `tailwind.config.js`:

```css
@import "tailwindcss";

/* Optional: class/attribute-based dark mode instead of prefers-color-scheme */
@custom-variant dark (&:where(.dark, .dark *, [data-theme="dark"], [data-theme="dark"] *));

:root {
  --surface: oklch(0.99 0 0);
  --surface-subtle: oklch(0.96 0.005 250);
  --foreground: oklch(0.18 0.01 250);
  --muted: oklch(0.48 0.015 250);
  --border: oklch(0.88 0.008 250);
  --accent: oklch(0.55 0.22 260);
  --accent-foreground: oklch(0.99 0 0);
}

.dark {
  --surface: oklch(0.15 0.01 250);
  --surface-subtle: oklch(0.2 0.012 250);
  --foreground: oklch(0.96 0.005 250);
  --muted: oklch(0.7 0.015 250);
  --border: oklch(0.28 0.012 250);
  --accent: oklch(0.68 0.2 260);
  --accent-foreground: oklch(0.14 0.01 250);
}

/* Map CSS variables to Tailwind theme tokens */
@theme inline {
  --color-surface: var(--surface);
  --color-surface-subtle: var(--surface-subtle);
  --color-foreground: var(--foreground);
  --color-muted: var(--muted);
  --color-border: var(--border);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
}
```

Key v4 conventions:
- Use **`@theme inline`** when mapping a theme token to another runtime CSS variable (like dark-mode variables) so Tailwind resolves the runtime variable properly rather than flattening it at build time.
- Use **`@utility`** instead of `@layer utilities` to register custom utilities that automatically work with variants (`hover:`, `md:`, `dark:`):
  ```css
  @utility scrollbar-none {
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
  }
  ```
- Remember v4 utility renames if migrating from v3:
  - `shadow-sm` → `shadow-xs`, `shadow` → `shadow-sm`
  - `rounded-sm` → `rounded-xs`, `rounded` → `rounded-sm`
  - `outline-none` → `outline-hidden` (for keeping forced-colors outline) or `outline-0`
  - `ring` default width changed from `3px` to `1px` (use `ring-3` if you want 3px)
  - `bg-opacity-*` / `text-opacity-*` removed → use slash syntax (`bg-black/50`, `text-foreground/80`)
  - Important modifier moved to trailing position: `bg-red-500!` (v4) instead of `!bg-red-500` (v3).

## 2. Tailwind CSS v3 (Config-File Architecture)

In Tailwind v3 projects (`tailwind.config.{js,ts}`):
- Put semantic tokens under `theme.extend` (never overwrite `theme.colors` unless intentionally replacing the full default palette).
- To keep opacity modifiers working (`bg-accent/20`) with CSS variables in v3, store channels (`--accent: 59 130 246;`) and reference them as `rgb(var(--accent) / <alpha-value>)` (or `hsl(var(--accent) / <alpha-value>)`).
- Keep `content` globs tight and accurate (include shared UI packages/monorepo paths if components live outside `src/`).

## 3. Semantic Token Layering

Separate **primitive palette tokens** from **semantic role tokens**:
- **Primitives:** raw colors/scales (`--blue-600`, `--neutral-900`).
- **Semantic roles:** intent-based names (`surface`, `surface-elevated`, `foreground`, `muted`, `border`, `accent`, `danger`, `success`).

Components consume semantic tokens (`bg-surface text-foreground border-border`). Switching themes, high-contrast modes, or rebranding then requires updating only token definitions—not hunting down hundreds of `dark:bg-slate-800` classes.

## 4. When `@layer base` vs `@apply` Makes Sense

- **`@layer base`**: Global typography defaults, focus styles, document background/foreground colors (`body { @apply bg-surface text-foreground antialiased; }`).
- **Uncontrolled HTML (Markdown / CMS / third-party widgets)**: Style via a scoped wrapper class or typography plugin rather than polluting global element selectors.
- **Avoid**: Putting layout classes like `flex`, `mt-6`, or component variants into custom CSS files with `@apply` when your UI framework already supports reusable components.
