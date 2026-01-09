# 7. Technical Implementation

Technical documentation for implementing and extending the Warphead design system.

---

## Package Structure

```
src/
├── lib/
│   ├── components/          # Reusable components
│   │   ├── Button.svelte
│   │   ├── Button.md
│   │   ├── Card.svelte
│   │   ├── Card.md
│   │   └── ...
│   └── db-context.ts        # Database context
├── routes/                   # SvelteKit routes
│   ├── +layout.svelte       # Root layout
│   ├── +layout.ts          # Layout logic
│   ├── +page.svelte        # Home page
│   └── .../                # Feature routes
├── styles/                  # CSS modules
│   ├── utility-patterns.css
│   ├── toggle-switch.css
│   ├── range-slider.css
│   └── theme.css
├── app.css                  # Main styles + tokens
└── app.html                 # HTML template
```

---

## Component APIs

### TypeScript Interfaces

All components use TypeScript for type safety:

```typescript
// Button.svelte
interface BaseProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'accent';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  children: Snippet;
}

type ButtonProps = BaseProps & {
  href?: never;
} & HTMLButtonAttributes;

type LinkProps = BaseProps & {
  href: string;
} & HTMLAnchorAttributes;

type Props = ButtonProps | LinkProps;
```

### Props Documentation

Document props using TypeScript comments:

```typescript
interface Props {
  /** Visual style variant */
  variant?: 'primary' | 'secondary';
  
  /** Button size */
  size?: 'sm' | 'md' | 'lg';
  
  /** Expand to full width */
  fullWidth?: boolean;
  
  /** Button content */
  children: Snippet;
}
```

---

## Svelte 5 Patterns

### Runes

**State:**
```typescript
let count = $state(0);
let isOpen = $state(false);
let items = $state<Item[]>([]);
```

**Derived:**
```typescript
let doubled = $derived(count * 2);
let filteredItems = $derived(
  items.filter(item => item.active)
);
```

**Effects:**
```typescript
$effect(() => {
  console.log(`Count is now: ${count}`);
});

$effect(() => {
  // Cleanup function
  const interval = setInterval(() => {...}, 1000);
  
  return () => clearInterval(interval);
});
```

### Props

```typescript
let { 
  variant = 'primary',
  size = 'md',
  class: className = '',
  children,
  ...restProps
}: Props = $props();
```

### Events

Use lowercase event handlers:

```html
<button onclick={handleClick}>Click</button>
<input oninput={handleInput} />
<form onsubmit={handleSubmit} />
```

---

## Styling Approach

### Tailwind Utilities

**Preferred method:**

```html
<div class="bg-green-600 text-white px-4 py-2 rounded-lg">
  Primary button style
</div>
```

### Component Classes

Use Tailwind `@apply` for reusable styles:

```css
/* src/app.css */
.btn-primary {
  @apply bg-green-600 text-white hover:bg-green-700 transition-colors;
}
```

### Dynamic Classes

```typescript
const buttonClasses = `
  ${baseClasses} 
  ${variantClasses[variant]} 
  ${sizeClasses[size]} 
  ${fullWidth ? 'w-full' : ''} 
  ${className}
`;
```

---

## Performance Optimization

### Code Splitting

Dynamic imports for heavy components:

```typescript
// Heavy chart component
const Chart = await import('$lib/components/Chart.svelte');
```

### Image Optimization

```html
<!-- Lazy loading -->
<img src="image.jpg" loading="lazy" alt="Description" />

<!-- Responsive images -->
<img 
  srcset="image-320.jpg 320w, image-640.jpg 640w"
  sizes="(max-width: 640px) 100vw, 640px"
  src="image-640.jpg"
  alt="Description"
/>
```

### Bundle Size

Monitor with:

```powershell
npm run build
# Check build output for bundle sizes
```

---

## Theming

### Design Tokens

Defined in `src/app.css`:

```css
@theme {
  /* Colors */
  --color-green-600: #009900;
  --color-purple-600: #8b00ff;
  
  /* Typography */
  --font-aspekta: Aspekta, sans-serif;
  --font-inter: Inter, sans-serif;
  --text-xl: 1.25rem;
}
```

### Dark Mode (Planned)

Use Tailwind's dark mode:

```html
<div class="bg-white dark:bg-slate-900 text-slate-900 dark:text-white">
  Content adapts to theme
</div>
```

---

## Framework Integration

### SvelteKit Specific

