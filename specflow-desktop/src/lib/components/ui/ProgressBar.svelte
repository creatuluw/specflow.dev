<script lang="ts">
    /**
     * ProgressBar Component
     * Visual progress indicators for task completion, loading states, etc.
     *
     * Usage:
     * <ProgressBar value={75} />
     * <ProgressBar value={100} color="green" />
     * <ProgressBar value={50} showLabel />
     */

    type ProgressColor = 'blue' | 'green' | 'yellow' | 'red' | 'zinc';

    interface Props {
        value: number;
        max?: number;
        color?: ProgressColor;
        size?: 'sm' | 'md' | 'lg';
        showLabel?: boolean;
        animated?: boolean;
        class?: string;
    }

    let {
        value,
        max = 100,
        color = 'blue',
        size = 'md',
        showLabel = false,
        animated = false,
        class: className = '',
    }: Props = $props();

    const percentage = $derived(Math.min(100, Math.max(0, (value / max) * 100)));

    const colorClasses: Record<ProgressColor, string> = {
        blue: 'bg-blue-500',
        green: 'bg-green-500',
        yellow: 'bg-yellow-500',
        red: 'bg-red-500',
        zinc: 'bg-zinc-500'
    };

    const sizeClasses = {
        sm: 'h-1',
        md: 'h-2',
        lg: 'h-3'
    };

    const sizeValues = {
        sm: 'w-24',
        md: 'w-32',
        lg: 'w-48'
    };
</script>

<div class="progress-container {className}">
    {#if showLabel}
        <div class="flex justify-between items-center mb-1">
            <span class="text-xs text-zinc-500">{Math.round(percentage)}%</span>
        </div>
    {/if}
    <div class="progress-track {sizeClasses[size]} bg-zinc-100 rounded-full overflow-hidden {sizeValues[size]}">
        <div
            class="progress-bar {colorClasses[color]} h-full rounded-full transition-all duration-500 ease-out"
            style="width: {percentage}%"
            role="progressbar"
            aria-valuenow={value}
            aria-valuemin={0}
            aria-valuemax={max}
            aria-label="Progress"
        >
            {#if animated}
                <div class="animate-shimmer h-full w-full"></div>
            {/if}
        </div>
    </div>
</div>

<style>
    .progress-container {
        width: 100%;
    }

    .progress-track {
        position: relative;
        overflow: hidden;
    }

    .progress-bar {
        position: relative;
    }

    @keyframes shimmer {
        0% {
            transform: translateX(-100%);
        }
        100% {
            transform: translateX(100%);
        }
    }

    .animate-shimmer::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.3),
            transparent
        );
        animation: shimmer 1.5s infinite;
    }
</style>
