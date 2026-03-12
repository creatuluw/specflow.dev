<script lang="ts">
    /**
     * ChatBubble Component
     * Chat messages for interview/conversation interface
     *
     * Usage:
     * <ChatBubble type="agent" message="Hello! How can I help?" />
     * <ChatBubble type="user" message="I need help with my spec." />
     */

    type ChatType = 'agent' | 'user';

    interface Props {
        type: ChatType;
        message: string;
        avatar?: string;
        icon?: string;
        class?: string;
    }

    let {
        type,
        message,
        avatar,
        icon,
        class: className = '',
    }: Props = $props();

    const isAgent = $derived(type === 'agent');
</script>

<div class="chat-wrapper flex gap-3 {isAgent ? '' : 'justify-end'} {className}">
    {#if isAgent}
        <div class="avatar flex-shrink-0">
            {#if icon}
                <div class="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
                    <span class="iconify text-white text-sm" data-icon={icon}></span>
                </div>
            {:else if avatar}
                <img src={avatar} alt="Agent" class="w-8 h-8 rounded-lg object-cover" />
            {:else}
                <div class="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center">
                    <span class="iconify text-white text-sm" data-icon="mdi:robot"></span>
                </div>
            {/if}
        </div>
    {/if}

    <div class="bubble {isAgent ? 'bg-zinc-100 rounded-2xl rounded-tl-sm' : 'bg-zinc-900 text-white rounded-2xl rounded-tr-sm'} px-4 py-3 max-w-md">
        <p class="text-sm">{message}</p>
    </div>

    {#if !isAgent}
        <div class="avatar flex-shrink-0">
            {#if avatar}
                <img src={avatar} alt="User" class="w-8 h-8 rounded-lg object-cover" />
            {:else}
                <div class="w-8 h-8 bg-zinc-200 rounded-lg flex items-center justify-center">
                    <span class="iconify text-zinc-600 text-sm" data-icon="mdi:account"></span>
                </div>
            {/if}
        </div>
    {/if}
</div>

<style>
    .chat-wrapper {
        animation: fadeIn 0.3s ease forwards;
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .bubble {
        word-wrap: break-word;
        overflow-wrap: break-word;
    }
</style>
