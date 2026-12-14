# Rendering Purity and Performance

## 1. Structural Optimization Before Memoization

Before reaching for `React.memo`, `useMemo`, or `useCallback`, eliminate unnecessary re-renders structurally.

### Pattern A: Push State Down
Move frequently changing state (hover, input text, modal open flag, timer tick) into the smallest component that actually needs it so expensive siblings do not re-render.

### Pattern B: Lift Content Up (`children` Composition)
When a parent holds fast-changing state (e.g., scroll position or mouse coordinates) around an expensive subtree, pass the expensive subtree as `children` from above:

```tsx
function ScrollTracker({ children }: { children: React.ReactNode }) {
  const [scrollY, setScrollY] = useState(0);
  return (
    <div onScroll={(e) => setScrollY(e.currentTarget.scrollTop)}>
      <ScrollIndicator y={scrollY} />
      {/* children reference is unchanged when ScrollTracker state updates */}
      {children}
    </div>
  );
}
```

## 2. When Memoization Actually Helps

Use `React.memo`, `useMemo`, or `useCallback` when **at least one** of these is true (and the project is not already auto-memoized by React Compiler):

1. A component is measurably slow to render and frequently receives identical props from a re-rendering parent.
2. A value or callback is passed into a `React.memo` child whose memoization would otherwise break on every render.
3. A value or callback is in the dependency array of a `useEffect` (or third-party subscription hook) where unstable references cause unwanted re-runs.
4. A pure computation over large data (sorting/filtering thousands of items) shows up in a profile.

Remember: wrapping a callback in `useCallback` does nothing by itself unless the consumer is memoized or uses it as an effect dependency.

## 3. React Compiler Awareness

If the codebase enables React Compiler:
- Write clean, pure React following the Rules of React (no render-time mutations, no mutating props/hook returns).
- Avoid scattering manual `useMemo`/`useCallback`/`React.memo` unless a profiler proves a specific need.
- Never mutate values after passing them to JSX or hooks; the compiler relies on immutability assumptions.

## 4. Keys and Reconciliation Pitfalls

- **Never use `Math.random()` or `crypto.randomUUID()` inline in JSX `key={...}`** — it forces a full unmount/remount on every render.
- **Avoid array index as `key`** unless the list is strictly static (never filtered, sorted, inserted into, or deleted from).
- **Never define components inside render functions:**

```tsx
// Avoid: New function identity every render -> remounts <Child /> and loses focus/state
function Parent() {
  function Child() {
    return <input />;
  }
  return <Child />;
}
```

## 5. Bundle Size and Large Lists

- Lazy-load heavy, non-critical UI (charts, rich editors, secondary routes, complex modals) using `React.lazy` wrapped in a `<Suspense fallback={...}>` boundary.
- Virtualize lists with hundreds or thousands of DOM nodes using a dedicated virtualization library rather than rendering every row at once.
- Avoid creating unnecessary deep wrapper layers or triggering synchronous layout thrashing (`getBoundingClientRect` interleaved with DOM writes) inside scroll/resize handlers.
