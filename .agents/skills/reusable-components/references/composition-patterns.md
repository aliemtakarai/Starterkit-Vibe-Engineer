# Component Composition Patterns

Choose the lightest pattern that keeps call sites readable and avoids prop bloat.

## 1. Inversion of Control with `children` and Named Slots

Prefer passing JSX over passing raw strings + boolean toggles.

```tsx
// Avoid: rigid prop explosion
<Card
  title="Billing"
  subtitle="Manage payment methods"
  showBadge
  badgeText="Pro"
  footerButtonText="Save"
  onFooterButtonClick={handleSave}
/>

// Prefer: composable slots
<Card>
  <Card.Header>
    <div>
      <Card.Title>Billing</Card.Title>
      <Card.Description>Manage payment methods</Card.Description>
    </div>
    <Badge>Pro</Badge>
  </Card.Header>
  <Card.Body>{/* arbitrary content */}</Card.Body>
  <Card.Footer>
    <Button onClick={handleSave}>Save</Button>
  </Card.Footer>
</Card>
```

For simpler components with 1–2 fixed regions (like an `Alert` or `Button` with icons), named `React.ReactNode` props (`startIcon`, `endIcon`, `action`) are cleaner than full compound subcomponents.

## 2. Compound Components with Scoped Context

Use compound components when multiple subparts must coordinate state implicitly (e.g., `Tabs`, `Accordion`, `Dialog`, `DropdownMenu`) while letting callers control markup order and extra wrappers.

```tsx
interface TabsContextValue {
  activeValue: string;
  setActiveValue: (value: string) => void;
  baseId: string;
}

const TabsContext = createContext<TabsContextValue | null>(null);

function useTabsContext() {
  const ctx = useContext(TabsContext);
  if (!ctx) {
    throw new Error('Tabs subcomponents must be rendered inside <Tabs>');
  }
  return ctx;
}
```

Guidelines:
- Keep internal state private inside the parent (`Tabs`); expose only what subparts need via Context.
- Export subcomponents both as named exports (`Tabs`, `TabsList`, `TabsTrigger`, `TabsPanel`) and optionally attached (`Tabs.List`) — named exports are more tree-shakeable and work cleanly with Server Components / bundlers.
- Always throw a clear error if a subcomponent is rendered outside its parent.

## 3. Headless Hooks (Separating Behavior from Markup)

When multiple surfaces need identical interaction/state logic (disclosure, pagination, selection, combobox filtering, drag-to-reorder) with completely different visual layouts, extract a headless hook:

```tsx
export function useDisclosure(initialOpen = false) {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((prev) => !prev), []);
  return { isOpen, open, close, toggle };
}
```

A thin UI component can then wrap the headless hook for the 80% default case, while advanced callers can use the hook directly for full markup control.

## 4. Polymorphic Components (`as` vs `asChild`)

Use polymorphism **sparingly** (typically for `Button`/`Link`, `Text`/`Heading`, or layout primitives like `Box`/`Stack`):

- **`as` prop** (`<Text as="h2">`): Ergonomic for semantic typography/layout primitives; constrain allowed tags (`as?: 'h1' | 'h2' | 'h3' | 'p' | 'span'`) whenever possible to keep TypeScript inference fast and safe.
- **`asChild` / Slot pattern**: Lets the caller supply their own element (e.g., a router `<Link>`) while merging props, `className`, and `ref` onto that child. Avoids coupling UI primitives to any specific router library.
- If a component only ever needs to be a button or an anchor, consider a focused discriminated union (`href?: string`) or two clear components (`Button` and `LinkButton`) rather than full generic polymorphism.
