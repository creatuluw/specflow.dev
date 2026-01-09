# 9. Resources & Examples

Tools, demos, templates, and references for working with the Warphead design system.

---

## Live Demos

### Interactive Playgrounds

**Style Guide** - `/style-guide`
- All button variants and states
- Component examples
- Interactive demos

**Color Demo** - `/color-demo`
- Complete color palette
- Live UI kit example
- Interactive form components
- Color usage in context

**Chart Examples** - `/chart-examples`
- Data visualization components
- Chart patterns and configurations

### Production Examples

**Home Page** - `/`
- Card grid layout
- Navigation cards with icons
- Responsive design

**Data Management** - `/data`
- Form patterns
- File upload interface
- Table display

**Database Explorer** - `/database-explorer`
- Data table with sorting
- Search and filter patterns
- Empty states

**Models** - `/models`
- Navigation patterns
- Complex form layouts
- Multi-step workflows

---

## Downloadable Templates

### Page Templates

**Dashboard Page:**
```html
<script>
  import PageLayout from '$lib/components/PageLayout.svelte';
  import KPITile from '$lib/components/KPITile.svelte';
  import Card from '$lib/components/Card.svelte';
</script>

<PageLayout>
  <div class="mb-8">
    <h1 class="text-4xl font-aspekta font-[650] mb-2">Dashboard Title</h1>
    <p class="text-slate-600">Dashboard description</p>
  </div>
  
  <!-- KPI Row -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
    <KPITile title="Metric 1" value="1,234" trend="up" trendValue="+12%" />
    <KPITile title="Metric 2" value="5,678" />
    <KPITile title="Metric 3" value="910" trend="down" trendValue="-3%" />
    <KPITile title="Metric 4" value="1,112" />
  </div>
  
  <!-- Content Grid -->
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <Card title="Section 1" description="Description" href="/link1" />
    <Card title="Section 2" description="Description" href="/link2" />
    <Card title="Section 3" description="Description" href="/link3" />
  </div>
</PageLayout>
```

**Form Page:**
```html
<script>
  import PageLayout from '$lib/components/PageLayout.svelte';
  import Button from '$lib/components/Button.svelte';
  import Label from '$lib/components/Label.svelte';
  
  let formData = $state({
    name: '',
    email: '',
    message: ''
  });
  
  function handleSubmit(e: Event) {
    e.preventDefault();
    // Handle form submission
  }
</script>

<PageLayout>
  <div class="max-w-2xl mx-auto">
    <h1 class="text-3xl font-aspekta font-[650] mb-6">Form Title</h1>
    
    <form onsubmit={handleSubmit} class="space-y-6">
      <div>
        <Label for="name">Name</Label>
        <input
          id="name"
          type="text"
          bind:value={formData.name}
          class="form-input w-full"
          required
        />
      </div>
      
      <div>
        <Label for="email">Email</Label>
        <input
          id="email"
          type="email"
          bind:value={formData.email}
          class="form-input w-full"
          required
        />
      </div>
      
      <div>
        <Label for="message">Message</Label>
        <textarea
          id="message"
          bind:value={formData.message}
          class="form-textarea w-full"
          rows="4"
        ></textarea>
      </div>
      
      <div class="flex gap-3">
        <Button type="submit" variant="primary">Submit</Button>
        <Button type="button" variant="ghost">Cancel</Button>
      </div>
    </form>
  </div>
</PageLayout>
```

**List Page:**
```html
<script>
  import PageLayout from '$lib/components/PageLayout.svelte';
  import Button from '$lib/components/Button.svelte';
  import { Search, Plus } from 'lucide-svelte';
  
  let searchQuery = $state('');
  let items = $state([/* data */]);
</script>

<PageLayout>
  <div class="flex items-center justify-between mb-6">
    <div>
      <h1 class="text-3xl font-aspekta font-[650] mb-2">Items</h1>
      <p class="text-slate-600">{items.length} items total</p>
    </div>
    <Button variant="primary">
      <Plus class="w-4 h-4 mr-2" />
      Add Item
    </Button>
  </div>
  
  <!-- Search Bar -->
  <div class="mb-6">
    <div class="relative">
      <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
      <input
        type="search"
        placeholder="Search items..."
        class="form-input w-full pl-10"
        bind:value={searchQuery}
      />
    </div>
  </div>
  
  <!-- Items List -->
  <div class="space-y-4">
    {#each items as item}
      <div class="bg-white border border-slate-200 rounded-lg p-4">
        <!-- Item content -->
      </div>
    {/each}
  </div>
</PageLayout>
```

---

## Figma Resources

### Design Files (Planned)

- Component library
- Page templates
- Icon set
- Color styles
- Typography styles

**Access:** Coming soon

---

## Code Snippets

### Common Patterns

