<script lang="ts">
	import Button from './ui/Button.svelte';

	export interface CriteriaItem {
		id: string;
		text: string;
		createdAt: string;
	}

	let {
		criteria = $bindable([]),
		placeholder = 'Enter acceptance criteria...',
		maxItems = 10,
		disabled = false,
		onadd,
		onremove,
		onupdate,
		onchange,
	}: {
		criteria?: CriteriaItem[];
		placeholder?: string;
		maxItems?: number;
		disabled?: boolean;
		onadd?: (event: { text: string }) => void;
		onremove?: (event: { id: string }) => void;
		onupdate?: (event: { id: string; text: string }) => void;
		onchange?: (event: { criteria: CriteriaItem[] }) => void;
	} = $props();

	let newCriteriaText = $state('');
	let editingId = $state<string | null>(null);
	let editText = $state('');

	function addCriteria() {
		if (!newCriteriaText.trim() || disabled) return;

		const newItem: CriteriaItem = {
			id: `criteria-${Date.now()}`,
			text: newCriteriaText.trim(),
			createdAt: new Date().toISOString(),
		};

		criteria.push(newItem);
		onadd?.({ text: newItem.text });
		onchange?.({ criteria: [...criteria] });

		newCriteriaText = '';
	}

	function removeCriteria(id: string) {
		const index = criteria.findIndex((c) => c.id === id);
		if (index >= 0) {
			criteria.splice(index, 1);
			onremove?.({ id });
			onchange?.({ criteria: [...criteria] });
		}
	}

	function startEdit(id: string) {
		const item = criteria.find((c) => c.id === id);
		if (item) {
			editingId = id;
			editText = item.text;
		}
	}

	function saveEdit(id: string) {
		const index = criteria.findIndex((c) => c.id === id);
		if (index >= 0) {
			criteria[index].text = editText.trim();
			onupdate?.({ id, text: editText.trim() });
			onchange?.({ criteria: [...criteria] });
			editingId = null;
			editText = '';
		}
	}

	function cancelEdit() {
		editingId = null;
		editText = '';
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter' && !e.shiftKey) {
			e.preventDefault();
			addCriteria();
		}
	}
</script>

<div class="criteria-list-container">
	{#if criteria.length > 0}
		<ul class="criteria-list">
			{#each criteria as item (item.id)}
				<li class="criteria-item fade-in">
					{#if editingId === item.id}
						<div class="criteria-edit">
							<textarea
								bind:value={editText}
								class="input"
								rows="2"
								autofocus
							/>
							<div class="edit-actions">
								<Button size="sm" variant="success" onclick={() => saveEdit(item.id)}>
									Save
								</Button>
								<Button size="sm" variant="ghost" onclick={cancelEdit}>
									Cancel
								</Button>
							</div>
						</div>
					{:else}
						<div class="criteria-content">
							<span class="criteria-text">{item.text}</span>
						</div>
						<div class="criteria-actions">
							<button
								class="icon-btn"
								onclick={() => startEdit(item.id)}
								disabled={disabled}
								aria-label="Edit criteria"
							>
								<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
									<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5c-.9.94-2.48 1.45-3.5 1.5a5.5 5.5 0 0 1-1.5-.5L2 21l.5-1.5c.05-1.02.56-2.6 1.5-3.5L17 3z"/>
								</svg>
							</button>
							<button
								class="icon-btn"
								onclick={() => removeCriteria(item.id)}
								disabled={disabled}
								aria-label="Remove criteria"
							>
								<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
									<path d="M18 6 6 18"/><path d="m 6 6 12 12"/>
								</svg>
							</button>
						</div>
					{/if}
				</li>
			{/each}
		</ul>
	{/if}

	<div class="criteria-input-section">
		<div class="input-wrapper">
			<textarea
				bind:value={newCriteriaText}
				placeholder={placeholder}
				class="input"
				rows="2"
				disabled={disabled || criteria.length >= maxItems}
				onkeydown={handleKeydown}
			/>
			<Button
				variant="primary"
				size="sm"
				onclick={addCriteria}
				disabled={!newCriteriaText.trim() || disabled || criteria.length >= maxItems}
			>
				<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<path d="M5 12h14"/><path d="M12 5v14"/>
				</svg>
				Add
			</Button>
		</div>
		{#if criteria.length >= maxItems}
			<p class="max-reached">Maximum {maxItems} criteria reached</p>
		{:else}
			<p class="hint">Press Enter to add, Shift+Enter for new line</p>
		{/if}
	</div>
</div>

<style>
	.criteria-list-container {
		display: flex;
		flex-direction: column;
		gap: 16px;
		width: 100%;
	}

	.criteria-list {
		display: flex;
		flex-direction: column;
		gap: 8px;
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.criteria-item {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 12px;
		padding: 12px 16px;
		background: var(--glass-50);
		border-radius: 8px;
		border-left: 3px solid var(--primary-400);
		transition: all 0.2s ease;
	}

	.criteria-item:hover {
		background: var(--glass-100);
	}

	.criteria-content {
		flex: 1;
		min-width: 0;
	}

	.criteria-text {
		font-size: 0.875rem;
		line-height: 1.5;
		color: var(--text-primary);
		word-wrap: break-word;
	}

	.criteria-actions {
		display: flex;
		gap: 8px;
		opacity: 0;
		transition: opacity 0.2s ease;
	}

	.criteria-item:hover .criteria-actions {
		opacity: 1;
	}

	.icon-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 32px;
		height: 32px;
		border-radius: 6px;
		border: 1px solid var(--border-glass);
		background: var(--glass-100);
		color: var(--text-secondary);
		cursor: pointer;
		transition: all 0.2s ease;
	}

	.icon-btn:hover:not(:disabled) {
		background: var(--glass-200);
		color: var(--text-primary);
	}

	.icon-btn:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}

	.criteria-edit {
		display: flex;
		flex-direction: column;
		gap: 8px;
		width: 100%;
	}

	.edit-actions {
		display: flex;
		gap: 8px;
		justify-content: flex-end;
	}

	.criteria-input-section {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.input-wrapper {
		display: flex;
		gap: 8px;
		align-items: flex-start;
	}

	.input-wrapper .input {
		flex: 1;
		min-height: 60px;
		resize: vertical;
	}

	.hint,
	.max-reached {
		font-size: 0.75rem;
		color: var(--text-muted);
		margin-top: 4px;
	}

	.max-reached {
		color: var(--warning);
	}

	@media (max-width: 768px) {
		.input-wrapper {
			flex-direction: column;
		}

		.input-wrapper .input {
			width: 100%;
		}
	}
</style>
