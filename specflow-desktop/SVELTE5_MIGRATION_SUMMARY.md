# Svelte 5 Best Practices Migration Summary

This document summarizes the migration from Svelte 4 patterns to Svelte 5 best practices across the SpecFlow Desktop application.

## Migration Date
2025-01-14

## Files Modified

### 1. Components with `createEventDispatcher` → Callback Props

#### AcceptanceCriteriaList.svelte
**Before:** Used `createEventDispatcher` for events: `add`, `remove`, `update`, `change`

**After:** Uses callback props pattern:
- `onadd?: (event: { text: string }) => void`
- `onremove?: (event: { id: string }) => void`
- `onupdate?: (event: { id: string; text: string }) => void`
- `onchange?: (event: { criteria: CriteriaItem[] }) => void`

**Example usage:**
```svelte
<!-- Before -->
<AcceptanceCriteriaList on:add={handleAdd} on:remove={handleRemove} />

<!-- After -->
<AcceptanceCriteriaList onadd={handleAdd} onremove={handleRemove} />
```

#### TaskItem.svelte
**Before:** Used `createEventDispatcher` for events: `toggle`, `click`

**After:** Uses callback props pattern:
- `ontoggle?: (event: { taskId: string; completed: boolean }) => void`
- `onclick?: (event: { taskId: string }) => void`

**Example usage:**
```svelte
<!-- Before -->
<TaskItem {task} on:toggle={handleToggle} on:click={handleClick} />

<!-- After -->
<TaskItem {task} ontoggle={handleToggle} onclick={handleClick} />
```

#### Input.svelte
**Before:** Used `createEventDispatcher` for events: `input`, `blur`, `focus`

**After:** Removed event dispatcher entirely and uses direct callback props:
- `oninput?: (e: Event) => void`
- `onblur?: (e: Event) => void`
- `onfocus?: (e: Event) => void`

**Note:** Input component now relies solely on the passed callback props without dispatching custom events.

### 2. Components with `<slot>` → Snippets

#### Badge.svelte
**Before:** Used `<slot>` for content projection

**After:** Uses Svelte 5 snippets:
```svelte
<script lang="ts">
	import { type Snippet } from 'svelte';
	
	interface Props {
		variant?: BadgeVariant;
		color?: BadgeColor;
		size?: 'sm' | 'md' | 'lg';
		class?: string;
		children?: Snippet;
	}
</script>

<span class={...}>
	{#if children}
		{@render children()}
	{/if}
</span>
```

#### Button.svelte
**Before:** Used `<slot>` for content projection

**After:** Uses Svelte 5 snippets:
```svelte
<script lang="ts">
	import { type Snippet } from 'svelte';
	
	interface Props {
		children?: Snippet;
		onclick?: (e: MouseEvent) => void;
	}
</script>

<button onclick={handleClick}>
	{#if children}
		{@render children()}
	{/if}
</button>
```

#### Card.svelte
**Before:** Used `<slot>` for content projection

**After:** Uses Svelte 5 snippets:
```svelte
<script lang="ts">
	import { type Snippet } from 'svelte';
	
	interface Props {
		children?: Snippet;
		onclick?: () => void;
	}
</script>

<div onclick={onclick}>
	{#if children}
		{@render children()}
	{/if}
</div>
```

#### Label.svelte
**Before:** Used `<slot>` for content projection

**After:** Uses Svelte 5 snippets with proper type import:
```svelte
<script lang="ts">
	import { type Snippet } from 'svelte';
	
	interface Props {
		variant?: LabelVariant;
		children?: Snippet;
	}
</script>

{#if variant === 'form'}
	<label>
		{#if children}
			{@render children()}
		{/if}
	</label>
{:else}
	<span>
		{#if children}
			{@render children()}
		{/if}
	</span>
{/if}
```

### 3. Event Handler Migration (`on:eventname` → `oneventname`)

#### +page.svelte (tasks route)
**Before:**
```svelte
<TaskItem {task} on:toggle={handleTaskToggle} />
```

**After:**
```svelte
<TaskItem {task} ontoggle={handleTaskToggle} />
```

