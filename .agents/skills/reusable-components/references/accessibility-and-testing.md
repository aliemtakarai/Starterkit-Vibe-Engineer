# Accessibility and Testing for Reusable Components

Reusable components multiply accessibility wins—or accessibility bugs—across the entire application. Bake accessibility into the primitive so every consumer gets it automatically.

## 1. Native Semantics First

- Use `<button type="button">` for actions and `<a href="...">` for navigation. Avoid clickable `<div>`/`<span>` elements.
- Use `<label htmlFor={id}>` paired with form controls; never rely on `placeholder` as a replacement for a label.
- Use native `<dialog>` or proper ARIA dialog semantics (`role="dialog"`, `aria-modal="true"`, `aria-labelledby`) for modals.

## 2. Stable ID Wiring with `useId`

Use React's `useId()` to generate SSR-safe unique IDs (falling back to a caller-supplied `id` when provided):

```tsx
const generatedId = useId();
const inputId = id ?? generatedId;
const hintId = hint ? `${inputId}-hint` : undefined;
const errorId = error ? `${inputId}-error` : undefined;
const describedBy = [errorId, hintId, ariaDescribedBy].filter(Boolean).join(' ') || undefined;
```

Wire `aria-describedby={describedBy}` and `aria-invalid={Boolean(error) || undefined}` automatically on form controls, and render error messages inside an element with `role="alert"` or `aria-live="polite"` when appropriate.

## 3. Keyboard Navigation and Focus Management

| Widget | Expected Keyboard Behavior |
| :--- | :--- |
| Button / Link | `Tab` focuses; `Enter` activates link/button; `Space` activates button |
| Dialog / Modal | Focus moves inside on open; `Tab`/`Shift+Tab` stays trapped inside; `Escape` closes; focus returns to the trigger on close |
| Tabs | `Tab` enters tab list; `ArrowLeft`/`ArrowRight` (or `ArrowUp`/`ArrowDown` for vertical) moves between tabs; `Home`/`End` jumps to first/last |
| Menu / Listbox | `ArrowUp`/`ArrowDown` moves active item; `Enter`/`Space` selects; `Escape` closes and restores focus |
| Disclosure / Accordion | `Enter`/`Space` toggles panel; trigger exposes `aria-expanded` and `aria-controls` |

Additional rules:
- Never remove focus outlines (`outline: none`) without providing a clearly visible `:focus-visible` replacement.
- Respect `prefers-reduced-motion` for transitions and animations.
- For loading buttons, consider `aria-busy="true"` and keeping the button focusable (preventing duplicate activation) rather than abruptly removing focus.

## 4. Testing Reusable Components

Test the **public contract and user-observable behavior**, not internal state names or CSS class internals:

1. **Rendering & Defaults:** Renders expected semantic role (`getByRole`), default text/slots, and safe defaults (e.g., `type="button"`).
2. **Prop Forwarding:** Passes `className`, `data-*`, `aria-*`, and `ref` to the underlying interactive element.
3. **Controlled & Uncontrolled Modes:** Works with `defaultValue` alone AND when strictly controlled via `value` + `onChange`.
4. **Interaction & Keyboard:** Responds to clicks, keyboard activation (`Enter`, `Space`, `Escape`, arrow keys), and blocks interaction when `disabled`.
5. **Accessibility Associations:** Label, hint, and error text are properly linked to the control (`getByLabelText`, `toHaveAccessibleDescription`, `aria-invalid`).
6. **Edge Cases:** Handles omitted optional slots, empty states, and rapid repeated interactions without throwing or leaking listeners.
