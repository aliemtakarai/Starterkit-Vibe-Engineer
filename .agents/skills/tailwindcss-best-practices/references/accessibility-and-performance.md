# Accessibility and Performance in Tailwind CSS

## 1. Focus Visibility and Keyboard UX

- **Never use `outline-none` alone.** Always pair it with a clear `:focus-visible` indicator:
  ```html
  <button class="rounded-md px-4 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
    Save
  </button>
  ```
- Prefer `focus-visible:` over `focus:` for buttons/links so mouse clicks do not flash distracting rings while keyboard users always get crisp indicators.
- Use `focus-within:` on composite wrappers (e.g., input groups with prefix/suffix icons) so the whole control highlights cleanly when the inner input is focused.
- In Windows High Contrast / `forced-colors` mode, `outline` remains visible whereas `box-shadow` (`ring-*`) is stripped; prefer `outline-*` or include `forced-colors:outline` alongside custom focus rings.

## 2. Motion Preferences

Wrap decorative animations and large transitions so users with vestibular sensitivities aren't harmed:

```html
<div class="transition-transform duration-200 motion-reduce:transition-none">
  ...
</div>

<span class="motion-safe:animate-spin">...</span>
```

## 3. Screen-Reader and Touch Ergonomics

- Use `sr-only` for accessible text inside icon-only controls (or pair with `aria-label`), and `sr-only focus:not-sr-only` for "Skip to main content" links.
- Ensure interactive targets have comfortable hit areas (aim for at least `min-h-10 min-w-10` / ~40–44px on touch devices, or use a pseudo-element hit area expander when the visual icon must stay small).
- Use `tabular-nums` (`font-variant-numeric: tabular-nums`) on numeric counters, prices, timers, and table columns so digits align without horizontal jitter.
- Use `text-balance` on short multi-line headings and `text-pretty` on body copy to prevent awkward orphans.

## 4. Scanning and Build Performance

- **Avoid giant safelists:** Only safelist classes that genuinely come from external CMS/database content; otherwise prefer static variant maps in code.
- **Avoid `@apply` inside large component CSS files** (especially in CSS Modules or per-component `<style>` blocks): each `@apply` duplicates declarations in output CSS and slows rebuilds.
- **Keep v4 source scanning clean:** Tailwind v4 automatically ignores `.gitignore` entries and binary files; if a workspace has large generated directories not in `.gitignore`, exclude them with `@source not "..."` (and explicitly include external shared UI packages with `@source "../packages/ui"` when needed).
- **Avoid universal transition-all:** Prefer specific transition utilities (`transition-colors`, `transition-opacity`, `transition-transform`) over `transition-all` to prevent unintended layout animations and improve frame performance.
