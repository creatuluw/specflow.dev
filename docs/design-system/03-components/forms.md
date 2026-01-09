# Forms & Inputs

Form controls and input components for data entry and user interaction.

---

## Components

### Label

A consistent label component for form fields.

**Location:** `src/lib/components/Label.svelte`

```html
<script>
  import Label from '$lib/components/Label.svelte';
</script>

<Label for="email">Email Address</Label>
<input id="email" type="email" class="form-input" />
```

**Styling:**
- Font: Medium weight, uppercase
- Color: `slate-500`
- Size: `text-xs`
- Spacing: `mb-2` (8px below)
- Tracking: Wide letter spacing

---

## Form Input Classes

### Text Input

```html
<input 
  type="text"
  class="form-input w-full"
  placeholder="Enter text..."
/>
```

**Styling:**
- Border: `border-slate-200`
- Padding: `py-2 px-3`
- Rounded: `rounded-xs`
- Focus: Blue border (`focus:border-blue-300`)

### Textarea

```html
<textarea
  class="form-textarea w-full"
  rows="4"
  placeholder="Enter description..."
></textarea>
```

### Select Dropdown

```html
<select class="form-select w-full">
  <option>Option 1</option>
  <option>Option 2</option>
  <option>Option 3</option>
</select>
```

---

## Combobox (Advanced Select)

Searchable dropdown with keyboard navigation.

**Location:** `src/lib/components/Combobox.svelte`

```html
<script>
  import Combobox from '$lib/components/Combobox.svelte';
  
  let options = [
    { id: 1, name: 'Option 1' },
    { id: 2, name: 'Option 2' },
    { id: 3, name: 'Option 3' }
  ];
  
  let selected = $state(null);
</script>

<Combobox
  {options}
  bind:value={selected}
  displayField="name"
  searchField="name"
  label="Select an option"
  placeholder="Search..."
/>
```

**Features:**
- Type to search
- Keyboard navigation (arrows, enter, escape)
- Clear selection
- Custom display/search fields
- Loading states
- Error handling

---

## Toggle Switch

Modern toggle switch for boolean settings.

**CSS:** `src/styles/toggle-switch.css`

```html
<div class="flex items-center justify-between">
  <div>
    <p class="font-medium text-slate-900">Enable Feature</p>
    <p class="text-sm text-slate-500">Description of feature</p>
  </div>
  
  <label class="relative inline-flex items-center cursor-pointer">
    <input
      type="checkbox"
      bind:checked={enabled}
      class="sr-only peer"
    />
    <div class="w-14 h-8 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:start-1 after:bg-white after:border-slate-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-purple-600"></div>
  </label>
</div>
```

**Styling:**
- Off: `bg-slate-200`
- On: `bg-purple-600`
- Focus ring: `purple-300`
- Smooth transition: 300ms

---

## Checkbox & Radio

### Checkbox

```html
<label class="flex items-center gap-2 cursor-pointer">
  <input
    type="checkbox"
    bind:checked={agreed}
    class="form-checkbox rounded text-blue-600 focus:ring-blue-500"
  />
  <span class="text-sm text-slate-700">
    I agree to the terms
  </span>
</label>
```

### Radio Group

```html
<div class="space-y-2">
  <label class="flex items-center gap-2 cursor-pointer">
    <input
      type="radio"
      name="option"
      value="1"
      bind:group={selectedOption}
      class="form-radio text-blue-600 focus:ring-blue-500"
    />
    <span class="text-sm text-slate-700">Option 1</span>
  </label>
  
  <label class="flex items-center gap-2 cursor-pointer">
    <input
      type="radio"
      name="option"
      value="2"
      bind:group={selectedOption}
      class="form-radio text-blue-600 focus:ring-blue-500"
    />
    <span class="text-sm text-slate-700">Option 2</span>
  </label>
</div>
```

---

## Form Patterns

### Basic Form

