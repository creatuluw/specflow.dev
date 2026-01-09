<script lang="ts">
    import { tasks } from "$lib/stores/tasks";
    import type { TaskCard, Stage } from "$lib/types/task";
    import { taskTypes, priorities } from "$lib/utils/mock-data";

    interface DetailsDrawerProps {
        task: TaskCard;
        isOpen: boolean;
        onclose: () => void;
        onedit: () => void;
        ondelete: () => void;
    }

    let { task, isOpen, onclose, onedit, ondelete }: DetailsDrawerProps =
        $props();

    let showCodeReview = $state(false);
    let showHistory = $state(false);

    function getTypeIcon(type: string): string {
        switch (type) {
            case "feature":
                return "✨";
            case "bug":
                return "🐛";
            case "refactor":
                return "🔧";
            default:
                return "📋";
        }
    }

    function getPriorityColor(priority: string): string {
        switch (priority) {
            case "low":
                return "bg-success-100 text-success-800 border-success-200";
            case "medium":
                return "bg-warning-100 text-warning-800 border-warning-200";
            case "high":
                return "bg-warning-100 text-warning-800 border-warning-200";
            case "critical":
                return "bg-error-100 text-error-800 border-error-200";
            default:
                return "bg-gray-100 text-gray-800 border-gray-200";
        }
    }

    function getStageColor(stage: string): string {
        const stageColors: Record<string, string> = {
            DRAFT: "bg-stages-draft",
            TODO: "bg-stages-todo",
            IN_PROGRESS: "bg-stages-inprogress",
            TESTING: "bg-stages-testing",
            REVIEW: "bg-stages-review",
            DONE: "bg-stages-done",
            CLOSED: "bg-stages-closed",
        };
        return stageColors[stage] || "bg-stages-draft";
    }

    function formatDate(date: Date): string {
        return new Date(date).toLocaleString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    }

    // Mock history items
    const history = [
        {
            id: "h1",
            action: "Created",
            timestamp: task.createdAt,
            userId: task.assignee || "system",
            notes: "Task created",
        },
        {
            id: "h2",
            action: "Stage Changed",
            timestamp: task.updatedAt,
            userId: task.assignee || "system",
            notes: `Moved to ${task.stage}`,
        },
    ];

    function handleOverlayClick(event: MouseEvent) {
        if (event.target === event.currentTarget) {
            onclose();
        }
    }

    function handleDelete() {
        if (
            confirm(
                `Are you sure you want to delete "${task.title}"? This action cannot be undone.`,
            )
        ) {
            ondelete();
        }
    }

    function handleArchive() {
        if (
            confirm(
                `Are you sure you want to archive "${task.title}"? It will be moved to CLOSED.`,
            )
        ) {
            tasks.moveTask(task.id, "CLOSED");
            onclose();
        }
    }
</script>

