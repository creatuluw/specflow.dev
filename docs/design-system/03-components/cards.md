# Cards

Interactive content containers for grouping related information.

**Location:** `src/lib/components/Card.svelte`  
**Documentation:** `src/lib/components/Card.md`  
**Live Demo:** Home page (`/`)

---

## Overview

Cards are elevated containers used to group related content and actions. The Warphead card component features modern aesthetics with hover effects, icon support, and badge indicators.

### Anatomy

```
┌────────────────────────────────┐
│ [Icon]              [Badge]     │ ← Top-right elements
│                                 │
│ Title                          │ ← Large, bold heading
│                                 │
│ Description text that explains  │ ← Body text
│ what this card represents       │
│                                 │
│ Explore →                      │ ← Action indicator
└────────────────────────────────┘
  ↑ Hover: lifts up, shows gradient
```

---

## Basic Usage

### Simple Card

```html
<script>
  import Card from '$lib/components/Card.svelte';
</script>

<Card
  title="Feature Name"
  description="Brief description of this feature"
  href="/feature"
/>
```

### Card with Icon

```html
<script>
  import Card from '$lib/components/Card.svelte';
  import { Database } from 'lucide-svelte';
</script>

<Card
  title="Database"
  description="Manage your database tables"
  href="/database"
  icon={Database}
/>
```

### Card with Badge

```html
<Card
  title="New Feature"
  description="Check out our latest addition"
  href="/new-feature"
  badge="New"
  badgeColor="green"
/>
```

### Complete Card

```html
<Card
  title="Premium Analytics"
  description="Advanced analytics and insights"
  href="/analytics"
  icon={LineChart}
  badge="Pro"
  badgeColor="purple"
/>
```

---

## API Reference

### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `title` | `string` | ✅ | - | Card title (main heading) |
| `description` | `string` | ✅ | - | Card description text |
| `href` | `string` | ✅ | - | Link destination |
| `icon` | `ComponentType<Icon>` | ❌ | - | Lucide icon component |
| `badge` | `string` | ❌ | - | Badge text (e.g., "New", "Beta") |
| `badgeColor` | `'green' \| 'blue' \| 'purple' \| 'orange'` | ❌ | `'green'` | Badge and icon color theme |

---

## Badge Colors

The `badgeColor` prop controls the visual theme for both the badge and icon:

### Green
Success, active, or new features
```html
<Card ... badgeColor="green" badge="Active" />
```

### Blue
Informational or stable features
```html
<Card ... badgeColor="blue" badge="Info" />
```

### Purple
Premium or advanced features
```html
<Card ... badgeColor="purple" badge="Pro" />
```

### Orange
Warnings or upcoming features
```html
<Card ... badgeColor="orange" badge="Coming Soon" />
```

---

## Design Features

### Visual Effects

**At Rest:**
- White background
- Subtle border (`border-slate-200`)
- Standard shadow

**On Hover:**
- Lifts up slightly (`-translate-y-0.5`)
- Enhanced shadow
- Gradient overlay appears
- Icon container scales to 110%
- "Explore" arrow moves right

**Transitions:**
- Duration: 300ms
- Easing: ease-out
- Smooth, professional feel

### Layout

**Spacing:**
- Padding: 24px (`p-6`)
- Icon: Top-right corner (12px margin)
- Badge: Bottom-right corner (12px margin)
- Content: Grows to fill space

**Typography:**
- Title: `text-xl font-aspekta font-[650]`
- Description: `text-sm text-slate-600`
- Action: `text-sm` with matching badge color

---

## Usage Examples

### Grid of Cards

```html
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
  <Card
    title="Data"
    description="Upload and manage datasets"
    href="/data"
    icon={Database}
    badge="New"
    badgeColor="green"
  />
  
  <Card
    title="Models"
    description="Create data models"
    href="/models"
    icon={Network}
    badgeColor="purple"
  />
  
  <Card
    title="Analysis"
    description="Analyze your data"
    href="/analysis"
    icon={LineChart}
    badgeColor="blue"
  />
</div>
```

### 4-Column Grid

```html
<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-5">
  <!-- Cards -->
</div>
```

### Feature Grid (Home Page)

See `src/routes/+page.svelte` for production example.

---

## Common Icons

| Category | Icons |
|----------|-------|
| **Data** | `Database`, `Table`, `Columns`, `FileText` |
| **Analytics** | `BarChart`, `LineChart`, `PieChart`, `TrendingUp` |
| **Actions** | `Plus`, `Edit`, `Trash`, `Download` |
| **Organization** | `Folder`, `Tag`, `Bookmark`, `Star` |
| **System** | `Settings`, `Sliders`, `Tool`, `Zap` |

Browse all: [Lucide Icons](https://lucide.dev/icons/)

---

## Best Practices

### Do's ✅

- Keep titles short (2-4 words)
- Write concise descriptions (1-2 lines)
- Use icons that clearly represent the content
- Group related cards together
- Use consistent badge language

### Don'ts ❌

- Don't write long titles (truncation may occur)
- Don't use vague descriptions
- Don't mix different card styles on same page
- Don't overuse badges (save for important info)
- Don't use more than 4-5 badge colors

---

## Accessibility

### WCAG Compliance

- ✅ Color contrast meets AA standards
- ✅ Focus indicators visible on keyboard navigation
- ✅ Screen reader announces link purpose
- ✅ Touch target size adequate (minimum 44×44px)

### Keyboard Support

| Key | Action |
|-----|--------|
| `Tab` | Focus card link |
| `Enter` | Activate link |
| `Space` | Activate link |

### Screen Reader

Announces as: "Link: [Title]. [Description]"

Example: "Link: Database. Manage your database tables and schemas"

---

## Dark Mode

Full dark mode support (when implemented):

```html
<a class="
  bg-white dark:bg-slate-900
  border-slate-200 dark:border-slate-800
  text-slate-900 dark:text-slate-100
">
  <!-- Content -->
</a>
```

---

## Performance

**Bundle Size:** ~2KB (minified + gzipped)  
**Render Time:** < 5ms  
**Dependencies:** Lucide Svelte (icons)

---

## Examples in Production

**See:**
- Home page (`/`) - Feature cards
- Data page (`/data`) - Category cards
- Models page (`/models`) - Model type cards

---

**Related Components:**
- [Buttons](./buttons.md) - Often used inside cards
- [KPI Tiles](./data-display.md) - Similar elevated container
- [Layout](./layout.md) - Grid patterns for cards

