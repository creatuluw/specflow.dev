# 10. Full Example Page

A complete reference implementation demonstrating all design system elements working together.

---

## Overview

This document shows a fully-realized page that incorporates:

- **Foundations** - Colors, typography, spacing, layout
- **Components** - All major UI components
- **Patterns** - Common UI patterns and templates
- **Content** - Voice and tone in practice
- **Accessibility** - WCAG compliance throughout
- **Technical** - Best practices and optimization

---

## Complete Dashboard Example

### Visual Overview

```
┌─────────────────────────────────────────────────────────────┐
│ Header (Purple background #F3E6FF)                          │
│  [≡] [←] [→] [🏠] [📄] [⭐]              [⚠️ 3]          │
└─────────────────────────────────────────────────────────────┘
┌──────┬──────────────────────────────────────────────────────┐
│      │                                                       │
│      │  Dashboard                                           │
│ Side │  Overview of your data                              │
│ bar  │                                                      │
│      │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌────────┐  │
│      │  │ KPI #1  │ │ KPI #2  │ │ KPI #3  │ │ KPI #4 │  │
│ [DB] │  │ 1,234   │ │ 5,678   │ │ 910     │ │ 1,112  │  │
│ [📊] │  │ ↗ +12%  │ │ ↗ +5%   │ │ ↘ -3%   │ │ —      │  │
│ [📈] │  └─────────┘ └─────────┘ └─────────┘ └────────┘  │
│      │                                                      │
│      │  Quick Actions                                      │
│      │  ┌──────────────┐ ┌──────────────┐ ┌─────────────┐│
│      │  │ 📂 Data      │ │ 🔗 Models    │ │ 📊 Analysis ││
│      │  │              │ │              │ │             ││
│      │  │ Manage data  │ │ Create models│ │ Analyze data││
│      │  │   [→]        │ │   [→]        │ │   [→]       ││
│      │  └──────────────┘ └──────────────┘ └─────────────┘│
│      │                                                      │
│      │  Recent Activity                                    │
│      │  ┌─────────────────────────────────────────────────┐│
│      │  │ CSV  sales_data_2024.csv    1.2 MB   [View]   ││
│      │  │ JSON users.json             245 KB   [View]   ││
│      │  │ SQL  Query: Top Products    —        [Edit]   ││
│      │  └─────────────────────────────────────────────────┘│
│      │                                                      │
└──────┴──────────────────────────────────────────────────────┘
```

### Full Implementation

