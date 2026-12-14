# State Modeling and Effects Hygiene

## 1. Derive Values Instead of Syncing State

Store the smallest possible state and derive everything else during render.

```tsx
// Avoid: redundant state kept in sync via useEffect
const [items, setItems] = useState<Item[]>([]);
const [query, setQuery] = useState('');
const [filtered, setFiltered] = useState<Item[]>([]);

useEffect(() => {
  setFiltered(items.filter((item) => item.name.includes(query)));
}, [items, query]);

// Prefer: compute directly during render
const [items, setItems] = useState<Item[]>([]);
const [query, setQuery] = useState('');
const filtered = items.filter((item) => item.name.includes(query));
```

Only wrap a derivation in `useMemo` when profiling shows the calculation is genuinely expensive or referential stability is required by a memoized consumer or effect dependency.

## 2. Avoid Impossible States

Prefer discriminated unions or `useReducer` over independent booleans that can contradict each other.

```tsx
// Avoid: isLoading and error can both be true at once
type BadState = {
  isLoading: boolean;
  error: Error | null;
  data: User | null;
};

// Prefer: mutually exclusive states
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'error'; error: Error }
  | { status: 'success'; data: T };
```

## 3. Reset State with `key`, Not `useEffect`

When an entire subtree should reset because an entity ID changed, pass `key={entityId}` from the parent instead of clearing multiple state variables inside an effect.

```tsx
// Parent controls identity; ProfileEditor starts fresh whenever userId changes
<ProfileEditor key={userId} userId={userId} />
```

## 4. Put Event Logic in Event Handlers, Not Effects

If something happens **because the user clicked, typed, or submitted**, run it in the event handler—not in an effect watching a state flag.

- Event handlers know *what* happened; effects only know *what state exists now*.
- Effects run after paint and re-run on mount/remount (including Strict Mode double-invocation), which can trigger duplicate analytics events, toasts, or POST requests.

## 5. Safe `useEffect` Synchronization Pattern

When an effect is genuinely needed (external subscription, DOM API, network fetch when no data-fetching library is used), always clean up and guard against stale async completions:

```tsx
useEffect(() => {
  const controller = new AbortController();

  async function load() {
    try {
      const res = await fetch(`/api/items/${id}`, { signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const next = await res.json();
      setData(next);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setError(err instanceof Error ? err : new Error(String(err)));
    }
  }

  load();
  return () => controller.abort();
}, [id]);
```

If an async API does not support `AbortSignal`, use a boolean `let cancelled = false` guard and set `cancelled = true` in the cleanup function.

## 6. State vs. Refs

- Use **`useState`** when changing the value should re-render the UI.
- Use **`useRef`** for mutable instance values that do not affect rendered output (DOM nodes, timer IDs, previous values, subscription handles).
- Never read or write `ref.current` during render (except lazy one-time initialization like `if (ref.current == null) ref.current = createExpensiveObject()`). Read/write refs in event handlers or effects.

## 7. Functional Updates and Transitions

- When updating state based on the previous value, use functional updaters (`setCount((c) => c + 1)`) to avoid stale closures and remove unnecessary state dependencies from callbacks/effects.
- Use `useTransition` / `useDeferredValue` to keep urgent inputs (typing, clicking) responsive while deferring heavy non-urgent UI updates (large filterable lists, tab switches).
- On React 19+, prefer `useActionState` / `<form action={...}>` for form submission lifecycles when fitting the project's architecture.
