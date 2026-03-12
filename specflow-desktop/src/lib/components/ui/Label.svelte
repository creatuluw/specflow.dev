<script lang="ts">
    import { type Snippet } from 'svelte';

    /**
     * Label Component
     * Status labels, tags, and form labels matching the design system
     *
     * Usage:
     * <Label variant="status" color="blue">In Progress</Label>
     * <Label variant="outlined" color="green">Completed</Label>
     * <Label variant="form">Field Name</Label>
     */

    type LabelVariant = 'status' | 'outlined' | 'form' | 'inline' | 'count';
    type LabelColor = 'blue' | 'green' | 'yellow' | 'red' | 'zinc' | 'primary';

    interface Props {
        variant?: LabelVariant;
        color?: LabelColor;
        size?: 'sm' | 'md' | 'lg';
        helperText?: string;
        required?: boolean;
        optional?: boolean;
        class?: string;
        children?: Snippet;
    }

    let {
        variant = 'status',
        color = 'zinc',
        size = 'md',
        helperText,
        required = false,
        optional = false,
        class: className = '',
        children,
    }: Props = $props();

    // Status label color classes
    const statusColors: Record<LabelColor, string> = {
        blue: 'bg-blue-100 text-blue-700',
        green: 'bg-green-100 text-green-700',
        yellow: 'bg-yellow-100 text-yellow-700',
        red: 'bg-red-100 text-red-700',
        zinc: 'bg-zinc-100 text-zinc-700',
        primary: 'bg-zinc-900 text-white'
    };

    // Outlined label color classes
    const outlinedColors: Record<LabelColor, string> = {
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

    const formSizeClasses = {
        sm: 'text-xs',
        md: 'text-xs',
        lg: 'text-sm'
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
        // Form variant
        return `block font-medium uppercase tracking-wider ${formSizeClasses[size]} text-zinc-500`;
    }
</script>

{#if variant === 'form'}
    <label class={`label ${className}`}>
        <span class="label-text">
            {#if children}
                {@render children()}
            {/if}
            {#if required}
                <span class="text-red-500 ml-0.5">*</span>
            {/if}
            {#if optional}
                <span class="text-zinc-400 font-normal normal-case ml-1">Optional</span>
            {/if}
        </span>
        {#if helperText}
            <span class="block text-zinc-400 font-normal normal-case mt-0.5">{helperText}</span>
        {/if}
    </label>
{:else}
    <span class={`${getClasses()} ${className}`}>
        {#if children}
            {@render children()}
        {/if}
    </span>
{/if}

<style>
    .label {
        display: block;
        margin-bottom: 0.5rem;
    }

    .label-text {
        display: flex;
        align-items: center;
        gap: 0.25rem;
    }
</style>
