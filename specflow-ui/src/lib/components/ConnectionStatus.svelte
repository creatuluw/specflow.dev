<script lang="ts">
    import {
        connection,
        connectionStatus,
        isConnected,
        lastCheckFormatted,
    } from "$lib/stores/connection";
    import type { ConnectionStatus as ConnectionStatusType } from "$lib/stores/connection";

    interface ConnectionStatusProps {
        status?: ConnectionStatusType;
        serverUrl?: string;
        lastCheck?: Date;
    }

    const statusConfig = {
        connected: {
            color: "bg-green-500",
            text: "text-green-600",
            label: "Connected",
            icon: "🟢",
            darkText: "text-green-400",
        },
        disconnected: {
            color: "bg-slate-400",
            text: "text-slate-600",
            label: "Disconnected",
            icon: "⚪",
            darkText: "text-slate-400",
        },
        error: {
            color: "bg-red-500",
            text: "text-red-600",
            label: "Error",
            icon: "🔴",
            darkText: "text-red-400",
        },
    };

    let showTooltip = $state(false);
</script>

<div class="relative inline-block">
    <!-- Connection Status Indicator -->
    <button
        class="btn btn-sm btn-secondary flex items-center gap-2"
        onmouseenter={() => (showTooltip = true)}
        onmouseleave={() => (showTooltip = false)}
        onfocus={() => (showTooltip = true)}
        onblur={() => (showTooltip = false)}
        aria-label={$connectionStatus}
        aria-expanded={showTooltip}
    >
        <span class="text-lg" aria-hidden="true">
            {statusConfig[$connectionStatus].icon}
        </span>
        <span
            class="text-sm font-medium {statusConfig[$connectionStatus]
                .text} dark:{statusConfig[$connectionStatus].darkText}"
        >
            {statusConfig[$connectionStatus].label}
        </span>
    </button>

    <!-- Tooltip -->
    {#if showTooltip}
        <div
            role="tooltip"
            class="absolute left-0 top-full mt-2 w-80 p-4 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 z-50"
            onmouseenter={(e) => e.stopPropagation()}
        >
            <div class="space-y-3">
                <!-- Server Status -->
                <div>
                    <p
                        class="text-xs font-aspekta font-[650] text-slate-500 dark:text-slate-400 uppercase tracking-tight mb-2"
                    >
                        Server Status
                    </p>
                    <div class="flex items-center gap-2">
                        <span
                            class="w-2.5 h-2.5 rounded-full {statusConfig[
                                $connectionStatus
                            ].color} animate-pulse"
                        ></span>
                        <span
                            class="text-sm font-medium {statusConfig[
                                $connectionStatus
                            ].text} dark:{statusConfig[$connectionStatus]
                                .darkText}"
                        >
                            {statusConfig[$connectionStatus].label}
                        </span>
                    </div>
                </div>

                <!-- Server URL -->
                <div>
                    <p
                        class="text-xs font-aspekta font-[650] text-slate-500 dark:text-slate-400 uppercase tracking-tight mb-2"
                    >
                        Server URL
                    </p>
                    <p
                        class="text-sm font-mono text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 px-2 py-1 rounded border border-slate-200 dark:border-slate-700"
                    >
                        {$connection.serverUrl}
                    </p>
                </div>

                <!-- Last Check -->
                <div>
                    <p
                        class="text-xs font-aspekta font-[650] text-slate-500 dark:text-slate-400 uppercase tracking-tight mb-2"
                    >
                        Last Check
                    </p>
                    <p class="text-sm text-slate-700 dark:text-slate-300">
                        {$lastCheckFormatted}
                    </p>
                </div>

                <!-- Error Troubleshooting -->
                {#if $connection.error}
                    <div
                        class="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700"
                    >
                        <p
                            class="text-xs font-aspekta font-[650] text-red-600 dark:text-red-400 uppercase tracking-tight mb-2"
                        >
                            Troubleshooting
                        </p>
                        <ul
                            class="text-xs text-slate-600 dark:text-slate-400 space-y-1.5"
                        >
                            <li class="flex items-start gap-2">
                                <svg
                                    class="w-4 h-4 shrink-0 mt-0.5"
                                    viewBox="0 0 16 16"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        class="fill-current"
                                        d="M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16Zm.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
                                    ></path>
                                </svg>
                                <span>Check if OpenCode server is running</span>
                            </li>
                            <li class="flex items-start gap-2">
                                <svg
                                    class="w-4 h-4 shrink-0 mt-0.5"
                                    viewBox="0 0 16 16"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        class="fill-current"
                                        d="M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16Zm.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
                                    ></path>
                                </svg>
                                <span>Verify server URL is correct</span>
                            </li>
                            <li class="flex items-start gap-2">
                                <svg
                                    class="w-4 h-4 shrink-0 mt-0.5"
                                    viewBox="0 0 16 16"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        class="fill-current"
                                        d="M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16Zm.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
                                    ></path>
                                </svg>
                                <span>Check network connection</span>
                            </li>
                            <li class="flex items-start gap-2">
                                <svg
                                    class="w-4 h-4 shrink-0 mt-0.5"
                                    viewBox="0 0 16 16"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        class="fill-current"
                                        d="M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16Zm.93-9.412-1 4.705c-.07.34.029.533.304.533.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081.082-.381 2.29-.287zM8 5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z"
                                    ></path>
                                </svg>
                                <span>Try refreshing page</span>
                            </li>
                        </ul>
                    </div>
                {/if}
            </div>
        </div>
    {/if}
</div>

<style>
    /* Pulse animation for connected status */
    @keyframes pulse {
        0%,
        100% {
            opacity: 1;
        }
        50% {
            opacity: 0.5;
        }
    }

    .animate-pulse {
        animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }

    /* Tooltip arrow */
    [role="tooltip"]::before {
        content: "";
        position: absolute;
        top: -6px;
        left: 12px;
        width: 12px;
        height: 12px;
        background: white;
        transform: rotate(45deg);
        border-left: 1px solid rgb(226 232 240);
        border-top: 1px solid rgb(226 232 240);
    }

    /* Smooth transitions */
    button {
        transition-duration: 150ms;
        transition-timing-function: ease-in-out;
    }

    button:focus-visible {
        outline: 2px solid transparent;
        outline-offset: 2px;
        box-shadow:
            0 0 0 2px white,
            0 0 0 4px rgb(14 165 233);
    }

    /* Tooltip fade in */
    [role="tooltip"] {
        animation: tooltipFadeIn 150ms ease-in-out;
    }

    @keyframes tooltipFadeIn {
        from {
            opacity: 0;
            transform: translateY(-4px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
</style>
