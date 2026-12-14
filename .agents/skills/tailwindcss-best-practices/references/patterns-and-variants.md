# Variants, Class Merging, Layout, and State Patterns

## 1. Static Variant Maps (Scanner-Safe)

Always spell out full utility class strings so Tailwind's static scanner detects every class:

```ts
// Avoid: Tailwind cannot statically detect interpolated classes
const bad = `bg-${tone}-100 text-${tone}-800 border-${tone}-200`;

// Prefer: Complete literal strings in a static lookup map
const TONE_CLASSES = {
  info: 'bg-sky-50 text-sky-900 border-sky-200',
  success: 'bg-emerald-50 text-emerald-900 border-emerald-200',
  warning: 'bg-amber-50 text-amber-900 border-amber-200',
  danger: 'bg-rose-50 text-rose-900 border-rose-200',
} as const;

type Tone = keyof typeof TONE_CLASSES;
```

For truly continuous/unbounded values (progress percentage, virtualized row offset, dynamic grid column counts), use inline `style` or CSS custom properties (`style={{ width: `${percent}%` }}`) rather than generating arbitrary classes.

## 2. Safe Class Merging for Reusable Components

In CSS, the **order of rules in the generated stylesheet** determines which utility wins—not the order in the HTML `class` attribute. Passing `className="p-2"` into a component with `"p-6"` may silently fail to override `p-6`.

Two reliable strategies:
1. **`cn` helper (`clsx` + `tailwind-merge`)** when the project installs `tailwind-merge`:
   ```ts
   import { clsx, type ClassValue } from 'clsx';
   import { twMerge } from 'tailwind-merge';

   export function cn(...inputs: ClassValue[]) {
     return twMerge(clsx(inputs));
   }
   ```
   - Note: If the project defines custom theme utilities (like custom font sizes `text-display`), ensure `tailwind-merge` is configured (or on a v4-compatible version) so it does not misclassify custom tokens.
2. **Disjoint variant props** (zero extra dependencies):
   Keep mutually exclusive utilities inside variant maps (`size: { sm: 'px-2.5 py-1 text-xs', md: 'px-4 py-2 text-sm' }`) so conflicting classes are never applied simultaneously.

## 3. Data-Attribute & Stateful Styling (`group`, `peer`, `has-*`)

Reduce JS state boilerplate by leaning on CSS state variants:

- **`data-*` and `aria-*` variants:**
  `data-[state=open]:rotate-180`, `aria-[current=page]:font-semibold`, `aria-invalid:border-danger`
- **Named `group` and `peer`** (always name them when nesting to prevent unintended bleed):
  ```html
  <div class="group/card rounded-xl border border-border p-4">
    <h3 class="group-hover/card:text-accent transition-colors">Title</h3>
  </div>
  ```
- **`:has()` (`has-*`) for parent styling based on descendant state:**
  ```html
  <label class="flex items-center gap-3 rounded-lg border border-border p-3 has-[:checked]:border-accent has-[:focus-visible]:ring-2">
    <input type="radio" class="sr-only" />
    <span>Standard Shipping</span>
  </label>
  ```

## 4. Layout and Spacing Conventions

- **Use `gap-*` on flex/grid containers** instead of margins on individual children.
- **Keep reusable primitives margin-free:** Let parent layouts position components via `gap`, padding, or wrapper classes.
- **Container queries for portable components:**
  ```html
  <article class="@container rounded-xl border border-border p-4">
    <div class="flex flex-col gap-4 @md:flex-row @md:items-center">
      <img class="size-20 shrink-0 rounded-lg object-cover" src="..." alt="..." />
      <div class="min-w-0 flex-1">
        <h3 class="truncate font-semibold">Card Title</h3>
      </div>
    </div>
  </article>
  ```
  *(Note `min-w-0` on flex/grid children so `truncate` and text wrapping work inside flex rows without overflowing.)*
- **Use logical properties when supporting RTL or internationalized UIs:** `ps-*`/`pe-*`, `ms-*`/`me-*`, `start-*`/`end-*`, `text-start`/`text-end` instead of `pl-*`/`pr-*`, `left-*`/`right-*`.
- **Use `size-*`** shorthand when width and height are identical (`size-5` instead of `w-5 h-5`).

## 5. Keeping Long Class Lists Readable

- Follow a consistent class order (prefer `prettier-plugin-tailwindcss` if the project uses Prettier; otherwise order manually: layout/positioning → sizing/spacing → typography → backgrounds/borders/effects → transitions → interactive/responsive variants).
- Extract base + variant constants above the component when a single element's class list grows past ~2 lines or branches across multiple props.
