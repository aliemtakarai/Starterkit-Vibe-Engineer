---
name: react-best-practices
description: >-
  General-purpose React engineering guidelines, patterns, and review workflow.
  Use when writing, refactoring, reviewing, or debugging React components,
  hooks, state management, effects, or rendering performance in any React codebase.
---

# React Best Practices

Framework- and styling-agnostic React engineering workflow. Adapt recommendations to the host project's React version, language (TypeScript or JavaScript), linter rules, and architectural conventions.

## Workflow

1. **Inspect Project Context First**
   - Check `package.json` for React version (18 vs 19+), TypeScript, React Compiler, linter plugins (`eslint-plugin-react-hooks`), and existing data-fetching/state/styling libraries.
   - Follow established project conventions rather than introducing conflicting patterns.

2. **Model State Minimally**
   - Keep a single source of truth; compute derived values during render instead of storing duplicates in state.
   - Colocate state with the lowest common ancestor that needs it.
   - Group tightly coupled state transitions into a single object or `useReducer` to prevent impossible states.
   - Reset component state when identity changes by passing a `key` prop rather than clearing state in an effect.

3. **Keep Rendering Pure**
   - Treat render as a pure calculation from `props`, `state`, and `context` to JSX.
   - Never mutate props, state objects/arrays, or `ref.current` during render.
   - Never trigger side effects (network calls, timers, subscriptions, DOM mutations) during render.
   - Never declare a component inside another component; extract it to module scope so React preserves state and DOM identity.
   - Use stable, unique identifiers for list `key` props—never array indices when items can reorder, insert, or delete.

4. **Minimize and Harden Effects**
   - Reach for `useEffect` **only** to synchronize with an external system (DOM APIs, browser subscriptions, third-party widgets, timers, network).
   - Do **not** use `useEffect` to transform data for rendering, respond to user events (put that in event handlers), or sync props into state.
   - Always return a cleanup function for subscriptions, listeners, timers, and in-flight requests (`AbortController` or ignore flag) to stay safe under Strict Mode and prevent race conditions.
   - Keep dependency arrays truthful; never silence `exhaustive-deps` without a documented invariant—fix the underlying design instead (e.g., functional state updates, moving static functions outside the component, or event handlers).

5. **Design Clean Hooks and Context**
   - Extract custom hooks to share **stateful behavior** (lifecycle + state), not trivial one-liners or pure utility functions.
   - Keep hook inputs/outputs small, predictable, and focused on one responsibility.
   - Prefer component composition (`children` / slots) over Context when only trying to avoid prop drilling through intermediate layout components.
   - Split frequently changing Context values (e.g., active state) from stable values (e.g., dispatch/callbacks) to avoid widespread unnecessary re-renders.

6. **Optimize Deliberately**
   - Fix structural causes of re-renders before adding memoization: push state down into smaller subtrees or pass stable JSX via `children`.
   - Measure with React DevTools Profiler before adding `React.memo`, `useMemo`, or `useCallback`.
   - If the project uses **React Compiler**, avoid manual memoization unless profiling reveals a specific escape hatch.
   - Code-split heavy routes or rarely used panels with `React.lazy` + `Suspense`, and virtualize very large lists.

7. **Handle Failure, Async, and Accessibility Explicitly**
   - Represent loading, empty, error, and success states explicitly (prefer discriminated unions over loose boolean flags like `isLoading` + `isError` + `data`).
   - Wrap independent feature subtrees in Error Boundaries so a localized crash does not take down the entire app.
   - Use semantic HTML (`<button>`, `<a>`, `<label>`, `<form>`) before adding `role` or click handlers to `<div>`/`<span>`.

## Common Anti-Patterns

| Anti-Pattern | Problem | Fix |
| :--- | :--- | :--- |
| Derived state synced in `useEffect` | Extra render pass, stale flashes, sync bugs | Compute directly during render (memoize only if measurably expensive) |
| Fetching in `useEffect` without cleanup | Race conditions, state updates on stale requests | Use the project's data library, or cancel via `AbortController` / ignore flag |
| Inline component definitions (`function Inner()` inside `Outer`) | Unmounts/remounts on every parent render, losing state & focus | Move component to module scope and pass data via props |
| Array index as `key` on mutable lists | Corrupted input state and broken animations on reorder/delete | Use a stable domain ID |
| Prop-to-state mirroring (`useState(props.value)` + effect) | Two competing sources of truth | Derive from props, lift state up, or reset via `key` |
| Over-memoizing everything by default | Added complexity, broken dependencies, negligible gain | Push state down / compose with `children`; profile before memoizing |
| Giant monolithic Context provider | Every consumer re-renders on any unrelated field change | Split contexts by update frequency or colocate state |

## Detailed References

Load these only when deeper guidance or code examples are needed:

- **State modeling, effects hygiene, and data fetching:** [state-and-effects.md](./references/state-and-effects.md)
- **Render purity, reconciliation, and performance optimization:** [rendering-and-performance.md](./references/rendering-and-performance.md)
- **Component decomposition, custom hooks, Context, and TypeScript patterns:** [architecture-and-hooks.md](./references/architecture-and-hooks.md)

## Verification Checklist

Before finishing React changes, verify:
- [ ] Project typecheck passes (e.g., `tsc --noEmit` / build script).
- [ ] Project linter passes with zero `react-hooks` rule warnings or unjustified disable comments.
- [ ] Components behave cleanly under `<React.StrictMode>` (effects mount, clean up, and remount cleanly without duplicate listeners or leaked requests).
- [ ] Loading, empty, error, and boundary states are handled.
- [ ] Existing tests pass and new behavior/edge cases are covered where the project has a test suite.
