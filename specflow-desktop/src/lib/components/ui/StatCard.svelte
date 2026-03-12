<script lang="ts">
    /**
     * StatCard Component
     * Displays a statistic with value and label
     *
     * Usage:
     * <StatCard value="2" label="Active Specs" />
     * <StatCard value="75%" label="Avg. Progress" icon="mdi:chart-line" />
     */

    interface Props {
        value: string | number;
        label: string;
        icon?: string;
        color?: 'blue' | 'green' | 'yellow' | 'red' | 'zinc';
        trend?: 'up' | 'down' | 'neutral';
        trendValue?: string;
        class?: string;
    }

    let {
        value,
        label,
        icon,
        color = 'zinc',
        trend,
        trendValue,
        class: className = '',
    }: Props = $props();

    const iconBgColors = {
        blue: 'bg-blue-100',
        green: 'bg-green-100',
        yellow: 'bg-yellow-100',
        red: 'bg-red-100',
        zinc: 'bg-zinc-100'
    };

    const iconTextColors = {
        blue: 'text-blue-600',
        green: 'text-green-600',
        yellow: 'text-yellow-600',
        red: 'text-red-600',
        zinc: 'text-zinc-600'
    };

    const trendColors = {
        up: 'text-green-600',
        down: 'text-red-600',
        neutral: 'text-zinc-500'
    };

    const trendIcons = {
        up: 'mdi:trending-up',
        down: 'mdi:trending-down',
        neutral: 'mdi:minus'
    };
</script>

<div class="stat-card bg-white p-5 rounded-xl border border-zinc-200 {className}">
    <div class="flex items-start justify-between">
        <div class="flex-1">
            <div class="text-3xl font-bold mb-1 text-zinc-900">
                {value}
            </div>
            <div class="text-xs text-zinc-500">
                {label}
            </div>
            {#if trend && trendValue}
                <div class="flex items-center gap-1 mt-2">
                    <span class="iconify text-sm {trendColors[trend]}" data-icon={trendIcons[trend]}></span>
                    <span class="text-xs {trendColors[trend]}">{trendValue}</span>
                </div>
            {/if}
        </div>
        {#if icon}
            <div class="w-10 h-10 {iconBgColors[color]} rounded-lg flex items-center justify-center">
                <span class="iconify {iconTextColors[color]}" data-icon={icon}></span>
            </div>
        {/if}
    </div>
</div>

<style>
    .stat-card {
        transition: all 0.2s ease;
    }

    .stat-card:hover {
        border-color: #d4d4d8;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    }
</style>
