# Buttons

The Button component is the primary interactive element for triggering actions throughout the application.

**Location:** `src/lib/components/Button.svelte`  
**Documentation:** `src/lib/components/Button.md`  
**Live Demo:** `/style-guide`

---

## Overview

A flexible, accessible button component that supports multiple variants, sizes, states, and can render as either a `<button>` or `<a>` element.

### Anatomy

```
┌─────────────────────────────┐
│  [Icon]  Button Text  [Icon] │
└─────────────────────────────┘
   ↑         ↑            ↑
 Leading   Content    Trailing
  Icon                  Icon
```

---

## Variants

### Primary (Green)

Main call-to-action buttons for primary actions.

```html
<Button variant="primary">Primary Action</Button>
```

**Styling:**
- Background: `green-600` (#009900)
- Hover: `green-700` (#008000)
- Active: `green-800`
- Text: White
- Focus ring: `green-500`

**Use for:**
- Main page actions
- Form submissions
- Confirm dialogs
- Primary navigation

### Secondary (Light Green)

Alternative actions with less emphasis.

```html
<Button variant="secondary">Secondary Action</Button>
```

**Styling:**
- Background: `green-100` (#c0f0c0)
- Hover: `green-200`
- Active: `green-300`
- Text: `green-800`
- Focus ring: `green-500`

**Use for:**
- Alternative actions
- Cancel buttons
- Secondary navigation
- Less prominent CTAs

### Ghost (Outlined)

Minimal style for tertiary actions.

```html
<Button variant="ghost">Ghost Button</Button>
```

**Styling:**
- Background: White (transparent)
- Border: `slate-200`
- Hover: `slate-50` background
- Text: `slate-600`
- Focus ring: `slate-500`

**Use for:**
- Tertiary actions
- Navigation links
- Icon buttons
- Toolbar buttons

### Danger (Red)

Destructive actions that require caution.

```html
<Button variant="danger">Delete</Button>
```

**Styling:**
- Background: `red-600`
- Hover: `red-700`
- Active: `red-800`
- Text: White
- Focus ring: `red-500`

**Use for:**
- Delete actions
- Remove items
- Destructive confirmations
- Critical warnings

### Accent (Purple)

Special emphasis or premium features.

```html
<Button variant="accent">Save Changes</Button>
```

**Styling:**
- Background: `purple-600` (#8b00ff)
- Hover: `purple-700`
- Active: `purple-800`
- Text: White
- Focus ring: `purple-500`

**Use for:**
- Special features
- Premium actions
- Important saves
- Unique CTAs

---

## Sizes

### Extra Small (`xs`)

Compact size for tight spaces.

```html
<Button size="xs">Extra Small</Button>
```

**Dimensions:** `px-2 py-1 text-xs`  
**Height:** ~28px

### Small (`sm`)

Standard compact button.

```html
<Button size="sm">Small</Button>
```

**Dimensions:** `px-3 py-1.5 text-sm`  
**Height:** ~32px  
**Default size**

### Medium (`md`)

Standard size for most contexts.

```html
<Button size="md">Medium</Button>
```

**Dimensions:** `px-4 py-2.5 text-base`  
**Height:** ~40px

### Large (`lg`)

Prominent buttons for key actions.

```html
<Button size="lg">Large</Button>
```

**Dimensions:** `px-6 py-3 text-lg`  
**Height:** ~48px

### Extra Large (`xl`)

Hero-sized buttons.

```html
<Button size="xl">Extra Large</Button>
```

**Dimensions:** `px-8 py-4 text-xl`  
**Height:** ~56px

---

## API Reference

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'ghost' \| 'danger' \| 'accent'` | `'primary'` | Visual style variant |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'sm'` | Button size |
| `fullWidth` | `boolean` | `false` | Expand to full container width |
| `href` | `string` | `undefined` | Renders as `<a>` if provided |
| `disabled` | `boolean` | `false` | Disabled state (button only) |
| `class` | `string` | `''` | Additional CSS classes |
| `children` | `Snippet` | required | Button content |
| `onclick` | `() => void` | `undefined` | Click handler |
| `...restProps` | Various | - | All other HTML attributes |

---

## Usage Examples

### Basic Button

```html
<Button>Click Me</Button>
```

### With Click Handler

```html
<script>
  function handleClick() {
    console.log('Button clicked!');
  }
</script>

<Button onclick={handleClick}>
  Click Me
</Button>
```

### As Link

```html
<Button href="/dashboard">
  Go to Dashboard
</Button>
```

### With Icon

```html
<script>
  import { Plus, Download, Trash2 } from 'lucide-svelte';
</script>

<!-- Leading icon -->
<Button variant="primary">
  <Plus class="w-4 h-4 mr-2" />
  Add Item
</Button>

<!-- Trailing icon -->
<Button variant="secondary">
  Download
  <Download class="w-4 h-4 ml-2" />
</Button>

<!-- Icon only -->
<Button variant="ghost" size="sm">
  <Trash2 class="w-4 h-4" />
</Button>
```

### Loading State

```html
<script>
  let isLoading = $state(false);
  
  async function handleSubmit() {
    isLoading = true;
    try {
      await someAsyncOperation();
    } finally {
      isLoading = false;
    }
  }
</script>

<Button onclick={handleSubmit} disabled={isLoading}>
  {#if isLoading}
    <svg class="animate-spin h-5 w-5 mr-2" ...>...</svg>
    Processing...
  {:else}
    Submit
  {/if}
</Button>
```

### Button Group

```html
<div class="flex gap-3">
  <Button variant="primary">Save</Button>
  <Button variant="secondary">Cancel</Button>
  <Button variant="ghost">Reset</Button>
</div>
```

### Full Width

```html
<Button fullWidth variant="primary">
  Sign Up Now
</Button>
```

### Custom Styling

```html
<Button class="shadow-lg hover:shadow-xl">
  Custom Styled Button
</Button>
```

---

## Behavior

### Interaction States

**Default:** Base styling  
**Hover:** Color transition (150ms ease-in-out)  
**Active:** Pressed appearance  
**Focus:** 2px focus ring with 2px offset  
**Disabled:** Reduced opacity (60%), no pointer events

### Keyboard Support

| Key | Action |
|-----|--------|
| `Enter` | Activates button |
| `Space` | Activates button |
| `Tab` | Moves focus to/from button |

### Screen Reader

- Announces as "button" or "link"
- Reads button label
- Announces disabled state
- Respects `aria-label` if provided

---

## Best Practices

### Do's ✅

- Use `variant="primary"` for main actions
- Keep button labels short and action-oriented
- Use icons to reinforce meaning
- Provide loading states for async operations
- Use `fullWidth` in modals and mobile layouts
- Disable buttons during processing

### Don'ts ❌

- Don't use multiple primary buttons in close proximity
- Don't use vague labels like "Click Here"
- Don't disable without explanation
- Don't use danger variant for non-destructive actions
- Don't nest buttons inside buttons
- Don't make buttons too small to tap/click easily

---

## Accessibility

### WCAG Compliance

- ✅ **4.5:1 contrast ratio** for all variants
- ✅ **Visible focus indicators**
- ✅ **Keyboard accessible**
- ✅ **Screen reader compatible**
- ✅ **Touch target size** (minimum 44×44px for interactive elements)

### Testing Checklist

- [ ] Tab to button using keyboard
- [ ] Activate with Enter and Space
- [ ] Focus ring visible
- [ ] Screen reader announces properly
- [ ] Disabled state prevents interaction
- [ ] Color contrast meets AA standards

---

## Examples in Production

**See:**
- `/style-guide` - All button variants and states
- `/color-demo` - Buttons in UI context
- `src/routes/+page.svelte` - Buttons with cards

---

**Related Components:**
- [Cards](./cards.md) - Often contains buttons
- [Forms](./forms.md) - Submit buttons
- [Navigation](./navigation.md) - Navigation links as buttons

