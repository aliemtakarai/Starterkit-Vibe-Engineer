# Prop API Design, State Control, Styling, and TypeScript

## 1. Extending Native Element Props and Forwarding Refs

Let callers use any native HTML attribute without needing custom pass-through props.

### React 19+ (`ref` is a standard prop)
```tsx
export interface ButtonProps extends React.ComponentProps<'button'> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className,
  ref,
  ...rest
}: ButtonProps) {
  return (
    <button
      ref={ref}
      type={type}
      data-variant={variant}
      data-size={size}
      className={mergeClasses('btn', `btn-${variant}`, `btn-${size}`, className)}
      {...rest}
    />
  );
}
```

### React 18 (`forwardRef`)
If the host project runs React 18, extend `React.ComponentPropsWithoutRef<'button'>` and wrap the component with `React.forwardRef<HTMLButtonElement, ButtonProps>(...)` (and set `Component.displayName`).

### Merging Event Handlers Safely
If a component attaches its own handler (e.g., `onClick` or `onKeyDown`) **and** forwards `...rest`, compose them instead of letting one overwrite the other:

```tsx
const handleClick: React.MouseEventHandler<HTMLButtonElement> = (event) => {
  onClick?.(event);
  if (!event.defaultPrevented) {
    internalToggle();
  }
};
```

## 2. Controlled and Uncontrolled State

Stateful primitives (inputs, tabs, accordions, dialogs, toggles) should ideally support both modes via a small helper hook:

```tsx
interface UseControllableStateParams<T> {
  value?: T;
  defaultValue: T;
  onChange?: (next: T) => void;
}

export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: UseControllableStateParams<T>): [T, (next: T | ((prev: T) => T)) => void] {
  const [internal, setInternal] = useState<T>(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const resolved =
        typeof next === 'function' ? (next as (prev: T) => T)(current) : next;
      if (!isControlled) {
        setInternal(resolved);
      }
      onChange?.(resolved);
    },
    [current, isControlled, onChange],
  );

  return [current, setValue];
}
```

Never switch a component between uncontrolled (`value === undefined`) and controlled (`value !== undefined`) during its lifetime.

## 3. Enforcing Valid Prop Combinations with Discriminated Unions

Prevent invalid states at the type level instead of relying on runtime warnings:

```tsx
type IconOnlyButtonProps = {
  iconOnly: true;
  'aria-label': string; // Required when no visible text exists
  children?: React.ReactNode;
};

type LabeledButtonProps = {
  iconOnly?: false;
  children: React.ReactNode;
};

export type ActionButtonProps = BaseProps & (IconOnlyButtonProps | LabeledButtonProps);
```

## 4. Styling Extensibility (Styling-Library Agnostic)

- Always place caller-supplied `className` **last** when joining classes so overrides win predictably (or use the project's class-merging helper if utility classes need conflict resolution).
- Exposing `data-state="open" | "closed"`, `data-variant`, or `data-disabled` attributes makes components easy to style across plain CSS, CSS Modules, Tailwind, and CSS-in-JS alike.
- Avoid baking fixed widths or outer margins into reusable primitives; allow components to fill or hug their container naturally and accept layout overrides via `className`.
- When overriding a native prop's type (e.g., custom `onChange: (value: string) => void` instead of `ChangeEventHandler`), use `Omit<React.ComponentProps<'input'>, 'onChange' | 'size'>` so TypeScript doesn't intersect incompatible signatures.
