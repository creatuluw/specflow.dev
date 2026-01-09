<script lang="ts">
    import { onMount } from "svelte";
    import {
        tasks,
        tasksByStage,
        taskCounts,
        filteredTasks,
        availableFilters,
    } from "$lib/stores/tasks";
    import type { TaskCard, Stage, TaskType, Priority } from "$lib/types/task";
    import { stages, taskTypes, priorities } from "$lib/utils/mock-data";
    import CreateCardModal from "$lib/components/CreateCardModal.svelte";
    import DetailsDrawer from "$lib/components/DetailsDrawer.svelte";
    import ErrorPopup from "$lib/components/ErrorPopup.svelte";
    import TaskCardComponent from "$lib/components/TaskCard.svelte";

    let selectedStage: Stage | null = null;
    let selectedTask: TaskCard | null = null;
    let showModal = false;
    let showDrawer = false;
    let draggedTaskId: string | null = null;
    let dragOverStage: Stage | null = null;
    let filterType: TaskType | null = null;
    let filterPriority: Priority | null = null;
    let searchQuery = "";

    // Load tasks on mount
    onMount(async () => {
        await tasks.loadTasks();
    });

    function handleDragStart(taskId: string) {
        draggedTaskId = taskId;
    }

    function handleDragOver(stage: Stage, event: DragEvent) {
        event.preventDefault();
        dragOverStage = stage;
    }

    function handleDragLeave() {
        dragOverStage = null;
    }

    function handleDrop(stage: Stage) {
        if (draggedTaskId) {
            tasks.moveTask(draggedTaskId, stage);
            draggedTaskId = null;
            dragOverStage = null;
        }
    }

    function handleDragEnd() {
        draggedTaskId = null;
        dragOverStage = null;
    }

    function handleTaskClick(task: TaskCard) {
        selectedTask = task;
        showDrawer = true;
    }

    function handleCreateTask() {
        showModal = true;
    }

    function handleEditTask() {
        showModal = true;
        showDrawer = false;
    }

    function handleDeleteTask(taskId: string) {
        if (confirm("Are you sure you want to delete this task?")) {
            tasks.deleteTask(taskId);
            showDrawer = false;
            selectedTask = null;
        }
    }

    function handleTaskAction(task: TaskCard, action: string) {
        const actions: Record<string, Stage> = {
            start: "IN_PROGRESS",
            complete: "TESTING",
            submit: "REVIEW",
            approve: "DONE",
            deploy: "CLOSED",
        };

        const targetStage = actions[action];
        if (targetStage) {
            tasks.moveTask(task.id, targetStage);
        }
    }

    function getStageButtonLabel(stage: Stage): string {
        const labels: Record<Stage, string> = {
            DRAFT: "Action",
            TODO: "Start",
            IN_PROGRESS: "Complete",
            TESTING: "Submit",
            REVIEW: "Approve",
            DONE: "Deploy",
            CLOSED: "Action",
        };
        return labels[stage] || "Action";
    }

    function getStageButtonStyle(stage: Stage): string {
        const styles: Record<Stage, string> = {
            DRAFT: "bg-slate-500 hover:bg-slate-600",
            TODO: "bg-sky-500 hover:bg-sky-600",
            IN_PROGRESS: "bg-amber-500 hover:bg-amber-600",
            TESTING: "bg-purple-500 hover:bg-purple-600",
            REVIEW: "bg-amber-500 hover:bg-amber-600",
            DONE: "bg-green-500 hover:bg-green-600",
            CLOSED: "bg-slate-500 hover:bg-slate-600",
        };
        return styles[stage] || "bg-slate-500 hover:bg-slate-600";
    }

    function getStageBadgeColor(stage: Stage): string {
        const colors: Record<Stage, string> = {
            DRAFT: "bg-slate-100 text-slate-700",
            TODO: "bg-sky-100 text-sky-700",
            IN_PROGRESS: "bg-amber-100 text-amber-700",
            TESTING: "bg-purple-100 text-purple-700",
            REVIEW: "bg-amber-100 text-amber-700",
            DONE: "bg-green-100 text-green-700",
            CLOSED: "bg-slate-100 text-slate-700",
        };
        return colors[stage] || "bg-slate-100 text-slate-700";
    }

    $: totalTasks = $filteredTasks.length;
