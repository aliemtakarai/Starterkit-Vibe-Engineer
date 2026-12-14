---
name: tailwindcss-best-practices
description: >-
  General-purpose Tailwind CSS engineering guidelines, token architecture, and
  review workflow. Use when styling UI, configuring themes and design tokens,
  organizing utility classes, handling variants and class merging, building
  responsive or accessible layouts, or refactoring Tailwind CSS v3/v4 code in
  any project.
---

# Tailwind CSS Best Practices

Framework-agnostic workflow for writing maintainable, scalable, and accessible Tailwind CSS. Adapt syntax and tooling to the host project's Tailwind version (v4 vs v3), styling helpers, and component framework.

## Workflow

1. **Detect Project Setup First**
   - Check `package.json` and global CSS entrypoints to determine:
     - **Tailwind v4** (`@import "tailwindcss"`, `@theme`, `@tailwindcss/vite` or `@tailwindcss/postcss`) vs **Tailwind v3** (`tailwind.config.*`, `@tailwind base/components/utilities`).
     - Existing helpers (`clsx`, `tailwind-merge`, `class-variance-authority`, `prettier-plugin-tailwindcss`).
     - Existing semantic design tokens, CSS custom properties, and dark mode strategy (`class`/attribute vs `media`).
   - Follow the project's established conventions instead of mixing v3 and v4 idioms or introducing redundant libraries.

2. **Stay Utility-First; Reuse via Components, Not `@apply`**
   - Apply utilities directly in markup and encapsulate repetition in components/partials rather than recreating CSS class abstractions with `@apply`.
   - Reserve `@apply` (or custom CSS in `@layer base` / `@layer components` / `@utility`) for base element defaults, rich-text/prose content you do not render component-by-component, or styling third-party library DOM.
   - Avoid wrapping single-use elements in custom CSS classes just to shorten HTML—extract a subcomponent when markup becomes noisy.

3. **Prefer Semantic Design Tokens Over Arbitrary Values**
   - Use the scale (`p-4`, `gap-3`, `text-sm`, `rounded-lg`) and semantic tokens (`bg-surface`, `text-foreground`, `border-border`) over raw palette shades and magic numbers (`p-[13px]`, `text-[#4a5568]`).
   - When an arbitrary value (`[...]`) is needed more than once—or represents a brand color, font, spacing step, or radius—promote it into `@theme` (v4) or `theme.extend` (v3).
   - Drive light/dark themes through semantic CSS variables so components stay theme-agnostic instead of duplicating `dark:...` utilities on every element.

4. **Keep Class Names Statically Detectable**
   - Tailwind scans source files as plain text. **Never** build utility names via string interpolation or concatenation (e.g., `` `bg-${color}-500` `` or `` `grid-cols-${count}` ``).
   - Map dynamic props/state to lookup objects containing **complete, literal** class strings, or use inline CSS variables (`style={{ '--cols': count }}`) for truly unbounded numeric values.

5. **Build Mobile-First and Container-Aware Layouts**
   - Write unprefixed styles for the smallest viewport, then layer upward (`sm:`, `md:`, `lg:`, `xl:`).
   - Prefer **container queries** (`@container` with `@sm:`, `@md:`, `@lg:`) for reusable components (cards, sidebars, widgets) whose layout depends on their parent container rather than the browser window.
   - Prefer Flexbox/Grid `gap-*` over child margin utilities (`space-x-*`/`space-y-*` where flex/grid wrapping is involved), and keep outer margins out of reusable components.

6. **Handle Variants, Overrides, and Conflicts Safely**
   - Define variants via clean lookup maps, `cva`, or `data-*` attributes (`data-[state=open]:...`, `data-[variant=primary]:...`) rather than deeply nested ternary chains.
   - When allowing caller `className` overrides on reusable components, remember plain string concatenation does **not** resolve Tailwind specificity conflicts (`p-4` + `p-2` depends on stylesheet order, not class attribute order). Use `tailwind-merge` (commonly wrapped as `cn(...)`) if installed, or keep conflicting utilities mutually exclusive in variant maps.
   - Avoid `!` (`!important`) modifiers as a band-aid for specificity bugs—fix the conflicting utility instead.

7. **Bake In Interactive States and Accessibility**
   - Always style `:focus-visible` (`focus-visible:outline-2 focus-visible:outline-offset-2` or `focus-visible:ring-2`) whenever removing default outlines (`focus:outline-none`). Never strip focus rings without an accessible replacement.
   - Respect motion preferences with `motion-safe:` / `motion-reduce:` for non-essential animations and transitions.
   - Use `sr-only` (and `not-sr-only` on focus for skip links) for assistive-only labels, and style ARIA/disabled states explicitly (`disabled:opacity-50 disabled:pointer-events-none`, `aria-expanded:`, `aria-invalid:`).

## Common Anti-Patterns

| Anti-Pattern | Problem | Fix |
| :--- | :--- | :--- |
| Dynamic class interpolation (`` `text-${color}-600` ``) | Scanner misses the class; purged from production CSS | Use a static record mapping keys to complete class strings |
| Heavy `@apply` everywhere | Bloats CSS bundle, loses locality, recreates legacy CSS coupling | Extract a reusable component/partial; use utilities directly |
| Arbitrary value sprawl (`w-[342px]`, `bg-[#1e293b]`) | Breaks visual consistency and themeability | Use theme scale or define semantic tokens in `@theme` / `theme.extend` |
| Unresolved class override collisions (`px-4 ${className}`) | Stylesheet order wins arbitrarily over caller intent | Resolve via `tailwind-merge` (`cn`) or keep conflicting variants disjoint |
| Repeating `bg-white dark:bg-zinc-900` on every element | High maintenance, easy to miss dark-mode contrast issues | Define semantic CSS variable tokens (`bg-surface`, `text-muted`) |
| `outline-none` without `focus-visible:` replacement | Breaks keyboard accessibility | Pair `focus:outline-none` with a high-contrast `focus-visible:` ring/outline |
| `!` (`!important`) modifier overuse | Escalates specificity wars and breaks caller overrides | Remove conflicting base utilities or fix merge order |
| Applying `max-*` desktop-first overrides everywhere | Harder to reason about cascading breakpoints | Write mobile-first base styles and enhance upward (`sm:`, `md:`, `lg:`) |

## Detailed References

Load these only when deeper guidance or examples are needed:

- **Tailwind v4 vs v3 configuration, `@theme` tokens, dark mode, and custom utilities:** [v4-and-tokens.md](./references/v4-and-tokens.md)
- **Static variant maps, safe class merging, container queries, and `group`/`peer`/`has-*` patterns:** [patterns-and-variants.md](./references/patterns-and-variants.md)
- **Accessibility states, motion, contrast, and scanning/build performance:** [accessibility-and-performance.md](./references/accessibility-and-performance.md)

## Verification Checklist

Before finishing Tailwind CSS changes, verify:
- [ ] Production build succeeds and no dynamically referenced classes are missing from generated CSS.
- [ ] Zero interpolated/partial utility class names exist in templates or JS/TS files.
- [ ] Responsive layouts work across narrow mobile, tablet, and desktop widths without horizontal overflow.
- [ ] Light/dark themes (if supported) maintain readable contrast via semantic tokens.
- [ ] Keyboard focus rings, disabled states, hover/active states, and `prefers-reduced-motion` behave cleanly.
- [ ] Class ordering and formatting conform to the project's linter/formatter setup.
