<script lang="ts">
	import { type Snippet } from 'svelte';
	import type { ChatMessage } from '$lib/types/spec';

	type ChatMessageProps = {
		message: ChatMessage;
		isUser: boolean;
		avatar?: string;
		showTimestamp?: boolean;
	};

	let {
		message,
		isUser = false,
		avatar = '',
		showTimestamp = true,
	}: ChatMessageProps = $props();

	function formatTime(timestamp: string): string {
		return new Date(timestamp).toLocaleTimeString('en-US', {
			hour: '2-digit',
			minute: '2-digit',
		});
	}

	function getInitials(name: string): string {
		return name
			.split(' ')
			.map((n) => n[0])
			.join('')
			.toUpperCase()
			.slice(0, 2);
	}
</script>

<div class="chat-message {isUser ? 'user' : 'assistant'} fade-in">
	<!-- Avatar -->
	<div class="chat-message-avatar">
		{#if avatar}
			<img src={avatar} alt={isUser ? 'User' : 'AI'} class="avatar-image" />
		{:else}
			{isUser ? 'U' : 'AI'}
		{/if}
	</div>

	<!-- Message Content -->
	<div class="chat-message-content">
		{#if showTimestamp}
			<div class="message-header">
				<span class="message-sender">{isUser ? 'You' : 'SpecFlow AI'}</span>
				<span class="message-time">{formatTime(message.timestamp)}</span>
			</div>
		{/if}

		<div class="message-body">
			{#each message.content.split('\n') as line, i}
				<p class={i === 0 ? 'mb-0' : ''}>{line}</p>
			{/each}
		</div>
	</div>
</div>

<style>
	.chat-message {
		display: flex;
		gap: 12px;
		padding: 16px;
		margin-bottom: 16px;
		animation: fadeIn 0.3s ease-out;
	}

	.chat-message.user {
		flex-direction: row-reverse;
	}

	.chat-message-avatar {
		width: 32px;
		height: 32px;
		border-radius: 50%;
		background: var(--primary-500);
		display: flex;
		align-items: center;
		justify-content: center;
		font-weight: 600;
		font-size: 0.875rem;
		color: white;
		flex-shrink: 0;
	}

	.chat-message-avatar img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		border-radius: 50%;
	}

	.chat-message-content {
		flex: 1;
		background: var(--glass-100);
		border-radius: 12px;
		padding: 12px 16px;
		border: 1px solid var(--border-glass);
		min-width: 0;
	}

	.chat-message.user .chat-message-content {
		background: var(--glass-200);
	}

	.message-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 8px;
		font-size: 0.75rem;
	}

	.message-sender {
		font-weight: 600;
		color: var(--text-primary);
	}

	.message-time {
		color: var(--text-muted);
	}

	.message-body {
		color: var(--text-secondary);
		line-height: 1.6;
	}

	.message-body p {
		margin-bottom: 8px;
	}

	.message-body p.mb-0 {
		margin-bottom: 0;
	}

	.message-body p:last-child {
		margin-bottom: 0;
	}
</style>