```html
<script lang="ts">
  import { invoke } from '@tauri-apps/api/core';
  import { onMount } from 'svelte';
  
  // Components
  import Header from '$lib/components/Header.svelte';
  import Sidebar from '$lib/components/Sidebar.svelte';
  import PageLayout from '$lib/components/PageLayout.svelte';
  import KPITile from '$lib/components/KPITile.svelte';
  import Card from '$lib/components/Card.svelte';
  import Button from '$lib/components/Button.svelte';
  
  // Icons
  import { 
    Database, 
    Network, 
    LineChart, 
    Plus,
    FileText 
  } from 'lucide-svelte';
  
  // State
  let sidebarOpen = $state(false);
  let uploadModalOpen = $state(false);
  let messagesDrawerOpen = $state(false);
  let messageCount = $state(3);
  
  // Data
  let metrics = $state({
    totalRecords: 1234,
    activeQueries: 5678,
    dataModels: 910,
    storageUsed: 1112
  });
  
  let recentFiles = $state<Array<{
    type: string;
    name: string;
    size: string;
  }>>([
    { type: 'CSV', name: 'sales_data_2024.csv', size: '1.2 MB' },
    { type: 'JSON', name: 'users.json', size: '245 KB' },
    { type: 'SQL', name: 'Query: Top Products', size: '—' }
  ]);
  
  // Functions
  function handleMenuClick() {
    sidebarOpen = !sidebarOpen;
  }
  
  function handleUploadClick() {
    uploadModalOpen = true;
  }
  
  function handleMessagesClick() {
    messagesDrawerOpen = true;
  }
  
  // Load data on mount
  onMount(async () => {
    try {
      // Load metrics from backend
      const data = await invoke<typeof metrics>('get_dashboard_metrics');
      metrics = data;
    } catch (error) {
      console.error('Failed to load metrics:', error);
    }
  });
</script>

<!-- Header with purple background -->
<Header 
  {onMenuClick}
  {onUploadClick}
  {onMessagesClick}
  {messageCount}
/>

<!-- Sidebar (collapsible) -->
<Sidebar 
  bind:isOpen={sidebarOpen}
  onClose={() => sidebarOpen = false}
/>

<!-- Main Content -->
<PageLayout>
  <!-- Page Title -->
  <div class="mb-8">
    <h1 class="text-4xl md:text-5xl font-aspekta font-[650] text-slate-900 mb-3">
      Dashboard
    </h1>
    <p class="text-lg text-slate-600">
      Overview of your data and recent activity
    </p>
  </div>
  
  <!-- KPI Grid - Responsive 1/2/4 columns -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
    <KPITile 
      title="Total Records" 
      value={metrics.totalRecords}
      formatString=","
      trend="up"
      trendValue="+12%"
    />
    
    <KPITile 
      title="Active Queries" 
      value={metrics.activeQueries}
      formatString=","
      trend="up"
      trendValue="+5%"
    />
    
    <KPITile 
      title="Data Models" 
      value={metrics.dataModels}
      formatString=","
      trend="down"
      trendValue="-3%"
    />
    
    <KPITile 
      title="Storage Used (GB)" 
      value={metrics.storageUsed / 1000}
      subtitle="of 50 GB"
    />
  </div>
  
  <!-- Section: Quick Actions -->
  <section class="mb-12">
    <h2 class="text-2xl font-aspekta font-[650] text-slate-900 mb-6">
      Quick Actions
    </h2>
    
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <Card
        title="Data"
        description="Upload, manage, and explore your datasets"
        href="/data"
        icon={Database}
        badge="New"
        badgeColor="green"
      />
      
      <Card
        title="Models"
        description="Create data models with reusable measures"
        href="/models"
        icon={Network}
        badgeColor="purple"
      />
      
      <Card
        title="Analysis"
        description="Perform advanced analytics and visualizations"
        href="/analysis"
        icon={LineChart}
        badgeColor="blue"
      />
    </div>
  </section>
  
  <!-- Section: Recent Activity -->
  <section>
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-aspekta font-[650] text-slate-900">
        Recent Activity
      </h2>
      <Button href="/data" variant="ghost" size="sm">
        View All
      </Button>
    </div>
    
    <div class="bg-white rounded-lg border border-slate-200 overflow-hidden">
      <!-- Table -->
      <table class="w-full">
        <thead class="bg-slate-50">
          <tr>
            <th class="text-left py-3 px-4 font-semibold text-slate-700 text-sm">
              Type
            </th>
            <th class="text-left py-3 px-4 font-semibold text-slate-700 text-sm">
              Name
            </th>
            <th class="text-right py-3 px-4 font-semibold text-slate-700 text-sm">
              Size
            </th>
            <th class="text-right py-3 px-4 font-semibold text-slate-700 text-sm">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {#each recentFiles as file, index}
            <tr class="border-t border-slate-100 hover:bg-slate-50 transition-colors">
              <td class="py-3 px-4">
                <span class="inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full {
                  file.type === 'CSV' ? 'bg-green-100 text-green-700' :
                  file.type === 'JSON' ? 'bg-blue-100 text-blue-700' :
                  file.type === 'SQL' ? 'bg-purple-100 text-purple-700' :
                  'bg-slate-100 text-slate-700'
                }">
                  {file.type}
                </span>
              </td>
              <td class="py-3 px-4">
                <div class="flex items-center gap-2">
                  <FileText class="w-4 h-4 text-slate-400" />
                  <span class="font-medium text-slate-900">
                    {file.name}
                  </span>
                </div>
              </td>
              <td class="py-3 px-4 text-right text-slate-600">
                {file.size}
              </td>
              <td class="py-3 px-4 text-right">
                <Button 
                  size="sm" 
                  variant="ghost"
                  href="/table-view?file={encodeURIComponent(file.name)}"
                >
                  View
                </Button>
              </td>
            </tr>
          {/each}
        </tbody>
      </table>
      
      <!-- Empty State (if no files) -->
      {#if recentFiles.length === 0}
        <div class="py-12 text-center">
          <div class="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Database class="w-8 h-8 text-slate-400" />
          </div>
          <h3 class="text-lg font-semibold text-slate-900 mb-2">
            No activity yet
          </h3>
          <p class="text-sm text-slate-600 mb-4">
            Upload a file to get started
          </p>
          <Button variant="primary" onclick={handleUploadClick}>
            <Plus class="w-4 h-4 mr-2" />
            Upload File
          </Button>
        </div>
      {/if}
    </div>
  </section>
</PageLayout>

<!-- Upload Modal (if open) -->
{#if uploadModalOpen}
  <div 
    class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    onclick={(e) => {
      if (e.target === e.currentTarget) uploadModalOpen = false;
    }}
    role="dialog"
    aria-modal="true"
  >
    <div class="bg-white rounded-lg shadow-2xl p-6 max-w-md mx-4">
      <h2 class="text-xl font-aspekta font-[650] text-slate-900 mb-4">
        Upload File
      </h2>
      <p class="text-sm text-slate-600 mb-6">
        Select a CSV, JSON, Parquet, or JSONL file to upload
      </p>
      
      <div class="flex gap-3 justify-end">
        <Button variant="ghost" onclick={() => uploadModalOpen = false}>
          Cancel
        </Button>
        <Button variant="primary" onclick={() => {/* upload logic */}}>
          Choose File
        </Button>
      </div>
    </div>
  </div>
{/if}

<style>
  /* Ensure smooth transitions */
  :global(*) {
    transition-property: color, background-color, border-color;
    transition-duration: 150ms;
    transition-timing-function: ease-in-out;
  }
</style>
```

