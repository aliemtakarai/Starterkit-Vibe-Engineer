# Component Architecture, Hooks, Context, and TypeScript

## 1. Component Decomposition Guidelines

Split a component when any of these signals appear:
- It mixes unrelated responsibilities (e.g., data orchestration, complex form logic, and dense presentation markup in one file).
- A subsection has independent state that causes unrelated siblings to re-render.
- Deep conditional JSX nesting makes the render tree hard to scan.
- A piece of UI or behavior is genuinely reused across multiple places.

Keep components together when splitting would only create fragmented single-use wrappers with heavy prop pass-through.

## 2. Custom Hook Design

Extract a custom hook when you need to reuse **stateful React logic** (combining `useState`, `useEffect`, `useRef`, `useReducer`, or other hooks) or isolate a complex lifecycle from presentation.

- **Pure logic doesn't need a hook:** If a function uses no React hooks, make it a plain utility function.
- **Name clearly:** Always prefix with `use` (`useDebounce`, `useMediaQuery`, `useOutsideClick`).
- **Return ergonomic shapes:** Return a tuple (`[value, setValue]`) when there are 2 closely paired items callers may rename; return a named object (`{ data, error, retry }`) when returning 3+ fields or optional utilities.
- **Accept options cleanly:** Group optional configuration into an options object rather than long positional argument lists.

## 3. Context Without Re-Render Cascades

Context is a dependency-injection mechanism, not a high-frequency global store.

- **Don't use Context just to skip 1–2 levels of props**—explicit props make data flow obvious, and `children` composition avoids drilling without adding coupling.
- **Split state and actions** when many components only trigger updates:

```tsx
const StateContext = createContext<State | null>(null);
const DispatchContext = createContext<React.Dispatch<Action> | null>(null);
```

- **Memoize provider values** if the provider's parent re-renders frequently, so consumers do not re-render solely because of a freshly allocated `{ state, actions }` object.
- **Provide typed custom consumer hooks** that throw a clear developer error when used outside the Provider instead of returning `null`/`undefined` everywhere:

```tsx
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
```

## 4. Error Boundaries and Suspense

- Place Error Boundaries around independent features (sidebar, dashboard widgets, route panels) as well as a top-level fallback.
- Provide a recovery path (e.g., a "Try again" reset action) when errors are transient.
- Remember Error Boundaries catch render, lifecycle, and constructor errors—not errors inside async callbacks or event handlers (handle those locally in `try/catch`).

## 5. TypeScript Conventions for React

- Type props explicitly with `interface` or `type` (follow the codebase's preference) and avoid `React.FC` unless the codebase explicitly standardizes on it—plain function declarations work cleanly with generics and explicit `children`.
- Prefer `React.ReactNode` for renderable children rather than `JSX.Element` (which excludes strings, numbers, fragments, and `null`).
- Extend native element props with `React.ComponentPropsWithoutRef<'button'>` (or `React.ComponentProps<'button'>` in React 19 where `ref` is a regular prop).
- Type event handlers using React's synthetic event types (`React.ChangeEvent<HTMLInputElement>`, `React.FormEvent<HTMLFormElement>`, `React.MouseEvent<HTMLButtonElement>`) or inline them directly so TypeScript infers the event type automatically.
- Avoid `any` and unsafe casts (`as Foo`); prefer type guards and discriminated unions.
