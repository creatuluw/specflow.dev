# 4. Patterns

Common UI patterns, templates, and best practices for building consistent interfaces.

---

## Form Patterns

### Basic Form Structure

```html
<form>
  <div class="space-y-4">
    <div>
      <Label for="name">Full Name</Label>
      <input
        id="name"
        type="text"
        class="form-input w-full"
        placeholder="Enter your name"
      />
    </div>
    
    <div>
      <Label for="email">Email Address</Label>
      <input
        id="email"
        type="email"
        class="form-input w-full"
        placeholder="you@example.com"
      />
    </div>
    
    <div class="flex gap-3">
      <Button type="submit" variant="primary">Submit</Button>
      <Button type="button" variant="ghost">Cancel</Button>
    </div>
  </div>
</form>
```

### Form Validation

**Inline Validation:**
```html
<div>
  <Label for="email">Email</Label>
  <input
    id="email"
    type="email"
    class="form-input w-full {errors.email ? 'border-red-500' : ''}"
    bind:value={email}
  />
  {#if errors.email}
    <p class="text-sm text-red-600 mt-1">{errors.email}</p>
  {/if}
</div>
```

---

## Navigation Patterns

### Sidebar Navigation

Standard two-column layout with collapsible sidebar.

```html
<div class="flex h-screen">
  <!-- Sidebar -->
  <Sidebar isOpen={sidebarOpen} onClose={() => sidebarOpen = false} />
  
  <!-- Main Content -->
  <div class="flex-1 flex flex-col">
    <Header onMenuClick={() => sidebarOpen = true} />
    <main class="flex-1 overflow-auto p-8">
      <slot />
    </main>
  </div>
</div>
```

---

## Empty States

### No Data Pattern

```html
<div class="flex flex-col items-center justify-center py-12">
  <div class="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
    <Database class="w-8 h-8 text-slate-400" />
  </div>
  <h3 class="text-lg font-semibold text-slate-900 mb-2">
    No data yet
  </h3>
  <p class="text-sm text-slate-600 mb-4">
    Get started by uploading your first file
  </p>
  <Button variant="primary">Upload File</Button>
</div>
```

---

## Error States

### Error Messages

```html
<!-- Inline Error -->
<div class="bg-red-50 border border-red-200 rounded-lg p-4">
  <div class="flex items-start">
    <AlertCircle class="w-5 h-5 text-red-600 mr-3 flex-shrink-0" />
    <div>
      <h4 class="font-semibold text-red-900 mb-1">Upload Failed</h4>
      <p class="text-sm text-red-700">
        The file could not be processed. Please check the format and try again.
      </p>
    </div>
  </div>
</div>
```

---

## Data Display Patterns

### Dashboard Layout

```html
<PageLayout>
  <div class="mb-8">
    <h1 class="text-4xl font-aspekta font-[650] mb-2">Dashboard</h1>
    <p class="text-slate-600">Overview of your data</p>
  </div>
  
  <!-- KPI Grid -->
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
    <KPITile title="Total Records" value="1,234" trend="up" trendValue="+12%" />
    <KPITile title="Active Users" value="456" trend="up" trendValue="+5%" />
    <KPITile title="Queries Today" value="789" trend="down" trendValue="-3%" />
    <KPITile title="Storage Used" value="45 GB" trend="neutral" />
  </div>
  
  <!-- Content Grid -->
  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <Card ... />
    <Card ... />
    <Card ... />
  </div>
</PageLayout>
```

### Table Pattern

```html
<div class="overflow-x-auto">
  <table class="w-full">
    <thead>
      <tr class="border-b border-slate-200">
        <th class="text-left py-3 px-4 font-semibold text-slate-700">Name</th>
        <th class="text-left py-3 px-4 font-semibold text-slate-700">Status</th>
        <th class="text-right py-3 px-4 font-semibold text-slate-700">Actions</th>
      </tr>
    </thead>
    <tbody>
      {#each items as item}
        <tr class="border-b border-slate-100 hover:bg-slate-50">
          <td class="py-3 px-4">{item.name}</td>
          <td class="py-3 px-4">
            <span class="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-700">
              {item.status}
            </span>
          </td>
          <td class="py-3 px-4 text-right">
            <Button size="sm" variant="ghost">Edit</Button>
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>
```

---

## Search and Filter

### Search Bar Pattern

```html
<div class="relative">
  <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
    <Search class="w-5 h-5 text-slate-400" />
  </div>
  <input
    type="search"
    placeholder="Search..."
    class="form-input w-full pl-10"
    bind:value={searchQuery}
  />
</div>
```

---

## Loading States

### Skeleton Loader

```html
<div class="animate-pulse space-y-4">
  <div class="h-8 bg-slate-200 rounded w-1/4"></div>
  <div class="h-4 bg-slate-200 rounded"></div>
  <div class="h-4 bg-slate-200 rounded w-5/6"></div>
</div>
```

### Spinner

```html
<div class="flex items-center justify-center py-12">
  <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
</div>
```

---

## Modal/Dialog Pattern

```html
{#if isOpen}
  <div class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div class="bg-white rounded-lg shadow-2xl p-6 max-w-md mx-4">
      <h2 class="text-xl font-semibold mb-4">Confirm Action</h2>
      <p class="text-slate-600 mb-6">Are you sure you want to proceed?</p>
      
      <div class="flex gap-3 justify-end">
        <Button variant="ghost" onclick={() => isOpen = false}>
          Cancel
        </Button>
        <Button variant="primary" onclick={handleConfirm}>
          Confirm
        </Button>
      </div>
    </div>
  </div>
{/if}
```

---

## Page Templates

### List Page

- Page title with description
- Search and filter controls
- Action buttons (Add, Export, etc.)
- Data table or card grid
- Pagination (if needed)

### Detail Page

- Breadcrumb navigation
- Page title with metadata
- Action buttons (Edit, Delete, etc.)
- Content sections
- Related items sidebar

### Form Page

- Page title
- Form sections with clear labels
- Validation feedback
- Save/Cancel actions
- Confirmation on navigation away

---

## Best Practices

### Do's ✅

- Keep layouts consistent across similar pages
- Provide clear visual feedback
- Use loading states for async operations
- Show empty states with helpful actions
- Group related actions together

### Don'ts ❌

- Don't mix different patterns on the same page
- Don't hide important actions
- Don't use modals for complex forms
- Don't forget mobile responsiveness
- Don't overload pages with too much information

---

**Next:** [Content & Tone](../05-content-tone.md) - Writing guidelines and voice