</script>

<svelte:head>
    <title>Kanban Board - SpecFlow Manager</title>
</svelte:head>

<div class="h-full bg-slate-50 dark:bg-slate-900">
    <div class="max-w-full mx-auto px-4 py-6">
        <!-- Header Section -->
        <div class="mb-6">
            <div class="flex items-start justify-between gap-4">
                <div>
                    <h2
                        class="text-2xl font-aspekta font-[650] text-slate-900 dark:text-white mb-1 leading-tight"
                    >
                        Kanban Board
                    </h2>
                    <p class="text-sm text-slate-600 dark:text-slate-400">
                        {totalTasks} tasks across {stages.length} stages
                    </p>
                </div>

                <!-- Quick Actions -->
                <div class="flex gap-2">
                    <button
                        type="button"
                        class="btn btn-primary"
                        onclick={() => {
                            selectedStage = null;
                            handleCreateTask();
                        }}
                    >
                        <svg
                            class="w-4 h-4 shrink-0"
                            viewBox="0 0 16 16"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                class="fill-current"
                                d="M7.75 2a.75.75 0 0 1 .75.75V6.5h3.75a.75.75 0 0 1 0 1.5H8.5v3.75a.75.75 0 0 1-1.5 0V8H3.75a.75.75 0 0 1 0-1.5H7V2.75A.75.75 0 0 1 7.75 2Z"
                            ></path>
                        </svg>
                        New Task
                    </button>
                </div>
            </div>
        </div>

        <!-- Filters Section -->
        <div class="mb-6 flex flex-wrap gap-3">
            <div class="flex items-center gap-2">
                <label
                    class="text-xs font-medium text-slate-600 dark:text-slate-400 uppercase tracking-tight"
                >
                    Type:
                </label>
                <select
                    class="form-select py-1 px-2 text-sm"
                    bind:value={filterType}
                >
                    <option value="">All</option>
                    {#each taskTypes as type}
                        <option value={type}>{type}</option>
                    {/each}
                </select>
            </div>

            <div class="flex items-center gap-2">
                <label
                    class="text-xs font-medium text-slate-600 dark:text-slate-400 uppercase tracking-tight"
                >
                    Priority:
                </label>
                <select
                    class="form-select py-1 px-2 text-sm"
                    bind:value={filterPriority}
                >
                    <option value="">All</option>
                    {#each priorities as priority}
                        <option value={priority}>{priority}</option>
                    {/each}
                </select>
            </div>

            <div class="flex-1 min-w-[200px]">
                <input
                    type="search"
                    class="form-input py-1 px-3 text-sm"
                    placeholder="Search tasks..."
                    bind:value={searchQuery}
                    aria-label="Search tasks"
                />
            </div>
        </div>

        <!-- Kanban Board -->
        <div class="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
            {#each stages as stage}
                <div
                    class="kanban-column card-hover flex-shrink-0"
                    class:ring-2={dragOverStage === stage.id}
                    class:ring-sky-500={dragOverStage === stage.id}
                    role="region"
                    aria-label={`${stage.name} stage`}
                >
                    <!-- Column Header -->
                    <div
                        class="px-4 py-3 border-b border-slate-200 dark:border-slate-700"
                    >
                        <div class="flex items-center justify-between gap-2">
                            <div class="flex items-center gap-2 flex-1 min-w-0">
                                <span
                                    class="font-aspekta font-[650] text-sm text-white truncate"
                                >
                                    {stage.name}
                                </span>
                                <span
                                    class="badge bg-white/20 text-white font-aspekta font-[650] text-xs"
                                >
                                    {$taskCounts[stage.id as Stage] || 0}
                                </span>
                            </div>
                        </div>
                        {#if stage.agent}
                            <div class="mt-2">
                                <span
                                    class="badge bg-white/20 text-white text-xs"
                                >
                                    {stage.agent}
                                </span>
                            </div>
                        {/if}
                    </div>

                    <!-- Column Description -->
                    <div
                        class="px-4 py-2 text-xs text-slate-600 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50"
                    >
                        {stage.description}
                    </div>

                    <!-- Tasks Container -->
                    <div
                        class="flex-1 overflow-y-auto p-3 custom-scrollbar"
                        style="min-height: 400px"
                        ondragover={(e) => handleDragOver(stage.id as Stage, e)}
                        ondragleave={handleDragLeave}
                        ondrop={() => handleDrop(stage.id as Stage)}
                    >
                        {#each $tasksByStage[stage.id as Stage] as task (task.id)}
                            <TaskCardComponent
                                {task}
                                onDragStart={handleDragStart}
                                onClick={handleTaskClick}
                            />
                        {:else}
                            <div
                                class="flex flex-col items-center justify-center text-slate-400 dark:text-slate-600 py-8"
                            >
                                <svg
                                    class="w-8 h-8 mb-2"
                                    viewBox="0 0 16 16"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        class="fill-current"
                                        d="M2 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1H4Z"
                                    ></path>
                                </svg>
                                <p class="text-sm font-medium">No tasks</p>
                                <p class="text-xs mt-1">Drag tasks here</p>
                            </div>
                        {/each}
                    </div>

                    <!-- Add Task Button -->
                    <div
                        class="p-3 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"
                    >
                        <button
                            type="button"
                            class="btn btn-secondary w-full py-2 text-sm font-medium border-2 border-dashed border-slate-300 dark:border-slate-600 hover:border-sky-500 dark:hover:border-sky-500 hover:text-sky-600 dark:hover:text-sky-400"
                            onclick={() => {
                                selectedStage = stage.id as Stage;
                                handleCreateTask();
                            }}
                        >
                            <svg
                                class="w-4 h-4 shrink-0"
                                viewBox="0 0 16 16"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    class="fill-current"
                                    d="M7.75 2a.75.75 0 0 1 .75.75V6.5h3.75a.75.75 0 0 1 0 1.5H8.5v3.75a.75.75 0 0 1-1.5 0V8H3.75a.75.75 0 0 1 0-1.5H7V2.75A.75.75 0 0 1 7.75 2Z"
                                ></path>
                            </svg>
                            Add Task
                        </button>
                    </div>
                </div>
            {/each}
        </div>
    </div>
</div>

<!-- Modals and Drawers -->
{#if showModal}
    <CreateCardModal
        isOpen={showModal}
        initialStage={selectedStage}
        task={selectedTask}
        onclose={() => {
            showModal = false;
            selectedTask = null;
            selectedStage = null;
        }}
    />
{/if}

{#if showDrawer && selectedTask}
    <DetailsDrawer
        task={selectedTask}
        isOpen={showDrawer}
        onclose={() => {
            showDrawer = false;
            selectedTask = null;
        }}
        onedit={handleEditTask}
        ondelete={() => selectedTask && handleDeleteTask(selectedTask.id)}
    />
{/if}

<ErrorPopup />

<style>
    /* Smooth transitions for all interactive elements */
    button,
    select,
    input {
        transition-duration: 150ms;
        transition-timing-function: ease-in-out;
    }

    /* Focus states */
    button:focus-visible,
    select:focus-visible,
    input:focus-visible {
        outline: 2px solid transparent;
        outline-offset: 2px;
        box-shadow:
            0 0 0 2px white,
            0 0 0 4px rgb(14 165 233);
    }

    .dark button:focus-visible,
    .dark select:focus-visible,
    .dark input:focus-visible {
        box-shadow:
            0 0 0 2px rgb(15 23 42),
            0 0 0 4px rgb(14 165 233);
    }

    /* Drag and drop visual feedback */
    .ring-2 {
        transition: all 150ms ease-in-out;
    }
</style>
