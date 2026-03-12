<script lang="ts">
	import type { Task, TaskComplexity, TaskStatus } from '$lib/types/spec';

	interface Props {
		task: Task;
		showOrder?: boolean;
		showComplexity?: boolean;
		disabled?: boolean;
		className?: string;
		ontoggle?: (event: { taskId: string; completed: boolean }) => void;
		onclick?: (event: { taskId: string }) => void;
	}

	let {
		task,
		showOrder = true,
		showComplexity = true,
		disabled = false,
		className = '',
		ontoggle,
		onclick,
	}: Props = $props();

	let isChecked = $state(task.status === 'completed');

	function handleToggle() {
		if (disabled) return;
		isChecked = !isChecked;
		const newStatus: TaskStatus = isChecked ? 'completed' : 'pending';
		ontoggle?.({ taskId: task.id, completed: isChecked });
	}

	function handleClick() {
		onclick?.({ taskId: task.id });
	}

	function getComplexityColor(complexity: TaskComplexity): string {
		switch (complexity) {
			case 'low':
				return 'low';
			case 'medium':
				return 'medium';
			case 'high':
				return 'high';
			default:
				return 'low';
		}
	}

	function getStatusLabel(status: TaskStatus): string {
		switch (status) {
			case 'completed':
				return 'Completed';
			case 'in-progress':
				return 'In Progress';
			case 'pending':
				return 'Pending';
			default:
				return 'Pending';
		}
	}
</script>

<div
	class="task-item {isChecked ? 'completed' : ''} {disabled ? 'disabled' : ''} {className}"
	role={disabled ? undefined : 'button'}
	tabindex={disabled ? -1 : 0}
	onclick={handleClick}
	onkeydown={(e) => e.key === 'Enter' && handleClick()}
	aria-disabled={disabled}
	aria-checked={isChecked}
>
	{#if showOrder}
		<div class="task-order">
			<span>{task.order}</span>
		</div>
	{/if}

	<input
		type="checkbox"
		class="task-checkbox"
		checked={isChecked}
		disabled={disabled}
		onchange={handleToggle}
		aria-label={`Mark task "${task.title}" as ${isChecked ? 'incomplete' : 'complete'}`}
	/>

	<div class="task-content">
		<div class="task-header">
			<h4 class="task-title">{task.title}</h4>
			{#if showComplexity}
				<span class="task-complexity {getComplexityColor(task.complexity)}">
					{task.complexity}
				</span>
			{/if}
		</div>

		{#if task.description}
			<p class="task-description">{task.description}</p>
		{/if}

		<div class="task-meta">
			<span class="task-status">
				{getStatusLabel(task.status)}
			</span>
			{#if task.estimatedHours}
				<span class="task-effort">
					{task.estimatedHours}h
				</span>
			{/if}
			{#if task.assignee}
				<span class="task-assignee">
					{task.assignee}
				</span>
			{/if}
		</div>
	</div>

	{#if !disabled}
		<div class="task-actions">
			<button
				class="task-edit-btn"
				type="button"
				aria-label="Edit task"
				onclick={(e) => {
					e.stopPropagation();
					onclick?.({ taskId: task.id });
				}}
			>
				<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
					<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
					<path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
				</svg>
			</button>
		</div>
	{/if}
</div>

<style>
	.task-item {
		display: flex;
		align-items: flex-start;
		gap: 12px;
		padding: 16px;
		background: var(--glass-50);
		border-radius: 8px;
		margin-bottom: 8px;
		border-left: 3px solid var(--primary-400);
		transition: all 0.2s ease;
		cursor: pointer;
	}

	.task-item:hover {
		background: var(--glass-100);
		transform: translateX(2px);
	}

	.task-item.completed {
		border-left-color: var(--success);
		opacity: 0.8;
	}

	.task-item.completed .task-title {
		text-decoration: line-through;
		color: var(--text-muted);
	}

	.task-item.disabled {
		opacity: 0.5;
		cursor: not-allowed;
		pointer-events: none;
	}

	.task-order {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 24px;
		height: 24px;
		background: var(--glass-200);
		border-radius: 4px;
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--primary-400);
		flex-shrink: 0;
	}

	.task-checkbox {
		width: 20px;
		height: 20px;
		border-radius: 4px;
		border: 2px solid var(--primary-400);
		cursor: pointer;
		flex-shrink: 0;
		accent-color: var(--success);
		transition: all 0.2s ease;
	}

	.task-checkbox:checked {
		background: var(--success);
		border-color: var(--success);
	}

	.task-content {
		flex: 1;
		min-width: 0;
	}

	.task-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
		margin-bottom: 4px;
		flex-wrap: wrap;
	}

	.task-title {
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--text-primary);
		margin: 0;
	}

	.task-complexity {
		font-size: 0.75rem;
		padding: 2px 8px;
		border-radius: 4px;
		display: inline-block;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.5px;
	}

	.task-complexity.low {
		background: var(--success);
		color: white;
	}

	.task-complexity.medium {
		background: var(--warning);
		color: white;
	}

	.task-complexity.high {
		background: var(--error);
		color: white;
	}

	.task-description {
		font-size: 0.875rem;
		color: var(--text-secondary);
		margin: 0 0 8px 0;
		line-height: 1.5;
	}

	.task-meta {
		display: flex;
		gap: 12px;
		align-items: center;
		flex-wrap: wrap;
		font-size: 0.75rem;
		color: var(--text-muted);
	}

	.task-status {
		font-weight: 500;
		text-transform: capitalize;
	}

	.task-effort,
	.task-assignee {
		padding: 2px 6px;
		background: var(--glass-100);
		border-radius: 4px;
	}

	.task-actions {
		display: flex;
		gap: 4px;
		opacity: 0;
		transition: opacity 0.2s ease;
	}

	.task-item:hover .task-actions {
		opacity: 1;
	}

	.task-edit-btn {
		background: transparent;
		border: 1px solid var(--border-glass);
		border-radius: 4px;
		padding: 4px;
		cursor: pointer;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all 0.2s ease;
		color: var(--text-secondary);
	}

	.task-edit-btn:hover {
		background: var(--glass-100);
		color: var(--primary-400);
		border-color: var(--primary-400);
	}

	.task-edit-btn svg {
		display: block;
	}

	@media (max-width: 768px) {
		.task-item {
			padding: 12px;
			gap: 8px;
		}

		.task-actions {
			opacity: 1;
			position: absolute;
			top: 12px;
			right: 12px;
		}

		.task-header {
			flex-direction: column;
			align-items: flex-start;
		}
	}
</style>