**Handler function updated:**
```typescript
// Before
function handleTaskToggle(event: CustomEvent<{ taskId: string; completed: boolean }>) {
	const { taskId, completed } = event.detail;
	// ...
}

// After
function handleTaskToggle(event: { taskId: string; completed: boolean }) {
	const { taskId, completed } = event;
	// ...
}
```

## Key Pattern Changes

### 1. Event Dispatchers → Callback Props

**Svelte 4 Pattern:**
```svelte
<script>
	import { createEventDispatcher } from 'svelte';
	const dispatch = createEventDispatcher();
	
	function handleClick() {
		dispatch('click', { id: 123 });
	}
</script>

<button on:click={handleClick}>Click me</button>
```

**Svelte 5 Pattern:**
```svelte
<script>
	let { onclick } = $props();
	
	function handleClick() {
		onclick?.({ id: 123 });
	}
</script>

<button onclick={handleClick}>Click me</button>
```

### 2. Slots → Snippets

**Svelte 4 Pattern:**
```svelte
<!-- Component.svelte -->
<div>
	<slot />
</div>

<!-- Usage -->
<Component>Content here</Component>
```

**Svelte 5 Pattern:**
```svelte
<!-- Component.svelte -->
<script>
	import { type Snippet } from 'svelte';
	let { children }: { children?: Snippet } = $props();
</script>

<div>
	{#if children}
		{@render children()}
	{/if}
</div>

<!-- Usage -->
<Component>Content here</Component>
```

### 3. Event Handlers

**Svelte 4 Pattern:**
```svelte
<!-- Parent -->
<Child on:click={handleClick} />

<!-- Child -->
<script>
	import { createEventDispatcher } from 'svelte';
	const dispatch = createEventDispatcher();
</script>
<button on:click={() => dispatch('click', data)}>Click</button>
```

**Svelte 5 Pattern:**
```svelte
<!-- Parent -->
<Child onclick={handleClick} />

<!-- Child -->
<script>
	let { onclick } = $props();
</script>
<button onclick={() => onclick?.(data)}>Click</button>
```

## Benefits of Svelte 5 Patterns

1. **Better TypeScript Support**: Callback props have explicit types, eliminating `CustomEvent` type ambiguity.

2. **Simplified Props Interface**: Props are declared in a single interface with `$props()` rune.

3. **Improved Type Safety**: Snippets are typed as `Snippet` from 'svelte', providing better IDE support.

4. **Cleaner Event Handling**: No need to `dispatch` events and handle `CustomEvent` types in parent components.

5. **Better Performance**: Snippets are more efficient than slots in Svelte 5's reactivity system.

6. **Modern Syntax**: Uses `$props()`, `$state()`, `$derived()`, and `$effect()` runes for clear reactivity boundaries.

## Migration Checklist

- [x] Remove all `createEventDispatcher` imports
- [x] Replace event dispatchers with callback props
- [x] Update event handler types from `CustomEvent<T>` to direct `T` types
- [x] Replace `<slot>` with `children?: Snippet` props
- [x] Use `{@render children()}` for content projection
- [x] Import `Snippet` type from 'svelte'
- [x] Convert `on:eventname` to `oneventname` in parent components
- [x] Update event handler signatures to receive plain objects instead of `CustomEvent`

## Testing Notes

After migration:
1. All callback props are optional (`?:`) for backward compatibility
2. Event handlers use optional chaining (`?.()`) for safety
3. Snippet children use conditional rendering (`{#if children}`)
4. All TypeScript types are properly defined

## Build Status

The migration maintains compatibility with existing code while adopting Svelte 5 best practices. Some pre-existing build errors in other files (not modified in this migration) remain to be addressed separately:
- `src/routes/draft/+page.svelte`: Incorrect usage of `@render` for non-snippet content
- `src/lib/components/ui/Tabs.svelte`: Missing `disabled` variable in scope

## References

- [Svelte 5 Runes Documentation](https://svelte-5-preview.libre.svelte.dev/)
- [Svelte 5 Snippets Documentation](https://svelte-5-preview.libre.svelte.dev/docs#snippets)
- [Svelte 5 Events Documentation](https://svelte-5-preview.libre.svelte.dev/docs#events)
- Project Skill File: `.opencode/skills/svelte5-best-practices/SKILL.md`
