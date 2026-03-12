<script lang="ts">
    /**
     * Tabs Component
     * Supports multiple variants: default (pill-style), underline, and segmented
     *
     * Usage:
     * <Tabs tabs={[{ id: 'overview', label: 'Overview' }, { id: 'specs', label: 'Specs' }]} bind:value={activeTab} />
     * <Tabs variant="underline" tabs={tabs} bind:value={activeTab} />
     */

    type TabVariant = 'default' | 'underline' | 'pill' | 'segmented';

    interface Tab {
        id: string;
        label: string;
        icon?: string;
        disabled?: boolean;
    }

    interface Props {
        tabs: Tab[];
        value?: string;
        variant?: TabVariant;
        class?: string;
        onChange?: (tabId: string) => void;
    }

    let {
        tabs,
        value = $bindable(''),
        variant = 'default',
        class: className = '',
        onChange,
    }: Props = $props();

    // Select first tab if none selected
    if (!value && tabs.length > 0) {
        value = tabs[0].id;
    }

    function selectTab(tabId: string) {
        const tab = tabs.find(t => t.id === tabId);
        if (tab && !tab.disabled) {
            value = tabId;
            onChange?.(tabId);
        }
    }

    // Container classes based on variant
    const containerClasses: Record<TabVariant, string> = {
        default: 'flex gap-1 p-1 bg-zinc-100 rounded-lg w-fit',
        underline: 'flex gap-6 border-b border-zinc-200',
        pill: 'flex gap-2',
        segmented: 'flex gap-1 p-1 bg-zinc-100 rounded-lg w-fit'
    };

    // Tab button classes based on variant and state
    function getTabClasses(tab: Tab, isActive: boolean): string {
        const baseClasses = 'transition-all duration-200';

        const variantStyles: Record<TabVariant, { active: string; inactive: string }> = {
            default: {
                active: 'px-4 py-2 bg-white rounded-md text-sm font-medium shadow-sm text-zinc-900',
                inactive: 'px-4 py-2 text-sm text-zinc-500 hover:text-zinc-900 rounded-md'
            },
            underline: {
                active: 'pb-3 text-sm font-medium border-b-2 border-zinc-900 -mb-px text-zinc-900',
                inactive: 'pb-3 text-sm text-zinc-500 hover:text-zinc-900 border-b-2 border-transparent -mb-px'
            },
            pill: {
                active: 'px-4 py-2 bg-zinc-900 text-white rounded-full text-sm font-medium',
                inactive: 'px-4 py-2 bg-zinc-100 text-zinc-600 rounded-full text-sm hover:bg-zinc-200'
            },
            segmented: {
                active: 'px-4 py-2 bg-white rounded-md text-sm font-medium shadow-sm text-zinc-900',
                inactive: 'px-4 py-2 text-sm text-zinc-500 hover:text-zinc-900 rounded-md'
            }
        };

        const styles = variantStyles[variant];
        return `${baseClasses} ${isActive ? styles.active : styles.inactive} ${tab.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`;
    }
</script>

<div class="tabs-container {className}">
    <!-- Tab List -->
    <div class="tab-list {containerClasses[variant]}" role="tablist">
        {#each tabs as tab (tab.id)}
            <button
                type="button"
                role="tab"
                aria-selected={value === tab.id}
                aria-controls="{tab.id}-panel"
                aria-disabled={tab.disabled}
                class={getTabClasses(tab, value === tab.id)}
                onclick={() => selectTab(tab.id)}
                disabled={tab.disabled}
            >
                {#if tab.icon}
                    <span class="iconify mr-1.5" data-icon={tab.icon}></span>
                {/if}
                {tab.label}
            </button>
        {/each}
    </div>
</div>

<style>
    .tabs-container {
        width: 100%;
    }

    .tab-list {
        display: flex;
    }

    /* Smooth transitions */
    button {
        transition: all 0.2s ease;
    }

    /* Focus styles */
    button:focus-visible {
        outline: 2px solid #18181b;
        outline-offset: 2px;
    }

    /* Icon alignment */
    .iconify {
        display: inline-block;
        vertical-align: middle;
    }
</style>
