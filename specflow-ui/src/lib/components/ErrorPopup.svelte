<script lang="ts">
    import { type ErrorInfo } from "$lib/types/task";
    import { mockErrors } from "$lib/utils/mock-data";

    interface ErrorPopupProps {
        errors?: ErrorInfo[];
        onDismiss?: (errorId: string) => void;
        onRetry?: (errorId: string) => void;
    }

    let { errors = mockErrors, onDismiss, onRetry }: ErrorPopupProps = $props();

    let autoDismissTimeout: Map<
        string,
        ReturnType<typeof setTimeout>
    > = new Map();

    // Auto-dismiss errors after 5 seconds
    $effect(() => {
        errors.forEach((error) => {
            // Clear existing timeout if any
            if (autoDismissTimeout.has(error.id)) {
                clearTimeout(autoDismissTimeout.get(error.id)!);
            }

            // Set new timeout
            const timeout = setTimeout(() => {
                handleDismiss(error.id);
            }, 5000);

            autoDismissTimeout.set(error.id, timeout);
        });

        // Cleanup on unmount
        return () => {
            autoDismissTimeout.forEach((timeout) => clearTimeout(timeout));
            autoDismissTimeout.clear();
        };
    });

    function handleDismiss(errorId: string) {
        if (autoDismissTimeout.has(errorId)) {
            clearTimeout(autoDismissTimeout.get(errorId)!);
            autoDismissTimeout.delete(errorId);
        }
        onDismiss?.(errorId);
    }

    function handleRetry(errorId: string) {
        if (autoDismissTimeout.has(errorId)) {
            clearTimeout(autoDismissTimeout.get(errorId)!);
            autoDismissTimeout.delete(errorId);
        }
        onRetry?.(errorId);
    }

    function getErrorIcon(type: ErrorInfo["type"]): string {
        switch (type) {
            case "network":
                return "🌐";
            case "validation":
                return "⚠️";
            case "system":
                return "🔥";
            case "build":
                return "🔨";
            case "openspec":
                return "📝";
            case "connection":
                return "🔌";
            default:
                return "❓";
        }
    }

    function getErrorColor(type: ErrorInfo["type"]): string {
        switch (type) {
            case "network":
                return "bg-error-50 border-error-200 text-error-800";
            case "validation":
                return "bg-warning-50 border-warning-200 text-warning-800";
            case "system":
                return "bg-error-50 border-error-200 text-error-800";
            case "build":
                return "bg-warning-50 border-warning-200 text-warning-800";
            case "openspec":
                return "bg-secondary-50 border-secondary-200 text-secondary-800";
            case "connection":
                return "bg-primary-50 border-primary-200 text-primary-800";
            default:
                return "bg-gray-50 border-gray-200 text-gray-800";
        }
    }

    function getActionButtonStyle(error: ErrorInfo): string {
        if (error.retryable) {
            return "bg-primary-600 hover:bg-primary-700 active:bg-primary-800 text-white transition-colors duration-150 ease-in-out";
        } else {
            return "bg-gray-200 hover:bg-gray-300 text-gray-700 cursor-not-allowed transition-colors duration-150 ease-in-out";
        }
    }

    function formatTime(timestamp: Date): string {
        const now = new Date();
        const diff = now.getTime() - new Date(timestamp).getTime();
        const seconds = Math.floor(diff / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);

        if (seconds < 60) {
            return "Just now";
        } else if (minutes < 60) {
            return `${minutes}m ago`;
        } else if (hours < 24) {
            return `${hours}h ago`;
        } else {
            return new Date(timestamp).toLocaleDateString();
        }
    }
</script>

