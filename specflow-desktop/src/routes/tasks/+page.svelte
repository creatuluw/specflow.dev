<script lang="ts">
    import { navigation, workflow, appState } from "$lib/stores/app.svelte";
    import { specsStore } from "$lib/stores/specs.svelte";
    import Button from "$lib/components/ui/Button.svelte";
    import Card from "$lib/components/ui/Card.svelte";
    import Badge from "$lib/components/ui/Badge.svelte";
    import TaskItem from "$lib/components/TaskItem.svelte";
    import ProgressRing from "$lib/components/ProgressRing.svelte";
    import type { Task } from "$lib/types/spec";

    // Get tasks from app state (populated from workflow)
    let tasks = $derived(appState.generatedTasks);
    let isLoading = $state(true);
    let isSubmitting = $state(false);

    // Simulate loading tasks
    $effect(() => {
        const timer = setTimeout(() => {
            // Mock tasks - will be populated from LLM in Phase 3
            if (tasks.length === 0) {
                tasks = [
                    {
                        id: "task-001",
                        specId: "spec-001",
                        title: "Set up project structure with SvelteKit",
                        description:
                            "Initialize SvelteKit project with TypeScript and Tailwind CSS configuration",
                        status: "pending",
                        complexity: "low",
                        order: 1,
                    },
                    {
                        id: "task-002",
                        specId: "spec-001",
                        title: "Implement core UI components",
                        description:
                            "Build Button, Input, Card, Badge, and other base components",
                        status: "pending",
                        complexity: "medium",
                        order: 2,
                    },
                    {
                        id: "task-003",
                        specId: "spec-001",
                        title: "Create workflow state management",
                        description:
                            "Implement Svelte 5 stores for app state, specs, interview, and settings",
                        status: "pending",
                        complexity: "medium",
                        order: 3,
                    },
                    {
                        id: "task-004",
                        specId: "spec-001",
                        title: "Build LLM provider integration",
                        description:
                            "Create abstraction layer for multi-LLM provider support (OpenAI, Anthropic)",
                        status: "pending",
                        complexity: "high",
                        order: 4,
                    },
                    {
                        id: "task-005",
                        specId: "spec-001",
                        title: "Implement file system operations",
                        description:
                            "Integrate Electrobun FS APIs for reading/writing specification files",
                        status: "pending",
                        complexity: "high",
                        order: 5,
                    },
                ];
            }
            isLoading = false;
        }, 500);

        return () => clearTimeout(timer);
    });

    function getCompletedCount(): number {
        return tasks.filter((t) => t.status === "completed").length;
    }

    function getProgressPercent(): number {
        if (tasks.length === 0) return 0;
        return Math.round((getCompletedCount() / tasks.length) * 100);
    }

    	function handleTaskToggle(event: { taskId: string; completed: boolean }) {
    		const { taskId, completed } = event;
    		const task = tasks.find((t) => t.id === taskId);
    		if (task) {
    			task.status = completed ? "completed" : "pending";
    		}
    	}

    function handleSubmitProject() {
        isSubmitting = true;
        workflow.submitSpec();

        // Save spec to file system (Phase 3 implementation)
        setTimeout(() => {
            isSubmitting = false;
            navigation.reset();
        }, 1000);
    }

    function handleBack() {
        navigation.previousStep();
    }

    function getComplexityDistribution() {
        return {
            low: tasks.filter((t) => t.complexity === "low").length,
            medium: tasks.filter((t) => t.complexity === "medium").length,
            high: tasks.filter((t) => t.complexity === "high").length,
        };
    }
</script>

