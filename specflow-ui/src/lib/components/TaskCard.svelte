<script lang="ts">
    import type { TaskCard, Stage, TaskType, Priority } from "$lib/types/task";
    import { taskTypes, priorities } from "$lib/utils/mock-data";

    interface TaskCardProps {
        task: TaskCard;
        onDragStart: (taskId: string) => void;
        onClick: (task: TaskCard) => void;
    }

    let { task, onDragStart, onClick }: TaskCardProps = $props();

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

    function getTypeBadge(taskType: TaskType): string {
        switch (taskType) {
            case "feature":
                return "badge-sky";
            case "bug":
                return "badge-red";
            case "refactor":
                return "badge-green";
            default:
                return "badge-amber";
        }
    }

    function getPriorityColor(priority: Priority): string {
        switch (priority) {
            case "low":
                return "text-green-600";
            case "medium":
                return "text-amber-600";
            case "high":
                return "text-amber-600";
            case "critical":
                return "text-red-600";
            default:
                return "text-slate-600";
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

    function handleDragStart(event: DragEvent) {
        event.dataTransfer?.setData("text/plain", task.id);
        onDragStart(task.id);
    }

    function handleClick() {
        onClick(task);
    }
</script>

<div
    class="task-card card-hover group relative bg-white rounded-lg border border-slate-200 p-4 cursor-grab active:cursor-grabbing"
    draggable="true"
    ondragstart={handleDragStart}
    onclick={handleClick}
    onkeydown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
            handleClick();
        }
    }}
    role="button"
    tabindex="0"
    aria-label={`Task: ${task.title}`}
    data-testid={`task-card-${task.id}`}
>
    <!-- Task Type Icon -->
    <div class="flex items-center gap-2 mb-2">
        <span class="text-lg" aria-hidden="true">
            {getTypeIcon(task.type)}
        </span>
        <span
            class="badge font-aspekta font-[650] text-xs {getTypeBadge(
                task.type,
            )}"
        >
            {task.type}
        </span>
    </div>

    <!-- Task Title -->
    <h3
        class="font-aspekta font-[650] text-slate-800 text-base mb-1 line-clamp-2 group-hover:text-sky-500 transition-colors duration-150 ease-in-out"
    >
        {task.title}
    </h3>

    <!-- Task Description -->
    <p class="text-sm text-slate-600 mb-3 line-clamp-2 leading-tight">
        {task.description}
    </p>

    <!-- Task Metadata -->
    <div class="flex items-center justify-between text-xs">
        <div class="flex items-center gap-2">
            <!-- Priority -->
            <span class="font-medium {getPriorityColor(task.priority)}">
                {task.priority}
            </span>

            <!-- Spec -->
            <span class="text-slate-500">{task.spec}</span>
        </div>

        <!-- Progress -->
        {#if task.progress > 0 && task.progress < 100}
            <div class="flex items-center gap-1">
                <div class="progress-bar w-16 h-1.5">
                    <div
                        class="progress-bar-fill h-full"
                        style="width: {task.progress}%"
                    ></div>
                </div>
                <span class="text-slate-600">{task.progress}%</span>
            </div>
        {:else if task.progress === 100}
            <span class="text-green-600 font-medium">✓</span>
        {/if}
    </div>

    <!-- Action Button (for certain stages) -->
    {#if ["TODO", "IN_PROGRESS", "TESTING", "REVIEW", "DONE"].includes(task.stage)}
        <button
            type="button"
            class="btn btn-sm mt-3 w-full py-2 text-white text-sm font-medium rounded-lg transition-all duration-150 ease-in-out {getStageButtonStyle(
                task.stage,
            )}"
            onclick={(e) => {
                e.stopPropagation();
                // Action will be handled by parent
            }}
            aria-label={`${getStageButtonLabel(task.stage)} task`}
        >
            {getStageButtonLabel(task.stage)}
        </button>
    {/if}

    <!-- Hover Effect Indicator -->
    <div
        class="absolute inset-0 border-2 border-transparent rounded-lg group-hover:border-sky-500/20 pointer-events-none transition-colors duration-150 ease-in-out"
        aria-hidden="true"
    ></div>
</div>

<style>
    /* Additional component-specific styles */
    button {
        transition-duration: 150ms;
        transition-timing-function: ease-in-out;
    }
</style>
