<script lang="ts">
	import { type Snippet } from 'svelte';

	/**
	 * Badge Component
	 * Small status indicators and labels matching the design system
	 *
	 * Usage:
	 * <Badge variant="status" color="blue">In Progress</Badge>
	 * <Badge variant="outlined" color="green">Completed</Badge>
	 * <Badge variant="inline" color="primary">New</Badge>
	 */

	type BadgeVariant = 'status' | 'outlined' | 'inline' | 'count';
	type BadgeColor = 'blue' | 'green' | 'yellow' | 'red' | 'zinc' | 'primary';

	interface Props {
		variant?: BadgeVariant;
		color?: BadgeColor;
		size?: 'sm' | 'md' | 'lg';
		class?: string;
		children?: Snippet;
	}

	let {
		variant = 'status',
		color = 'zinc',
		size = 'md',
		class: className = '',
		children,
	}: Props = $props();

	// Status badge color classes (filled background)
	const statusColors: Record<BadgeColor, string> = {
		blue: 'bg-blue-100 text-blue-700',
		green: 'bg-green-100 text-green-700',
		yellow: 'bg-yellow-100 text-yellow-700',
		red: 'bg-red-100 text-red-700',
		zinc: 'bg-zinc-100 text-zinc-700',
		primary: 'bg-zinc-900 text-white'
	};

	// Outlined badge color classes
	const outlinedColors: Record<BadgeColor, string> = {
		blue: 'border border-blue-500 text-blue-600',
		green: 'border border-green-500 text-green-600',
		yellow: 'border border-yellow-500 text-yellow-600',
		red: 'border border-red-500 text-red-600',
		zinc: 'border border-zinc-500 text-zinc-600',
		primary: 'border border-zinc-900 text-zinc-900'
	};

	// Size classes
	const sizeClasses = {
		sm: 'text-xs px-2 py-0.5',
		md: 'text-xs px-3 py-1',
		lg: 'text-sm px-3 py-1'
	};

	// Build class based on variant
	function getClasses(): string {
		if (variant === 'status') {
			return `inline-flex items-center rounded-full font-medium ${sizeClasses[size]} ${statusColors[color]}`;
		}
		if (variant === 'outlined') {
			return `inline-flex items-center rounded-full font-medium ${sizeClasses[size]} ${outlinedColors[color]}`;
		}
		if (variant === 'inline') {
			return `px-2 py-0.5 text-xs rounded ${statusColors[color]}`;
		}
		if (variant === 'count') {
			return `inline-flex items-center justify-center min-w-4 h-4 text-xs font-medium rounded-full ${statusColors[color]}`;
		}
		return '';
	}
</script>

<span class={`${getClasses()} {className}`}>
	{#if children}
		{@render children()}
	{/if}
</span>
