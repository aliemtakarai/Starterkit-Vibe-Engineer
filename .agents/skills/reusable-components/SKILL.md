---
name: reusable-components
description: >-
  General-purpose guide for designing, building, and refactoring reusable React
  UI components and design-system primitives. Use when creating shared
  components, extracting repeated UI into reusable abstractions, designing
  component prop APIs, or improving component composability, flexibility, and
  accessibility in any React project.
---

# Reusable React Components

Framework- and styling-agnostic workflow for crafting durable, composable, and accessible reusable React components. Adapt implementation details (styling mechanism, React 18 vs 19 ref syntax, TypeScript vs JavaScript) to the host project.

## Workflow

1. **Validate the Abstraction Boundary**
   - Inspect existing components in the project first so you extend or reuse instead of duplicating.
   - Apply the **Rule of Three** (or a clear design-system contract): avoid extracting speculative one-off abstractions before requirements stabilize.
   - Separate **UI primitives** (domain-agnostic: `Button`, `Modal`, `Tabs`, `Input`, `Card`) from **feature/domain components** (`InvoiceTable`, `CheckoutSummary`). Never leak business logic, API calls, or router coupling into UI primitives.

2. **Choose the Right Composition Pattern**
   Select the simplest pattern that satisfies real variation needs:

   | Need | Pattern | Example |
   | :--- | :--- | :--- |
   | Simple wrapper / single content area | `children` + minimal props | `<Button>`, `<Badge>`, `<Card>` |
   | 2–4 distinct structural regions | Named slot props (`React.ReactNode`) | `<Alert icon={...} actions={...}>` |
   | Multi-part stateful UI with flexible layout | Compound components (shared scoped Context) | `<Tabs>`, `<Accordion>`, `<Dialog>` |
   | Shared behavior, totally custom markup | Headless hook (or render prop) | `useDisclosure`, `useCombobox` |
   | Changing underlying host element (`a` vs `button`) | Polymorphic `as` or `asChild` (only when truly needed) | `<Button as="a" href="...">` |

3. **Design a Predictable, Ergonomic Prop API**
   - **Prefer composition over configuration:** Replace chains of boolean/config props (`showHeader`, `headerIcon`, `footerAlign`, `hasCloseButton`) with composable children or subcomponents.
   - **Mirror native HTML APIs:** Match standard attribute names (`disabled`, `type`, `name`, `required`, `aria-*`, `onClick`) instead of inventing aliases (`isDisabled`, `handleClick`) unless the project explicitly standardizes on them.
   - **Extend and forward native props:** Spread remaining HTML attributes (`...rest`) onto the primary semantic element so callers can attach `id`, `data-*`, `aria-*`, and event handlers without modifying the component.
   - **Support `ref` forwarding:** Accept `ref` as a regular prop in React 19+ (or wrap with `React.forwardRef` in React 18).
   - **Support controlled and uncontrolled usage** for stateful inputs/widgets (`value` + `onChange` AND `defaultValue`), keeping a single clear contract.
   - **Use discriminated unions** for mutually exclusive prop combinations so invalid usage fails at compile time.

4. **Decouple Layout and Styling**
   - **No baked-in outer margins:** A reusable component controls its *internal* padding, gap, and visual styles; the parent controls *external* spacing and positioning.
   - **Allow safe style overrides:** Always accept `className` (and `style` where appropriate) and merge it cleanly with internal classes using the project's convention (e.g., `clsx`/`cn`, CSS Modules array join, or styled-system props).
   - **Expose semantic variants, not raw styling props:** Prefer `variant="primary" | "secondary" | "danger"` and `size="sm" | "md" | "lg"` over arbitrary color/pixel props.
   - **Use design tokens / CSS custom properties** when available in the host project instead of hardcoded hex values or magic numbers.

5. **Build Accessibility In by Default**
   - Start with the right native element (`<button type="button">`, `<a href>`, `<dialog>`, `<input>`, `<label>`).
   - Wire accessible relationships automatically using React's `useId()` (`htmlFor`/`id`, `aria-describedby`, `aria-labelledby`, `aria-controls`).
   - Support full keyboard interaction (Tab order, Enter/Space activation, Escape to dismiss, Arrow keys for composite widgets like Tabs/Menu/Listbox) and visible focus styles.
   - Handle `disabled`, `loading`/`aria-busy`, and `invalid`/`aria-invalid` states cleanly without trapping focus or hiding errors from assistive tech.

6. **Keep Exports Clean and Documented**
   - Provide sensible defaults for optional props (e.g., `<button type="button">` so buttons inside forms don't accidentally submit).
   - Keep public prop types exported alongside the component (e.g., `export interface ButtonProps`).
   - Add concise JSDoc comments on non-obvious props or variants so IDE autocomplete serves as live documentation.

## Common Anti-Patterns

| Anti-Pattern | Problem | Fix |
| :--- | :--- | :--- |
| Boolean prop explosion (`isPrimary`, `isSmall`, `isRounded`, `isOutline`) | Combinatorial states, contradictory flags (`isPrimary` + `isDanger`) | Use explicit union props (`variant`, `size`) or composition |
| Config-object rendering (`items={[{ label, icon, badge, onClick }]}`) | Cannot customize markup or wrap items without endlessly adding config keys | Use compound components or `children` composition |
| Hardcoded outer `margin` on shared components | Breaks spacing whenever placed in a new layout context | Let parent containers own spacing (`gap`, layout wrappers, or `className`) |
| Swallowing native attributes or `ref` | Callers cannot add `aria-*`, `data-testid`, tooltips, or focus management | Extend native element props, spread `...rest`, and forward `ref` |
| Domain leakage into UI primitives | `Modal` imports auth store or fetches API data, blocking reuse | Keep primitives pure; wrap them in feature-specific components for domain logic |
| Premature polymorphism (`as` on everything) | Complex generic types and subtle runtime/a11y bugs | Add polymorphism only when a concrete use case requires swapping elements |

## Detailed References

Load these only when deeper patterns or code examples are needed:

- **Composition patterns (slots, compound components, headless hooks, polymorphism):** [composition-patterns.md](./references/composition-patterns.md)
- **Prop API design, controlled/uncontrolled state, refs, styling, and TypeScript:** [api-and-typing.md](./references/api-and-typing.md)
- **Accessibility essentials and behavior-driven testing checklist:** [accessibility-and-testing.md](./references/accessibility-and-testing.md)

## Verification Checklist

Before finishing a reusable component, verify:
- [ ] Component has zero hardcoded business/domain dependencies (if intended as a shared UI primitive).
- [ ] `className`, native HTML attributes (`aria-*`, `data-*`, event handlers), and `ref` work as expected on the root/primary element.
- [ ] No unintended side effects (e.g., `<button>` defaults to `type="button"`, overlays clean up listeners and restore focus on close).
- [ ] Edge cases render cleanly: empty/omitted optional slots, very long text (truncation/wrapping), disabled/loading/error states.
- [ ] Keyboard-only navigation and focus visibility work end-to-end.
- [ ] Typecheck, lint, and tests (covering controlled/uncontrolled modes, variants, and accessibility roles) pass.