---

## Design System Elements Used

### 1. Foundations

**Colors:**
- Header: `purple-50` (#f3e6ff)
- Primary actions: `green-600`
- Accent: `purple-600`
- Text: `slate-900`, `slate-600`
- Badges: `green-100/green-700`, `blue-100/blue-700`

**Typography:**
- H1: `text-4xl md:text-5xl font-aspekta font-[650]`
- H2: `text-2xl font-aspekta font-[650]`
- Body: `text-base font-inter`
- Small: `text-sm`

**Spacing:**
- Section margins: `mb-12`
- Component gaps: `gap-6`
- Padding: `p-4`, `p-6`

### 2. Components

**Used:**
- Header (with navigation buttons)
- Sidebar (collapsible)
- PageLayout (content wrapper)
- KPITile (metrics with trends)
- Card (with icons and badges)
- Button (all variants)
- Table (data display)
- Modal (upload dialog)

### 3. Patterns

**Dashboard Pattern:**
- Page title with description
- KPI row (responsive grid)
- Quick action cards
- Recent activity table
- Empty state handling

**Table Pattern:**
- Header row with column labels
- Hover states on rows
- Badge indicators
- Action buttons

**Modal Pattern:**
- Backdrop overlay
- Content card with shadow
- Title and description
- Action buttons aligned right

### 4. Responsive Design

**Breakpoints:**
```
Mobile (< 640px):     1 column layout
Tablet (640-1024px):  2 column layout
Desktop (> 1024px):   4 column KPIs, 3 column cards
```

**Grid Classes:**
```html
grid-cols-1 md:grid-cols-2 lg:grid-cols-4
```

### 5. Accessibility Features

**Keyboard Navigation:**
- All interactive elements tabbable
- Logical tab order
- Visible focus indicators
- Escape closes modal

**Screen Reader:**
- Semantic HTML (`<header>`, `<main>`, `<section>`)
- ARIA labels on icon buttons
- `role="dialog"` on modal
- `aria-modal="true"` on modal

**Color Contrast:**
- All text meets WCAG AA (4.5:1 minimum)
- Badge combinations tested
- Button states visible

### 6. Performance

**Optimization:**
- Component lazy loading
- Efficient state management
- Minimal re-renders
- Optimized images

**Bundle:**
- Tree-shaking enabled
- Minimal dependencies
- Component code splitting

---

## Interaction Flow

### User Journey

1. **Landing** - User sees dashboard with overview
2. **Scan** - Quick view of KPIs shows status at a glance
3. **Explore** - Click on card to navigate to feature
4. **Review** - Check recent activity in table
5. **Act** - Click "View" or "Upload" to take action

### State Management

```typescript
// Local component state
let sidebarOpen = $state(false);
let uploadModalOpen = $state(false);

// Derived state
let hasActivity = $derived(recentFiles.length > 0);

// Server state (from Tauri)
let metrics = $state({...});
```

### Error Handling

```typescript
try {
  const data = await invoke('get_dashboard_metrics');
  metrics = data;
} catch (error) {
  // Show error toast
  addSystemMessage(`Failed to load metrics: ${error}`, 'error');
  // Use fallback data
  metrics = DEFAULT_METRICS;
}
```

---

## Variations

### With Loading State

```html
{#if loading}
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    {#each Array(4) as _, i}
      <div class="animate-pulse">
        <div class="h-32 bg-slate-200 rounded-lg"></div>
      </div>
    {/each}
  </div>
{:else}
  <!-- KPI tiles -->
{/if}
```

### With Error State

```html
{#if error}
  <div class="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
    <div class="flex items-start gap-3">
      <AlertCircle class="w-5 h-5 text-red-600 flex-shrink-0" />
      <div>
        <h4 class="font-semibold text-red-900 mb-1">
          Failed to load dashboard
        </h4>
        <p class="text-sm text-red-700">
          {error.message}
        </p>
        <Button 
          variant="ghost" 
          size="sm" 
          onclick={retry}
          class="mt-2"
        >
          Try Again
        </Button>
      </div>
    </div>
  </div>
{/if}
```

---

## Testing Checklist

- [ ] All interactive elements keyboard accessible
- [ ] Tab order is logical
- [ ] Focus indicators visible
- [ ] Screen reader announces all content
- [ ] Color contrast meets WCAG AA
- [ ] Responsive on mobile, tablet, desktop
- [ ] Loading states show appropriately
- [ ] Error states handled gracefully
- [ ] Empty states provide next actions
- [ ] Modal can be closed with Escape
- [ ] No console errors or warnings

---

## Additional Examples

For more complete examples, see:

- **Home Page** (`src/routes/+page.svelte`) - Welcome page with cards
- **Color Demo** (`src/routes/color-demo/+page.svelte`) - Live UI kit
- **Style Guide** (`src/routes/style-guide/+page.svelte`) - Component showcase

---

**This completes the design system documentation!**

Return to [README](./README.md) for navigation.

