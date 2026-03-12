<script lang="ts">
    /**
     * OptionCard Component
     * Selectable option cards for the options selection page
     *
     * Usage:
     * <OptionCard
     *   option={optionObject}
     *   isSelected={option.id === selectedOptionId}
     *   onselect={handleOptionSelect}
     * />
     */

    interface Option {
        id: string;
        title: string;
        description?: string;
        icon?: string;
        tradeoffs?: string[];
        pros?: string[];
        cons?: string[];
    }

    interface Props {
        option: Option;
        isSelected?: boolean;
        disabled?: boolean;
        class?: string;
        onselect?: (optionId: string) => void;
    }

    let {
        option,
        isSelected = false,
        disabled = false,
        class: className = '',
        onselect,
    }: Props = $props();

    function handleClick() {
        if (!disabled && onselect) {
            onselect(option.id);
        }
    }

    let cardClasses = $derived(`
        bg-white p-5 rounded-xl cursor-pointer transition-all duration-200
        ${isSelected ? 'border-2 border-zinc-900 bg-zinc-50' : 'border border-zinc-200 hover:border-zinc-400'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
    `.trim().replace(/\s+/g, ' '));
</script>

<div
    class={cardClasses}
    onclick={handleClick}
    onkeydown={(e) => e.key === 'Enter' && handleClick()}
    role="button"
    tabindex={disabled ? -1 : 0}
    aria-selected={isSelected}
    aria-disabled={disabled}
>
    <div class="flex items-start gap-3">
        {#if option.icon}
            <div class="w-10 h-10 bg-zinc-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span class="iconify text-zinc-600" data-icon={option.icon}></span>
            </div>
        {:else}
            <div class="flex-shrink-0 mt-1">
                <div class="w-5 h-5 rounded-full border-2 {isSelected ? 'border-zinc-900' : 'border-zinc-300'} flex items-center justify-center">
                    {#if isSelected}
                        <div class="w-2.5 h-2.5 rounded-full bg-zinc-900"></div>
                    {/if}
                </div>
            </div>
        {/if}
        <div class="flex-1">
            <h3 class="font-medium text-sm mb-1 {isSelected ? 'text-zinc-900' : 'text-zinc-700'}">{option.title}</h3>
            {#if option.description}
                <p class="text-xs text-zinc-500">{option.description}</p>
            {/if}
        </div>
        {#if !option.icon}
            <div class="flex-shrink-0">
                {#if isSelected}
                    <span class="iconify text-zinc-900" data-icon="mdi:check"></span>
                {/if}
            </div>
        {/if}
    </div>
</div>

<style>
    div[role="button"]:focus-visible {
        outline: 2px solid #18181b;
        outline-offset: 2px;
    }
</style>