```html
<form onsubmit={handleSubmit} class="space-y-6">
  <div>
    <Label for="name">Name</Label>
    <input
      id="name"
      type="text"
      bind:value={name}
      class="form-input w-full"
      required
    />
  </div>
  
  <div>
    <Label for="email">Email</Label>
    <input
      id="email"
      type="email"
      bind:value={email}
      class="form-input w-full"
      required
    />
  </div>
  
  <div class="flex gap-3">
    <Button type="submit" variant="primary">Submit</Button>
    <Button type="button" variant="ghost">Cancel</Button>
  </div>
</form>
```

### Form with Validation

```html
<script>
  let errors = $state<Record<string, string>>({});
  
  function validate() {
    errors = {};
    if (!email) errors.email = 'Email is required';
    if (!name) errors.name = 'Name is required';
    return Object.keys(errors).length === 0;
  }
  
  function handleSubmit(e: Event) {
    e.preventDefault();
    if (validate()) {
      // Submit form
    }
  }
</script>

<form onsubmit={handleSubmit} class="space-y-6">
  <div>
    <Label for="email">Email</Label>
    <input
      id="email"
      type="email"
      bind:value={email}
      class="form-input w-full {errors.email ? 'border-red-500' : ''}"
      aria-invalid={!!errors.email}
      aria-describedby={errors.email ? 'email-error' : undefined}
    />
    {#if errors.email}
      <p id="email-error" class="text-sm text-red-600 mt-1">
        {errors.email}
      </p>
    {/if}
  </div>
  
  <!-- More fields -->
</form>
```

### Form with Helper Text

```html
<div>
  <Label for="password">Password</Label>
  <input
    id="password"
    type="password"
    bind:value={password}
    class="form-input w-full"
  />
  <p class="text-xs text-slate-500 mt-1">
    Must be at least 8 characters with one number and one special character
  </p>
</div>
```

---

## Input States

### Default

```html
<input type="text" class="form-input" />
```

### Focused

Automatically styled with focus ring:
```html
<input type="text" class="form-input focus:border-blue-300 focus:ring-2 focus:ring-blue-200" />
```

### Disabled

```html
<input type="text" disabled class="form-input opacity-50 cursor-not-allowed" />
```

### Error

```html
<input
  type="text"
  class="form-input border-red-500 focus:border-red-500 focus:ring-red-200"
  aria-invalid="true"
/>
```

### Success

```html
<input
  type="text"
  class="form-input border-green-500 focus:border-green-500"
/>
```

---

## Purple Accent Theme

Warphead uses purple accents for form inputs:

```html
<!-- Custom input with purple theme -->
<input
  type="text"
  class="input-primary w-full px-4 py-2.5 rounded-lg"
/>
```

**CSS (from `src/app.css`):**
```css
.input-primary {
  @apply bg-purple-50 border-purple-200 focus:ring-purple-500 focus:border-purple-500;
}
```

---

## Accessibility

### Requirements

- **Labels:** All inputs must have associated labels
- **Required:** Use `required` attribute and `aria-required="true"`
- **Errors:** Use `aria-invalid` and `aria-describedby` for errors
- **Placeholder:** Don't rely on placeholder alone, always use labels
- **Focus:** Maintain visible focus indicators

### Example

```html
<Label for="username">
  Username
  <span aria-label="required" class="text-red-500">*</span>
</Label>
<input
  id="username"
  type="text"
  required
  aria-required="true"
  aria-invalid={!!errors.username}
  aria-describedby={errors.username ? 'username-error' : 'username-help'}
  class="form-input w-full"
/>
<p id="username-help" class="text-xs text-slate-500 mt-1">
  Choose a unique username
</p>
{#if errors.username}
  <p id="username-error" class="text-xs text-red-600 mt-1" role="alert">
    {errors.username}
  </p>
{/if}
```

---

## Best Practices

### Do's ✅

- Always pair inputs with labels
- Provide clear validation feedback
- Use appropriate input types
- Show password requirements upfront
- Disable submit during processing
- Provide success confirmation

### Don'ts ❌

- Don't use placeholder as label
- Don't hide validation until submit
- Don't use vague error messages
- Don't reset form on error
- Don't disable without explanation

---

**Related Components:**
- [Buttons](./buttons.md) - Submit and cancel buttons
- [Labels](./labels.md) - Form field labels
- [Combobox](./combobox.md) - Advanced dropdown
- [Content & Tone](../05-content-tone.md) - Writing form copy

