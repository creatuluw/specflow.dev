<script lang="ts">
    import { page } from "$app/stores";
    import { goto } from "$app/navigation";
    import Card from "$lib/components/ui/Card.svelte";
    import Button from "$lib/components/ui/Button.svelte";
    import OptionCard from "$lib/components/OptionCard.svelte";
    import ProgressRing from "$lib/components/ProgressRing.svelte";
    import { appState, navigation, workflow } from "$lib/stores/app.svelte";
    import { interviewStore } from "$lib/stores/interview.svelte";
    import type { SolutionOption } from "$lib/types/spec";

    let selectedOptionId = $state<string | null>(null);
    let isGenerating = $state(false);
    let options = $state<SolutionOption[]>([]);
    let error = $state<string | null>(null);

    // Load options when page mounts
    $effect(() => {
        if (appState.currentView !== "options") return;

        // Check if we have generated options from previous step
        if (appState.generatedOptions.length > 0) {
            options = appState.generatedOptions;
        } else {
            // Generate options from interview responses
            generateOptions();
        }
    });

    async function generateOptions() {
        isGenerating = true;
        error = null;

        try {
            // TODO: Call LLM service to generate options based on interview
            // For now, use mock data
            await new Promise((resolve) => setTimeout(resolve, 1500));

            const mockOptions: SolutionOption[] = [
                {
                    id: "opt-001",
                    title: "WebSocket Stream",
                    description:
                        "Direct socket connection for instant updates with minimal latency",
                    tradeoffs: [
                        "Requires persistent connection",
                        "More complex error handling",
                    ],
                    pros: ["Real-time updates", "Low latency", "Efficient"],
                    cons: ["Connection management", "Firewall issues"],
                    isSelected: false,
                    recommendedFor: ["Real-time apps", "Chat applications"],
                },
                {
                    id: "opt-002",
                    title: "Polling Fallback",
                    description:
                        "Interval-based checks if sockets fail, simpler implementation",
                    tradeoffs: ["Higher latency", "More server load"],
                    pros: [
                        "Simple to implement",
                        "Works everywhere",
                        "No connection state",
                    ],
                    cons: ["Delayed updates", "Wasteful requests"],
                    isSelected: false,
                    recommendedFor: ["Simple apps", "Infrequent updates"],
                },
                {
                    id: "opt-003",
                    title: "Database Queued",
                    description:
                        "Notifications stored then pushed on connect, hybrid approach",
                    tradeoffs: ["Database dependency", "Queue management"],
                    pros: [
                        "Persistent history",
                        "Graceful degradation",
                        "Batch processing",
                    ],
                    cons: ["Database overhead", "Complexity"],
                    isSelected: false,
                    recommendedFor: ["Enterprise apps", "Audit requirements"],
                },
            ];

            options = mockOptions;
            workflow.setGeneratedOptions(mockOptions);
        } catch (err) {
            error =
                err instanceof Error
                    ? err.message
                    : "Failed to generate options";
        } finally {
            isGenerating = false;
        }
    }

    function selectOption(optionId: string) {
        selectedOptionId = optionId;

        // Update options to reflect selection
        options = options.map((opt) => ({
            ...opt,
            isSelected: opt.id === optionId,
        }));
    }



    function confirmSelection() {
        if (!selectedOptionId) return;

        const selected = options.find((opt) => opt.id === selectedOptionId);
        if (!selected) return;

        // Update draft content with selected option
        const draftContent = `# Specification

## Selected Approach
${selected.title}

${selected.description}

### Trade-offs
${selected.tradeoffs.map((t) => `- ${t}`).join("\n")}
`;

        workflow.updateDraftContent(draftContent);
        navigation.nextStep();
    }

    function addNewOption() {
        // TODO: Open modal or inline form to add custom option
        console.log("Add new option");
    }

    function goBack() {
        navigation.previousStep();
    }
</script>

<div class="options-view min-h-screen bg-zinc-50">
    <div class="container section">
        <!-- Header -->
        <div class="flex-between mb-8">
            <div>
                <h1 class="mb-2">Solution Options</h1>
                <p class="text-zinc-500">
                    Review implementation approaches and select your preferred
                    option
                </p>
            </div>
            <Button variant="ghost" onclick={goBack}>← Back</Button>
        </div>

        <!-- Options Grid -->
        {#if isGenerating}
            <Card class="flex-center py-12 flex-col">
                <ProgressRing
                    progress={50}
                    size={80}
                    variant="primary"
                    showPercentage={true}
                />
                <p class="mt-6 text-zinc-500">Generating solution options...</p>
            </Card>
        {:else if error}
            <Card class="flex-center py-12 flex-col">
                <div class="text-error mb-4">⚠️</div>
                <h2 class="mb-2">Failed to Generate Options</h2>
                <p class="mb-4 text-zinc-500">{error}</p>
                <Button variant="primary" onclick={generateOptions}>
                    Try Again
                </Button>
            </Card>
        {:else if options.length === 0}
            <Card class="flex-center py-12 flex-col">
                <h2 class="mb-2">No Options Available</h2>
                <p class="mb-4 text-zinc-500">
                    Generate solution options based on your interview responses
                </p>
                <Button variant="primary" onclick={generateOptions}>
                    Generate Options
                </Button>
            </Card>
        {:else}
            <div
                class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
            >
                {#each options as option}
                    <OptionCard
                        {option}
                        isSelected={option.id === selectedOptionId}
                        onselect={() => selectOption(option.id)}
                    />
                {/each}
            </div>

            <!-- Add Option Button -->
            <div class="flex-center mb-8">
                <Button variant="ghost" onclick={addNewOption}>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    >
                        <path d="M5 12h14" /><path d="M12 5v14" />
                    </svg>
                    Add Custom Option
                </Button>
            </div>
        {/if}

        <!-- Action Buttons -->
        {#if !isGenerating && options.length > 0}
            <div class="flex-between glass-panel p-6">
                <div class="text-zinc-500">
                    {#if selectedOptionId}
                        <p class="text-success">
                            ✓ Option selected: {options.find(
                                (o) => o.id === selectedOptionId,
                            )?.title}
                        </p>
                    {:else}
                        <p>Select an option to continue</p>
                    {/if}
                </div>
                <div class="flex gap-4">
                    <Button variant="ghost" onclick={goBack}>
                        Back to Interview
                    </Button>
                    <Button
                        variant="primary"
                        onclick={confirmSelection}
                        disabled={!selectedOptionId}
                    >
                        Confirm Option →
                    </Button>
                </div>
            </div>
        {/if}
    </div>
</div>
