<script lang="ts">
    import { type Snippet } from 'svelte';

    /**
     * Button Component
     * Primary UI button with multiple variants matching the design system
     *
     * Usage:
     * <Button variant="primary">Click me</Button>
     * <Button variant="secondary" size="sm">Small</Button>
     * <Button variant="ghost" icon="mdi:plus">With Icon</Button>
     */

    type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'success' | 'danger';
    type ButtonSize = 'sm' | 'md' | 'lg';

    interface Props {
        variant?: ButtonVariant;
        size?: ButtonSize;
        disabled?: boolean;
        loading?: boolean;
        icon?: string;
        iconPosition?: 'left' | 'right';
        type?: 'button' | 'submit' | 'reset';
        class?: string;
        children?: Snippet;
        onclick?: (e: MouseEvent) => void;
    }

    let {
        variant = 'primary',
        size = 'md',
        disabled = false,
        loading = false,
        icon,
        iconPosition = 'left',
        type = 'button',
        class: className = '',
        children,
        onclick,
    }: Props = $props();

    const baseClasses = 'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 rounded-lg';

    const variantClasses: Record<ButtonVariant, string> = {
        primary: 'bg-zinc-900 text-white hover:bg-zinc-700 focus:ring-zinc-500',
        secondary: 'bg-zinc-100 text-zinc-900 hover:bg-zinc-200 focus:ring-zinc-500 border border-zinc-300',
        ghost: 'bg-transparent text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 focus:ring-zinc-500 border border-zinc-300',
        success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500',
        danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500'
    };

    const sizeClasses: Record<ButtonSize, string> = {
        sm: 'px-3 py-1.5 text-xs',
        md: 'px-4 py-2 text-sm',
        lg: 'px-6 py-2.5 text-sm'
    };

    const isDisabled = $derived(disabled || loading);

    let buttonClass = $derived(
        `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${isDisabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'cursor-pointer'} ${className}`
    );

    function handleClick(e: MouseEvent) {
        if (isDisabled) return;
        onclick?.(e);
    }
</script>

<button
    {type}
    class={buttonClass}
    disabled={isDisabled}
    onclick={handleClick}
    aria-disabled={isDisabled}
    aria-busy={loading}
>
    {#if loading}
        <svg
            class="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
        >
            <circle
                class="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                stroke-width="4"
            ></circle>
            <path
                class="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
        </svg>
        <span>Loading...</span>
    {:else}
        {#if icon && iconPosition === 'left'}
            <span class="iconify" data-icon={icon}></span>
        {/if}
        {#if children}
            {@render children()}
        {/if}
        {#if icon && iconPosition === 'right'}
            <span class="iconify" data-icon={icon}></span>
        {/if}
    {/if}
</button>

<style>
    .iconify {
        display: inline-block;
        vertical-align: middle;
    }
</style>