**Card Grid:**
```html
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  <Card ... />
  <Card ... />
  <Card ... />
</div>
```

**Button Group:**
```html
<div class="flex gap-3">
  <Button variant="primary">Save</Button>
  <Button variant="secondary">Cancel</Button>
</div>
```

**Form Field:**
```html
<div>
  <Label for="field">Field Name</Label>
  <input id="field" type="text" class="form-input w-full" />
  <p class="text-xs text-slate-500 mt-1">Helper text</p>
</div>
```

**Loading State:**
```html
{#if loading}
  <div class="flex items-center justify-center py-12">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
  </div>
{:else}
  <!-- Content -->
{/if}
```

**Empty State:**
```html
<div class="text-center py-12">
  <div class="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
    <Icon class="w-8 h-8 text-slate-400" />
  </div>
  <h3 class="text-lg font-semibold text-slate-900 mb-2">No items yet</h3>
  <p class="text-sm text-slate-600 mb-4">Get started by adding your first item</p>
  <Button variant="primary">Add Item</Button>
</div>
```

---

## Integration Tools

### Storybook (Planned)

Component playground and documentation.

**Installation:**
```powershell
npx storybook@latest init
```

### Design Tokens Export (Planned)

Export design tokens for other platforms.

**Formats:**
- JSON
- CSS Variables
- SCSS Variables
- iOS (Swift)
- Android (XML)

---

## Development Tools

### VS Code Snippets

Create `.vscode/snippets.code-snippets`:

```json
{
  "Warphead Button": {
    "prefix": "wh-button",
    "body": [
      "<Button variant=\"${1:primary}\" ${2:size=\"md\"}>",
      "  ${3:Click Me}",
      "</Button>"
    ]
  },
  "Warphead Card": {
    "prefix": "wh-card",
    "body": [
      "<Card",
      "  title=\"${1:Title}\"",
      "  description=\"${2:Description}\"",
      "  href=\"${3:/link}\"",
      "  ${4:icon={Database}}",
      "/>"
    ]
  }
}
```

### Browser Bookmarklets

**Check Contrast Ratio:**
```javascript
javascript:(function(){window.open('https://webaim.org/resources/contrastchecker/');})()
```

---

## Learning Resources

### Documentation

- **Design System Docs** - `docs/design-system/`
- **Component Docs** - `src/lib/components/*.md`
- **Color Guide** - `docs/COLOR-PALETTE.md`
- **Project Overview** - `README.md`

### External Resources

**Svelte:**
- [Svelte 5 Docs](https://svelte.dev/docs/svelte/overview)
- [SvelteKit Docs](https://svelte.dev/docs/kit/introduction)
- [Svelte Tutorial](https://svelte.dev/tutorial/svelte/welcome-to-svelte)

**Tailwind CSS:**
- [Tailwind v4 Docs](https://tailwindcss.com/docs)
- [Tailwind UI](https://tailwindui.com/)

**Accessibility:**
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [A11y Project](https://www.a11yproject.com/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

**TypeScript:**
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

**Tauri:**
- [Tauri Docs](https://tauri.app/develop/)

---

## Community & Support

### Internal Channels

**Slack:**
- `#design-system` - Questions and discussion
- `#design-system-updates` - Announcements
- `#accessibility` - Accessibility help
- `#frontend` - General frontend discussion

**Meetings:**
- Design System Review - Weekly
- Office Hours - Bi-weekly

### External Communities

- [Svelte Discord](https://svelte.dev/chat)
- [Tailwind Discord](https://discord.gg/tailwindcss)
- [Tauri Discord](https://discord.gg/tauri)

---

## Changelog

### Recent Updates

**v1.0.0 (2025-10-25)**
- ✅ Initial design system documentation
- ✅ Core component library
- ✅ Color palette established
- ✅ Typography system defined

**Upcoming:**
- [ ] Storybook integration
- [ ] Figma library
- [ ] Dark mode implementation
- [ ] Additional components

---

## Quick Reference Links

### Getting Started
- [Overview](./01-overview.md)
- [Foundations](./02-foundations.md)
- [Components](./03-components/README.md)

### Common Tasks
- [Creating a new component](./08-governance.md#contribution-workflow)
- [Adding a new color](./02-foundations.md#colors)
- [Implementing dark mode](./07-technical.md#theming)

### Reference
- [Button API](./03-components/buttons.md)
- [Design Tokens](./02-foundations.md#design-tokens)
- [Accessibility Checklist](./06-accessibility.md#testing-checklist)

---

## Feedback

Have suggestions or questions about the design system?

- Post in `#design-system` Slack channel
- Create an issue in GitHub
- Join office hours
- Email the design system team

---

**Next:** [Full Example Page](../10-example-page.md) - Complete reference implementation

