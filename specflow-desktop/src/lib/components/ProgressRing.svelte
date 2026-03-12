<script lang="ts">
	import { type Snippet } from 'svelte';

	interface Props {
		/** Progress value from 0 to 100 */
		progress?: number;
		/** Size of the ring in pixels */
		size?: number;
		/** Stroke width of the ring */
		strokeWidth?: number;
		/** Color variant */
		variant?: 'primary' | 'success' | 'warning' | 'error';
		/** Show percentage text inside ring */
		showPercentage?: boolean;
		/** Additional CSS class */
		className?: string;
		/** Children to render inside the ring */
		children?: Snippet;
	}

	let {
		progress = 0,
		size = 60,
		strokeWidth = 4,
		variant = 'primary',
		showPercentage = false,
		className = '',
		children,
	}: Props = $props();

	// Calculate circle geometry
	const radius = $derived((size - strokeWidth) / 2);
	const circumference = $derived(2 * Math.PI * radius);
	const offset = $derived(circumference - (progress / 100) * circumference);

	// Color mapping for variants
	const variantColors = {
		primary: 'var(--primary-500)',
		success: 'var(--success)',
		warning: 'var(--warning)',
		error: 'var(--error)',
	};

	const strokeColor = $derived(variantColors[variant]);
</script>

<div class="progress-ring-container {className}" style="width: {size}px; height: {size}px;">
	<svg class="progress-ring" width={size} height={size}>
		<!-- Background circle -->
		<circle
			class="progress-ring-bg"
			stroke="var(--glass-200)"
			stroke-width={strokeWidth}
			fill="transparent"
			r={radius}
			cx={size / 2}
			cy={size / 2}
		/>
		<!-- Progress circle -->
		<circle
			class="progress-ring-circle"
			stroke={strokeColor}
			stroke-width={strokeWidth}
			fill="transparent"
			r={radius}
			cx={size / 2}
			cy={size / 2}
			style="stroke-dasharray: {circumference}; stroke-dashoffset: {offset};"
			aria-valuenow={progress}
			aria-valuemin="0"
			aria-valuemax="100"
			role="progressbar"
		/>
		<!-- Optional center content -->
		{#if showPercentage}
			<text
				x="50%"
				y="50%"
				dy="0.3em"
				text-anchor="middle"
				class="progress-text"
				fill="var(--text-primary)"
				font-size="12px"
				font-weight="600"
			>
				{Math.round(progress)}%
			</text>
		{:else if children}
			<foreignObject
				x="0"
				y="0"
				width={size}
				height={size}
				class="progress-content"
			>
				<div class="progress-content-inner">
					{@render children()}
				</div>
			</foreignObject>
		{/if}
	</svg>
</div>

<style>
	.progress-ring-container {
		display: inline-block;
		position: relative;
	}

	.progress-ring {
		transform: rotate(-90deg);
	}

	.progress-ring-bg {
		opacity: 0.3;
	}

	.progress-ring-circle {
		transition: stroke-dashoffset 0.35s ease-in-out;
		transform-origin: 50% 50%;
		stroke-linecap: round;
	}

	.progress-text {
		transform: rotate(90deg);
		transform-origin: center;
	}

	.progress-content {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 100%;
	}

	.progress-content-inner {
		text-align: center;
	}

	/* Animation for indeterminate state */
	.progress-ring-circle.indeterminate {
		animation: progress-animation 1.5s ease-in-out infinite;
	}

	@keyframes progress-animation {
		0% {
			stroke-dashoffset: 0;
		}
		50% {
			stroke-dashoffset: 75%;
		}
		100% {
			stroke-dashoffset: 0;
		}
	}
</style>
