<script lang="ts">
    import { tasks } from "$lib/stores/tasks";
    import {
        availableSpecs,
        taskTypes,
        priorities,
    } from "$lib/utils/mock-data";
    import type { Stage, TaskType, Priority } from "$lib/types/task";

    interface CreateCardModalProps {
        isOpen: boolean;
        initialStage?: Stage | null;
        task?: any | null;
        onclose: () => void;
    }

    let {
        isOpen,
        initialStage = null,
        task = null,
        onclose,
    }: CreateCardModalProps = $props();

    let title = $state(task?.title || "");
    let description = $state(task?.description || "");
    let type = $state<TaskType>(task?.type || "feature");
    let priority = $state<Priority>(task?.priority || "medium");
    let spec = $state(task?.spec || availableSpecs[0] || "");
    let tags = $state(task?.tags?.join(", ") || "");
    let errors = $state<Record<string, string>>({});
    let isSubmitting = $state(false);

    $effect(() => {
        if (isOpen) {
            title = task?.title || "";
            description = task?.description || "";
            type = task?.type || "feature";
            priority = task?.priority || "medium";
            spec = task?.spec || availableSpecs[0] || "";
            tags = task?.tags?.join(", ") || "";
            errors = {};
        }
    });

    function validateForm(): boolean {
        const newErrors: Record<string, string> = {};

        if (!title || title.trim().length < 3) {
            newErrors.title = "Title must be at least 3 characters";
        }

        if (!description || description.trim().length < 10) {
            newErrors.description =
                "Description must be at least 10 characters";
        }

        if (!spec) {
            newErrors.spec = "Please select a spec";
        }

        errors = newErrors;
        return Object.keys(newErrors).length === 0;
    }

    async function handleSubmit() {
        if (!validateForm()) {
            return;
        }

        isSubmitting = true;

        try {
            await new Promise((resolve) => setTimeout(resolve, 500));

            const tagArray = tags
                .split(",")
                .map((tag: string) => tag.trim())
                .filter((tag: string) => tag.length > 0);

            if (task) {
                tasks.updateTask(task.id, {
                    title: title.trim(),
                    description: description.trim(),
                    type,
                    priority,
                    spec,
                    tags: tagArray,
                });
            } else {
                tasks.addTask({
                    title: title.trim(),
                    description: description.trim(),
                    type,
                    priority,
                    spec,
                    tags: tagArray,
                });
            }

            onclose();
            title = "";
            description = "";
            type = "feature";
            priority = "medium";
            spec = availableSpecs[0] || "";
            tags = "";
            errors = {};
        } catch (error) {
            console.error("Failed to save task:", error);
            errors.submit = "Failed to save task. Please try again.";
        } finally {
            isSubmitting = false;
        }
    }

    function handleCancel() {
        onclose();
        title = "";
        description = "";
        type = "feature";
        priority = "medium";
        spec = availableSpecs[0] || "";
        tags = "";
        errors = {};
    }

    function getTypeIcon(taskType: TaskType): string {
        switch (taskType) {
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

    function getPriorityColor(taskPriority: Priority): string {
        switch (taskPriority) {
            case "low":
                return "border-green-500 focus:ring-green-500";
            case "medium":
                return "border-amber-500 focus:ring-amber-500";
            case "high":
                return "border-amber-500 focus:ring-amber-500";
            case "critical":
                return "border-red-500 focus:ring-red-500";
            default:
                return "border-slate-300 focus:ring-slate-500";
        }
    }
</script>

{#if isOpen}
    <div
        class="modal-overlay flex items-center justify-center"
        onclick={handleCancel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
    >
        <div class="modal-content" onclick={(e) => e.stopPropagation()}>
            <!-- Header -->
            <div
                class="px-6 py-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50"
            >
                <div class="flex items-center justify-between">
                    <div>
                        <h2
                            id="modal-title"
                            class="text-xl font-aspekta font-[650] text-slate-900 dark:text-white"
                        >
                            {task ? "Edit Task" : "Create New Task"}
                        </h2>
                        <p
                            class="text-sm text-slate-600 dark:text-slate-400 mt-1"
                        >
                            {task
                                ? "Update task details below"
                                : "Fill in the details to create a new task"}
                        </p>
                    </div>
                    <button
                        class="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors duration-150 ease-in-out"
                        onclick={handleCancel}
                        aria-label="Close modal"
                    >
                        <svg
                            class="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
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
            </div>

            <!-- Form -->
            <div class="px-6 py-4 space-y-5">
                <!-- Title -->
                <div>
                    <label
                        for="title"
                        class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                    >
                        Title <span class="text-red-500">*</span>
                    </label>
                    <input
                        id="title"
                        type="text"
                        placeholder="Enter task title..."
                        class="form-input"
                        class:border-red-500={errors.title}
                        bind:value={title}
                        aria-describedby={errors.title
                            ? "title-error"
                            : undefined}
                        aria-invalid={!!errors.title}
                    />
                    {#if errors.title}
                        <p id="title-error" class="mt-1 text-sm text-red-600">
                            {errors.title}
                        </p>
                    {/if}
                </div>

                <!-- Description -->
                <div>
                    <label
                        for="description"
                        class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                    >
                        Description <span class="text-red-500">*</span>
                    </label>
                    <textarea
                        id="description"
                        rows="4"
                        placeholder="Describe the task in detail..."
                        class="form-textarea resize-none"
                        class:border-red-500={errors.description}
                        bind:value={description}
                        aria-describedby={errors.description
                            ? "description-error"
                            : undefined}
                        aria-invalid={!!errors.description}
                    ></textarea>
                    {#if errors.description}
                        <p
                            id="description-error"
                            class="mt-1 text-sm text-red-600"
                        >
                            {errors.description}
                        </p>
                    {/if}
                </div>

                <!-- Type and Priority Row -->
                <div class="grid grid-cols-2 gap-4">
                    <!-- Type -->
                    <div>
                        <label
                            class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                        >
                            Type <span class="text-red-500">*</span>
                        </label>
                        <div class="space-y-2">
                            {#each taskTypes as taskType (taskType.id)}
                                <label
                                    class={[
                                        "flex items-center gap-3 p-3 border border-slate-300 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-150 ease-in-out",
                                        type === taskType.id
                                            ? "border-sky-500 bg-sky-50 dark:bg-sky-900/20"
                                            : "",
                                    ]}
                                >
                                    <input
                                        type="radio"
                                        name="type"
                                        value={taskType.id}
                                        bind:group={type}
                                        class="w-4 h-4 text-sky-500 focus:ring-sky-500"
                                    />
                                    <span class="text-2xl" aria-hidden="true">
                                        {taskType.icon}
                                    </span>
                                    <div>
                                        <p
                                            class="font-medium text-slate-900 dark:text-white"
                                        >
                                            {taskType.name}
                                        </p>
                                        <p
                                            class="text-xs text-slate-600 dark:text-slate-400"
                                        >
                                            {taskType.description}
                                        </p>
                                    </div>
                                </label>
                            {/each}
                        </div>
                    </div>

                    <!-- Priority -->
                    <div>
                        <label
                            class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                        >
                            Priority <span class="text-red-500">*</span>
                        </label>
                        <div class="space-y-2">
                            {#each priorities as priorityOption (priorityOption.id)}
                                <label
                                    class={[
                                        "flex items-center gap-3 p-3 border border-slate-300 dark:border-slate-600 rounded-lg cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-150 ease-in-out",
                                        getPriorityColor(
                                            priorityOption.id as Priority,
                                        ),
                                        priority !== priorityOption.id
                                            ? "bg-slate-100 dark:bg-slate-800"
                                            : "",
                                    ]}
                                >
                                    <input
                                        type="radio"
                                        name="priority"
                                        value={priorityOption.id}
                                        bind:group={priority}
                                        class="w-4 h-4 text-sky-500 focus:ring-sky-500"
                                    />
                                    <span class="text-2xl" aria-hidden="true">
                                        {priorityOption.icon}
                                    </span>
                                    <div>
                                        <p
                                            class="font-medium text-slate-900 dark:text-white"
                                        >
                                            {priorityOption.name}
                                        </p>
                                        <p
                                            class="text-xs text-slate-600 dark:text-slate-400"
                                        >
                                            {priorityOption.description}
                                        </p>
                                    </div>
                                </label>
                            {/each}
                        </div>
                    </div>
                </div>

                <!-- Spec -->
                <div>
                    <label
                        for="spec"
                        class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                    >
                        Spec <span class="text-red-500">*</span>
                    </label>
                    <select
                        id="spec"
                        class="form-select"
                        class:border-red-500={errors.spec}
                        bind:value={spec}
                        aria-describedby={errors.spec
                            ? "spec-error"
                            : undefined}
                        aria-invalid={!!errors.spec}
                    >
                        <option value="">Select a spec...</option>
                        {#each availableSpecs as availableSpec (availableSpec)}
                            <option value={availableSpec}
                                >{availableSpec}</option
                            >
                        {/each}
                    </select>
                    {#if errors.spec}
                        <p id="spec-error" class="mt-1 text-sm text-red-600">
                            {errors.spec}
                        </p>
                    {/if}
                </div>

                <!-- Tags -->
                <div>
                    <label
                        for="tags"
                        class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                    >
                        Tags (Optional)
                    </label>
                    <input
                        id="tags"
                        type="text"
                        placeholder="Enter tags separated by commas..."
                        class="form-input"
                        bind:value={tags}
                    />
                    <p class="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        Separate multiple tags with commas (e.g., security, ux,
                        frontend)
                    </p>
                </div>
            </div>

            <!-- Footer -->
            <div
                class="px-6 py-4 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 flex items-center justify-between"
            >
                <button
                    type="button"
                    class="btn btn-secondary"
                    onclick={handleCancel}
                    disabled={isSubmitting}
                >
                    Cancel
                </button>
                <div class="flex items-center gap-3">
                    {#if errors.submit}
                        <p class="text-sm text-red-600">{errors.submit}</p>
                    {/if}
                    <button
                        type="button"
                        class="btn btn-primary"
                        onclick={handleSubmit}
                        disabled={isSubmitting}
                    >
                        {#if isSubmitting}
                            <div class="spinner w-4 h-4 border-2"></div>
                        {:else}
                            <svg
                                class="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M5 13l4 4L19 7"
                                />
                            </svg>
                        {/if}
                        {task ? "Update Task" : "Create Task"}
                    </button>
                </div>
            </div>
        </div>
    </div>
{/if}

<style>
    /* Smooth transitions */
    button,
    input,
    select,
    textarea {
        transition-duration: 150ms;
        transition-timing-function: ease-in-out;
    }

    /* Focus states */
    button:focus-visible,
    input:focus-visible,
    select:focus-visible,
    textarea:focus-visible {
        outline: 2px solid transparent;
        outline-offset: 2px;
        box-shadow:
            0 0 0 2px white,
            0 0 0 4px rgb(14 165 233);
    }

    .dark input:focus-visible {
        box-shadow:
            0 0 0 2px rgb(15 23 42),
            0 0 0 4px rgb(14 165 233);
    }

    /* Radio button labels */
    label[type="radio"] {
        position: relative;
    }

    /* Modal fade in */
    .modal-content {
        animation: modalFadeIn 150ms ease-in-out;
    }

    @keyframes modalFadeIn {
        from {
            opacity: 0;
            transform: scale(0.95);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
</style>