{#if isOpen}
    <!-- Drawer Overlay -->
    <div
        class="drawer-overlay"
        onclick={handleOverlayClick}
        onkeydown={(e) => {
            if (e.key === "Escape") onclose();
        }}
    >
        <!-- Drawer -->
        <div
            class="drawer"
            class:translate-x-full={!isOpen}
            class:translate-x-0={isOpen}
            onkeydown={(e) => e.stopPropagation()}
        >
            <!-- Header -->
            <div
                class="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-gray-50"
            >
                <div class="flex items-center gap-3">
                    <!-- Task Type Icon -->
                    <div
                        class="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center"
                    >
                        <span class="text-2xl">{getTypeIcon(task.type)}</span>
                    </div>
                    <div>
                        <h2 class="text-lg font-bold text-gray-900">
                            {task.title}
                        </h2>
                        <div class="flex items-center gap-2 mt-1">
                            <span
                                class="text-xs px-2 py-1 rounded-full {getStageColor(
                                    task.stage,
                                )}"
                            >
                                {task.stage.replace("_", " ")}
                            </span>
                            <span
                                class="text-xs px-2 py-1 rounded-full {getPriorityColor(
                                    task.priority,
                                )}"
                            >
                                {task.priority}
                            </span>
                        </div>
                    </div>
                </div>

                <!-- Close Button -->
                <button
                    class="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    onclick={onclose}
                    aria-label="Close drawer"
                >
                    <svg
                        class="w-6 h-6"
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

            <!-- Content -->
            <div class="flex-1 overflow-y-auto custom-scrollbar">
                <!-- Task Details -->
                <div class="px-6 py-4 border-b border-gray-200">
                    <h3
                        class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3"
                    >
                        Task Details
                    </h3>
                    <div class="space-y-4">
                        <!-- Description -->
                        <div>
                            <label
                                class="text-xs font-medium text-gray-500 uppercase tracking-wide"
                            >
                                Description
                            </label>
                            <p
                                class="mt-1 text-sm text-gray-700 leading-relaxed"
                            >
                                {task.description}
                            </p>
                        </div>

                        <!-- Metadata Grid -->
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label
                                    class="text-xs font-medium text-gray-500 uppercase tracking-wide"
                                >
                                    Type
                                </label>
                                <p
                                    class="mt-1 text-sm text-gray-700 flex items-center gap-2"
                                >
                                    <span>{getTypeIcon(task.type)}</span>
                                    <span class="capitalize">{task.type}</span>
                                </p>
                            </div>
                            <div>
                                <label
                                    class="text-xs font-medium text-gray-500 uppercase tracking-wide"
                                >
                                    Spec
                                </label>
                                <p class="mt-1 text-sm text-gray-700">
                                    {task.spec}
                                </p>
                            </div>
                            <div>
                                <label
                                    class="text-xs font-medium text-gray-500 uppercase tracking-wide"
                                >
                                    Assignee
                                </label>
                                <p class="mt-1 text-sm text-gray-700">
                                    {task.assignee || "Unassigned"}
                                </p>
                            </div>
                            <div>
                                <label
                                    class="text-xs font-medium text-gray-500 uppercase tracking-wide"
                                >
                                    Created
                                </label>
                                <p class="mt-1 text-sm text-gray-700">
                                    {formatDate(task.createdAt)}
                                </p>
                            </div>
                            <div>
                                <label
                                    class="text-xs font-medium text-gray-500 uppercase tracking-wide"
                                >
                                    Updated
                                </label>
                                <p class="mt-1 text-sm text-gray-700">
                                    {formatDate(task.updatedAt)}
                                </p>
                            </div>
                            <div>
                                <label
                                    class="text-xs font-medium text-gray-500 uppercase tracking-wide"
                                >
                                    Progress
                                </label>
                                <div class="mt-1 flex items-center gap-2">
                                    <div
                                        class="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden"
                                    >
                                        <div
                                            class="h-full bg-success transition-all"
                                            style="width: {task.progress}%"
                                        ></div>
                                    </div>
                                    <span
                                        class="text-sm font-medium text-gray-700"
                                    >
                                        {task.progress}%
                                    </span>
                                </div>
                            </div>
                        </div>

                        <!-- Tags -->
                        {#if task.tags && task.tags.length > 0}
                            <div>
                                <label
                                    class="text-xs font-medium text-gray-500 uppercase tracking-wide"
                                >
                                    Tags
                                </label>
                                <div class="mt-1 flex flex-wrap gap-2">
                                    {#each task.tags as tag}
                                        <span
                                            class="text-xs px-2.5 py-1 bg-gray-100 text-gray-700 rounded-full"
                                        >
                                            {tag}
                                        </span>
                                    {/each}
                                </div>
                            </div>
                        {/if}
                    </div>
                </div>

                <!-- Progress Section (if in progress) -->
                {#if task.progress > 0 && task.progress < 100}
                    <div class="px-6 py-4 border-b border-gray-200">
                        <h3
                            class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3"
                        >
                            Progress
                        </h3>
                        <div
                            class="bg-blue-50 border border-blue-200 rounded-lg p-4"
                        >
                            <div class="flex items-center gap-2 mb-2">
                                <div class="spinner w-4 h-4 border-2"></div>
                                <span class="text-sm font-medium text-blue-800">
                                    {task.status || "In Progress"}
                                </span>
                            </div>
                            <p class="text-sm text-blue-700">
                                Task is currently being worked on. Progress will
                                be updated automatically.
                            </p>
                        </div>
                    </div>
                {/if}

                <!-- Build Output (if available) -->
                {#if task.output}
                    <div class="px-6 py-4 border-b border-gray-200">
                        <h3
                            class="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3"
                        >
                            Build Output
                        </h3>
                        <div
                            class="bg-gray-900 text-gray-100 rounded-lg p-4 font-mono text-xs overflow-x-auto"
                        >
                            <pre class="whitespace-pre-wrap">{task.output}</pre>
                        </div>
                    </div>
                {/if}

                <!-- Code Review Section (Progressive Disclosure) -->
                {#if task.stage === "REVIEW" || task.stage === "DONE" || task.stage === "CLOSED"}
                    <div class="px-6 py-4 border-b border-gray-200">
                        <button
                            class="w-full flex items-center justify-between text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3 hover:text-gray-700 transition-colors"
                            onclick={() => (showCodeReview = !showCodeReview)}
                            aria-expanded={showCodeReview}
                        >
                            <span>Code Review</span>
                            <svg
                                class="w-5 h-5 transition-transform"
                                class:rotate-180={showCodeReview}
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M19 9l-7 7-7-7"
                                />
                            </svg>
                        </button>

                        {#if showCodeReview}
                            <div class="space-y-4 mt-3">
                                <div>
                                    <label
                                        class="text-xs font-medium text-gray-500 uppercase tracking-wide"
                                    >
                                        Files Changed
                                    </label>
                                    <div class="mt-1 space-y-2">
                                        <div
                                            class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                                        >
                                            <div
                                                class="flex items-center gap-2"
                                            >
                                                <svg
                                                    class="w-4 h-4 text-green-600"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"
                                                    />
                                                </svg>
                                                <span
                                                    class="text-sm text-gray-700"
                                                >
                                                    src/auth/login.ts
                                                </span>
                                            </div>
                                            <span class="text-xs text-green-600"
                                                >+42</span
                                            >
                                        </div>
                                        <div
                                            class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                                        >
                                            <div
                                                class="flex items-center gap-2"
                                            >
                                                <svg
                                                    class="w-4 h-4 text-green-600"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"
                                                    />
                                                </svg>
                                                <span
                                                    class="text-sm text-gray-700"
                                                >
                                                    src/auth/token.ts
                                                </span>
                                            </div>
                                            <span class="text-xs text-green-600"
                                                >+128</span
                                            >
                                        </div>
                                        <div
                                            class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                                        >
                                            <div
                                                class="flex items-center gap-2"
                                            >
                                                <svg
                                                    class="w-4 h-4 text-red-600"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                        stroke-width="2"
                                                        d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"
                                                    />
                                                </svg>
                                                <span
                                                    class="text-sm text-gray-700"
                                                >
                                                    src/auth/session.ts
                                                </span>
                                            </div>
                                            <span class="text-xs text-red-600"
                                                >-15</span
                                            >
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label
                                        class="text-xs font-medium text-gray-500 uppercase tracking-wide"
                                    >
                                        Test Results
                                    </label>
                                    <div class="mt-1 space-y-2">
                                        <div
                                            class="flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg"
                                        >
                                            <svg
                                                class="w-5 h-5 text-green-600"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                    stroke-width="2"
                                                    d="M5 13l4 4L19 7"
                                                />
                                            </svg>
                                            <div class="flex-1">
                                                <p
                                                    class="text-sm font-medium text-green-800"
                                                >
                                                    All tests passed
                                                </p>
                                                <p
                                                    class="text-xs text-green-700"
                                                >
                                                    42/42 tests successful
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        {/if}
                    </div>
                {/if}

                <!-- Task History (Progressive Disclosure) -->
                <div class="px-6 py-4">
                    <button
                        class="w-full flex items-center justify-between text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3 hover:text-gray-700 transition-colors"
                        onclick={() => (showHistory = !showHistory)}
                        aria-expanded={showHistory}
                    >
                        <span>History</span>
                        <svg
                            class="w-5 h-5 transition-transform"
                            class:rotate-180={showHistory}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M19 9l-7 7-7-7"
                            />
                        </svg>
                    </button>

                    {#if showHistory}
                        <div class="mt-3 space-y-3">
                            {#each history as item (item.id)}
                                <div class="flex gap-3">
                                    <div class="flex-shrink-0">
                                        <div
                                            class="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center"
                                        >
                                            <span
                                                class="text-xs font-medium text-gray-600"
                                            >
                                                {item.userId
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </span>
                                        </div>
                                    </div>
                                    <div class="flex-1">
                                        <p
                                            class="text-sm font-medium text-gray-900"
                                        >
                                            {item.action}
                                        </p>
                                        <p class="text-xs text-gray-600">
                                            {formatDate(item.timestamp)}
                                        </p>
                                        {#if item.notes}
                                            <p
                                                class="text-xs text-gray-700 mt-1"
                                            >
                                                {item.notes}
                                            </p>
                                        {/if}
                                    </div>
                                </div>
                            {/each}
                        </div>
                    {/if}
                </div>
            </div>

            <!-- Footer Actions -->
            <div
                class="px-6 py-4 border-t border-gray-200 bg-gray-50 flex items-center gap-3"
            >
                <button
                    class="flex-1 px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors font-medium flex items-center justify-center gap-2"
                    onclick={onedit}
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
                            d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"
                        />
                        <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-1-4 9.5-9.5a2.121 2.121 0 013-3z"
                        />
                    </svg>
                    Edit Task
                </button>

                {#if task.stage !== "CLOSED"}
                    <button
                        class="px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium"
                        onclick={handleArchive}
                    >
                        Archive
                    </button>
                {/if}

                <button
                    class="px-4 py-2.5 border border-red-300 text-red-700 rounded-lg hover:bg-red-50 transition-colors font-medium"
                    onclick={handleDelete}
                >
                    Delete
                </button>
            </div>
        </div>
    </div>
{/if}
