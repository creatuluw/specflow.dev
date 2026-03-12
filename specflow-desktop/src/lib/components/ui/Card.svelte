<script lang="ts">
    import { type Snippet } from 'svelte';

    /**
     * Card Component
     * Container for content with optional header and styling variants
     *
     * Usage:
     * <Card>Content here</Card>
     * <Card variant="spec" status="draft">Spec card content</Card>
     * <Card class="p-6">Custom padding</Card>
     */

    type CardVariant = 'default' | 'spec' | 'option' | 'task' | 'stat';
    type CardStatus = 'none' | 'draft' | 'approved' | 'completed';

    interface Props {
        variant?: CardVariant;
        status?: CardStatus;
        selected?: boolean;
        hoverable?: boolean;
        class?: string;
        children?: Snippet;
        onclick?: () => void;
    }

    let {
        variant = 'default',
        status = 'none',
        selected = false,
        hoverable = true,
        class: className = '',
        children,
        onclick,
    }: Props = $props();

    const baseClasses = 'bg-white rounded-xl border border-zinc-200 transition-all duration-200';

    const hoverClasses = hoverable ? 'hover:border-zinc-300 hover:shadow-sm' : '';

    const selectedClasses = selected ? 'border-zinc-900 bg-zinc-50' : '';

    const statusBorderClasses: Record<CardStatus, string> = {
        none: '',
        draft: 'border-l-4 border-l-blue-500',
        approved: 'border-l-4 border-l-green-500',
        completed: 'border-l-4 border-l-emerald-500'
    };

    const variantPadding: Record<CardVariant, string> = {
        default: 'p-5',
        spec: 'p-4',
        option: 'p-5',
        task: 'p-4',
        stat: 'p-5'
    };

    const clickableClasses = onclick ? 'cursor-pointer' : '';

    let cardClasses = $derived(
        `${baseClasses} ${variantPadding[variant]} ${hoverClasses} ${selectedClasses} ${status !== 'none' ? statusBorderClasses[status] : ''} ${clickableClasses} ${className}`.trim().replace(/\s+/g, ' ')
    );
</script>

<div
    class={cardClasses}
    onclick={onclick}
    onkeydown={(e) => e.key === 'Enter' && onclick?.()}
    role={onclick ? 'button' : undefined}
    tabindex={onclick ? 0 : undefined}
>
    {#if children}
        {@render children()}
    {/if}
</div>

<style>
    div:hover {
        border-color: #d4d4d8;
    }

    div:focus-visible {
        outline: 2px solid #18181b;
        outline-offset: 2px;
    }
</style>