<div class="min-h-screen bg-bg-primary">
    <!-- Navigation Header -->
    <nav class="nav">
        <div class="container flex-between">
            <a href="/" class="nav-brand">
                Spec<span>Flow</span>
            </a>
            <div class="nav-links">
                <a href="/" class="nav-link">Dashboard</a>
                <a href="/settings" class="nav-link">Settings</a>
            </div>
        </div>
    </nav>

    <!-- Main Content -->
    <main class="container section">
        <!-- Header -->
        <div class="flex-between mb-8">
            <div>
                <div class="flex items-center gap-3 mb-2">
                    <ProgressRing
                        progress={getProgressPercent()}
                        size={40}
                        strokeWidth={4}
                    />
                    <h1 class="mb-0">Task Breakdown</h1>
                </div>
                <p class="text-text-secondary">
                    Review and manage development tasks generated from your
                    specification
                </p>
            </div>
            <div class="flex gap-3">
                <Button
                    variant="ghost"
                    onclick={handleBack}
                    disabled={isSubmitting}
                >
                    ← Back
                </Button>
                <Button
                    variant="success"
                    onclick={handleSubmitProject}
                    loading={isSubmitting}
                    disabled={tasks.length === 0}
                >
                    {#if isSubmitting}
                        Submitting...
                    {:else}
                        Submit Project
                    {/if}
                </Button>
            </div>
        </div>

        {#if isLoading}
            <!-- Loading State -->
            <Card class="flex-center py-12 flex-col">
                <ProgressRing progress={100} size={60} strokeWidth={4} />
                <p class="mt-4 text-text-secondary">Generating tasks...</p>
            </Card>
        {:else if tasks.length === 0}
            <!-- Empty State -->
            <Card class="flex-center py-12 flex-col">
                <h2 class="mb-4">No Tasks Generated</h2>
                <p class="mb-6 text-text-secondary">
                    Tasks could not be generated from the specification. Please
                    review the draft and try again.
                </p>
                <Button
                    variant="primary"
                    onclick={() => navigation.goTo("draft")}
                >
                    Review Draft
                </Button>
            </Card>
        {:else}
            <!-- Task Summary -->
            <div class="grid grid-cols-4 gap-4 mb-8">
                <Card class="flex-center py-4 flex-col">
                    <span class="text-2xl font-bold text-text-primary"
                        >{tasks.length}</span
                    >
                    <span class="text-xs text-text-secondary">Total Tasks</span>
                </Card>
                <Card class="flex-center py-4 flex-col">
                    <span class="text-2xl font-bold text-success"
                        >{getCompletedCount()}</span
                    >
                    <span class="text-xs text-text-secondary">Completed</span>
                </Card>
                <Card class="flex-center py-4 flex-col">
                    <span class="text-2xl font-bold text-primary-400"
                        >{getProgressPercent()}%</span
                    >
                    <span class="text-xs text-text-secondary">Progress</span>
                </Card>
                <Card class="flex-center py-4 flex-col">
                    <div class="flex gap-2">
                        <span class="text-xs text-success"
                            >{getComplexityDistribution().low}L</span
                        >
                        <span class="text-xs text-warning"
                            >{getComplexityDistribution().medium}M</span
                        >
                        <span class="text-xs text-error"
                            >{getComplexityDistribution().high}H</span
                        >
                    </div>
                    <span class="text-xs text-text-secondary mt-1"
                        >Complexity</span
                    >
                </Card>
            </div>

            <!-- Task List -->
            <Card class="mb-8">
                <div class="flex-between mb-4">
                    <h2 class="mb-0">Development Tasks</h2>
                    <Badge variant="status" color="primary">{tasks.length} tasks</Badge>
                </div>
                <div class="task-list">
                    {#each tasks as task (task.id)}
                        <TaskItem
                            {task}
                            showOrder={true}
                            showComplexity={true}
                            disabled={isSubmitting}
                            ontoggle={handleTaskToggle}
                        />
                    {/each}
                </div>
            </Card>

            <!-- Instructions -->
            <Card class="bg-glass-50">
                <h3 class="mb-2">Next Steps</h3>
                <ol
                    class="text-text-secondary text-sm space-y-2 list-decimal list-inside"
                >
                    <li>Review all generated tasks for accuracy</li>
                    <li>Mark tasks as complete as you work through them</li>
                    <li>
                        Click "Submit Project" to save the specification and
                        tasks to your project folder
                    </li>
                    <li>
                        You'll be returned to the dashboard where you can view
                        the completed specification
                    </li>
                </ol>
            </Card>
        {/if}
    </main>
</div>

<style>
    .task-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }
</style>