<!-- Error Popup Container -->
{#if errors.length > 0}
    <div
        class="fixed bottom-6 right-6 z-50 flex flex-col gap-3"
        role="alert"
        aria-live="polite"
        aria-atomic="true"
    >
        {#each errors as error (error.id)}
            <div
                class="w-96 shadow-2xl rounded-xl overflow-hidden transition-all duration-300 transform animate-slide-in {getErrorColor(
                    error.type,
                )}"
            >
                <!-- Error Header -->
                <div
                    class="flex items-start justify-between px-4 py-3 bg-opacity-10"
                >
                    <div class="flex items-center gap-2">
                        <span class="text-xl" aria-hidden="true">
                            {getErrorIcon(error.type)}
                        </span>
                        <div>
                            <h3
                                class="font-bold text-sm uppercase tracking-wide"
                            >
                                {error.title}
                            </h3>
                            <p class="text-xs opacity-75">
                                {formatTime(error.timestamp)}
                            </p>
                        </div>
                    </div>

                    <!-- Dismiss Button -->
                    <button
                        class="p-1 rounded hover:bg-black hover:bg-opacity-10 transition-colors"
                        onclick={() => handleDismiss(error.id)}
                        aria-label="Dismiss error"
                    >
                        <svg
                            class="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>
                </div>

                <!-- Error Content -->
                <div class="px-4 py-3">
                    <p class="text-sm leading-relaxed">
                        {error.message}
                    </p>

                    {#if error.stack}
                        <!-- Stack Trace (Progressive Disclosure) -->
                        <details class="mt-3">
                            <summary
                                class="text-xs font-medium cursor-pointer hover:underline focus:outline-none"
                            >
                                View technical details
                            </summary>
                            <pre
                                class="mt-2 p-2 bg-black bg-opacity-5 rounded text-xs font-mono overflow-x-auto max-h-24">
                                {error.stack}
                            </pre>
                        </details>
                    {/if}
                </div>

                <!-- Error Actions -->
                <div class="px-4 py-3 bg-opacity-5 flex items-center gap-2">
                    {#if error.retryable}
                        <button
                            class="flex-1 px-3 py-2 rounded-lg font-medium text-sm transition-colors {getActionButtonStyle(
                                error,
                            )}"
                            onclick={() => handleRetry(error.id)}
                            disabled={!error.retryable}
                        >
                            <svg
                                class="w-4 h-4 mr-1.5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                                />
                            </svg>
                            Retry
                        </button>
                    {/if}

                    <button
                        class="px-3 py-2 rounded-lg font-medium text-sm border-2 border-current opacity-75 hover:opacity-100 transition-opacity"
                        onclick={() => handleDismiss(error.id)}
                    >
                        Dismiss
                    </button>
                </div>

                <!-- Auto-dismiss Progress Bar -->
                <div class="h-1 bg-black bg-opacity-5">
                    <div
                        class="h-full bg-current bg-opacity-30 animate-shrink"
                        style="animation-duration: 5s"
                    ></div>
                </div>
            </div>
        {/each}
    </div>
{/if}

<style>
    /* Slide in animation */
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100%);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    .animate-slide-in {
        animation: slideIn 0.3s ease-out;
    }

    /* Shrink animation for progress bar */
    @keyframes shrink {
        from {
            width: 100%;
        }
        to {
            width: 0%;
        }
    }

    .animate-shrink {
        animation: shrink linear;
    }

    /* Focus styles for accessibility */
    button:focus {
        outline: 2px solid currentColor;
        outline-offset: 2px;
    }

    details > summary {
        list-style: none;
    }

    details > summary::-webkit-details-marker {
        display: none;
    }

    /* Scrollbar for stack trace */
    pre {
        scrollbar-width: thin;
        scrollbar-color: rgba(0, 0, 0, 0.2) transparent;
    }

    pre::-webkit-scrollbar {
        width: 8px;
        height: 8px;
    }

    pre::-webkit-scrollbar-track {
        background: transparent;
        border-radius: 4px;
    }

    pre::-webkit-scrollbar-thumb {
        background: rgba(0, 0, 0, 0.2);
        border-radius: 4px;
    }

    pre::-webkit-scrollbar-thumb:hover {
        background: rgba(0, 0, 0, 0.3);
    }
</style>