**Layout:**
```html
<!-- src/routes/+layout.svelte -->
<script>
  import Header from '$lib/components/Header.svelte';
  import Sidebar from '$lib/components/Sidebar.svelte';
</script>

<div class="flex h-screen">
  <Sidebar />
  <div class="flex-1">
    <Header />
    <main>
      <slot />
    </main>
  </div>
</div>
```

**Load Functions:**
```typescript
// src/routes/+page.ts
export async function load({ fetch }) {
  const data = await fetch('/api/data');
  return { data };
}
```

### Tauri Integration

**Invoke Commands:**
```typescript
import { invoke } from '@tauri-apps/api/core';

const result = await invoke<string>('some_command', {
  param: 'value'
});
```

---

## Testing

### Component Testing

```typescript
// tests/e2e/button.spec.ts
import { test, expect } from '@playwright/test';

test('button renders with correct text', async ({ page }) => {
  await page.goto('/style-guide');
  
  const button = page.getByRole('button', { name: 'Primary Action' });
  await expect(button).toBeVisible();
});

test('button click triggers action', async ({ page }) => {
  await page.goto('/style-guide');
  
  const button = page.getByRole('button', { name: 'Click Me' });
  await button.click();
  
  await expect(page.getByText('Clicked!')).toBeVisible();
});
```

### Accessibility Testing

```typescript
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('should not have accessibility violations', async ({ page }) => {
  await page.goto('/');
  
  const accessibilityScanResults = await new AxeBuilder({ page }).analyze();
  
  expect(accessibilityScanResults.violations).toEqual([]);
});
```

---

## Best Practices

### Component Design

**Do:**
- Keep components small and focused
- Use TypeScript for type safety
- Document props and usage
- Handle loading and error states
- Provide sensible defaults

**Don't:**
- Mix business logic with UI
- Create overly complex components
- Forget accessibility
- Skip error handling

### State Management

**Local State:**
```typescript
// Component-specific state
let isOpen = $state(false);
```

**Context:**
```typescript
// Shared across component tree
import { setContext, getContext } from 'svelte';

setContext('theme', { mode: 'light' });
const theme = getContext('theme');
```

### Code Style

```typescript
// Use single quotes for strings
const text = 'Hello';

// Use template literals for interpolation
const message = `Hello, ${name}!`;

// Destructure props
let { variant, size, ...rest } = $props();

// Use arrow functions
const handleClick = () => {...};
```

---

## Development Tools

### VS Code Extensions

- **Svelte for VS Code** - Syntax highlighting, IntelliSense
- **Tailwind CSS IntelliSense** - Class name autocomplete
- **ESLint** - Code linting
- **Prettier** - Code formatting

### Browser Extensions

- **Svelte Devtools** - Component inspection
- **axe DevTools** - Accessibility testing
- **React DevTools** - (Works with Svelte too)

### NPM Scripts

```json
{
  "dev": "tauri dev",              // Full Tauri app with hot-reload
  "dev:vite": "vite dev",         // Frontend only (faster)
  "build": "vite build",          // Build frontend
  "tauri:build": "tauri build",   // Build production app
  "check": "svelte-check",        // TypeScript checking
  "test": "playwright test"       // Run tests
}
```

---

## Deployment

### Building for Production

```powershell
# Build optimized bundle
npm run tauri:build

# Output location
src-tauri/target/release/bundle/
```

### Environment Variables

Never commit secrets. Use `.env`:

```bash
# .env
API_KEY=your_key_here
DATABASE_URL=your_db_url
```

Access in code:

```typescript
const apiKey = import.meta.env.VITE_API_KEY;
```

---

## Migration Guides

### From Old Svelte Syntax

```html
<!-- Old (Svelte 4) -->
<script>
  export let variant = 'primary';
  let count = 0;
  $: doubled = count * 2;
</script>

<button on:click={() => count++}>
  {variant}: {doubled}
</button>

<!-- New (Svelte 5) -->
<script>
  let { variant = 'primary' } = $props();
  let count = $state(0);
  let doubled = $derived(count * 2);
</script>

<button onclick={() => count++}>
  {variant}: {doubled}
</button>
```

---

## API Reference

### Components

See individual component documentation:
- [Button API](../03-components/buttons.md)
- [Card API](../03-components/cards.md)
- More components in `/03-components/`

### Design Tokens

See [Foundations](../02-foundations.md) for complete token reference.

---

**Next:** [Governance](../08-governance.md) - Contribution and review process

