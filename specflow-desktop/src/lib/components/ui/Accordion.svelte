<script lang="ts">
    /**
     * Accordion Component
     * Expandable sections for FAQs and content organization
     *
     * Usage:
     * <Accordion items={[
     *   { title: 'Question 1', content: 'Answer 1...' },
     *   { title: 'Question 2', content: 'Answer 2...', defaultOpen: true }
     * ]} />
     */

    interface AccordionItem {
        id?: string;
        title: string;
        content: string;
        defaultOpen?: boolean;
    }

    interface Props {
        items: AccordionItem[];
        class?: string;
        allowMultiple?: boolean;
    }

    let {
        items,
        class: className = '',
        allowMultiple = false,
    }: Props = $props();

    // Track which items are open
    let openItems: Set<string> = $state(new Set());

    // Initialize default open items
    $effect(() => {
        items.forEach((item, index) => {
            if (item.defaultOpen) {
                openItems.add(item.id || `accordion-${index}`);
            }
        });
    });

    function toggleItem(id: string) {
        if (openItems.has(id)) {
            openItems.delete(id);
        } else {
            if (!allowMultiple) {
                openItems.clear();
            }
            openItems.add(id);
        }
        openItems = new Set(openItems); // Trigger reactivity
    }

    function isOpen(id: string): boolean {
        return openItems.has(id);
    }
</script>

<div class="accordion space-y-3 {className}">
    {#each items as item, index (item.id || index)}
        {@const itemId = item.id || `accordion-${index}`}
        <div class="border border-zinc-200 rounded-xl overflow-hidden">
            <button
                type="button"
                class="w-full flex items-center justify-between p-4 bg-white hover:bg-zinc-50 transition-colors"
                onclick={() => toggleItem(itemId)}
                aria-expanded={isOpen(itemId)}
                aria-controls="{itemId}-content"
            >
                <span class="font-medium text-sm text-zinc-900">{item.title}</span>
                <span
                    class="iconify transition-transform duration-200 {isOpen(itemId) ? 'rotate-180' : ''}"
                    data-icon="mdi:chevron-down"
                ></span>
            </button>
            <div
                id="{itemId}-content"
                class="overflow-hidden transition-all duration-200 {isOpen(itemId) ? 'max-h-96' : 'max-h-0'}"
            >
                <div class="mx-4 mb-4 p-4 text-sm text-zinc-600 bg-zinc-50 rounded-lg">
                    {item.content}
                </div>
            </div>
        </div>
    {/each}
</div>

<style>
    .accordion {
        width: 100%;
    }

    button {
        text-align: left;
        border: none;
        cursor: pointer;
    }

    button:focus-visible {
        outline: 2px solid #18181b;
        outline-offset: 2px;
    }

    .iconify {
        display: inline-block;
        vertical-align: middle;
        font-size: 1.25rem;
    }

    .rotate-180 {
        transform: rotate(180deg);
    }
</style>
