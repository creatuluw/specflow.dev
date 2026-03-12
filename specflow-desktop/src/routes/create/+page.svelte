<script lang="ts">
    import { goto } from "$app/navigation";
    import { Button, Input, TextArea, Label } from "$lib/components/ui";
    import AcceptanceCriteriaList from "$lib/components/AcceptanceCriteriaList.svelte";
    import type { SpecMetadata, CriteriaItem } from "$lib/types/spec";
    import { v4 as uuidv4 } from "uuid";

    // Form state
    let title = $state("");
    let description = $state("");
    let criteria = $state<CriteriaItem[]>([]);
    let titleError = $state("");
    let descriptionError = $state("");
    let isSubmitting = $state(false);

    // Generate unique ID
    function generateId(): string {
        return `spec-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    }

    // Validate form
    function validateForm(): boolean {
        titleError = "";
        descriptionError = "";

        if (!title.trim()) {
            titleError = "Title is required";
            return false;
        }

        if (!description.trim()) {
            descriptionError = "Description is required";
            return false;
        }

        return true;
    }

    // Start interview
    async function startInterview() {
        if (!validateForm()) return;

        isSubmitting = true;

        // Create spec metadata
        const metadata: SpecMetadata = {
            id: generateId(),
            title: title.trim(),
            status: "draft",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            provider: "openai",
            acceptanceCriteria: criteria.map((c) => c.text),
            selectedOption: "",
            description: description.trim(),
        };

        // Navigate to interview view
        await goto("/interview");

        isSubmitting = false;
    }

    // Go back to overview
    async function goBack() {
        await goto("/");
    }
</script>

<div class="min-h-[calc(100vh-4rem)] flex overflow-auto bg-white">
    <div class="max-w-2xl mx-auto w-full py-12 px-6">
        <div class="mb-8">
            <button
                onclick={goBack}
                class="flex items-center gap-2 text-sm text-zinc-500 hover:text-zinc-900 transition-colors mb-4"
            >
                <span class="iconify" data-icon="mdi:arrow-left"></span>
                Back to Overview
            </button>
            <h1 class="text-2xl font-semibold mb-2">Create New Spec</h1>
            <p class="text-zinc-500 text-sm">
                Define the core details of your feature.
            </p>
        </div>

        <form
            onsubmit={(e) => {
                e.preventDefault();
                startInterview();
            }}
            class="space-y-6"
        >
            <!-- Title Input -->
            <div>
                <Label variant="form" required>Feature Title</Label>
                <input
                    type="text"
                    bind:value={title}
                    placeholder="e.g. Dark Mode Implementation"
                    class="w-full border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-zinc-400 {titleError ? 'border-red-300 bg-red-50' : ''}"
                />
                {#if titleError}
                    <p class="text-xs text-red-500 mt-1">{titleError}</p>
                {/if}
            </div>

            <!-- Description Input -->
            <div>
                <Label variant="form" required>Short Description</Label>
                <textarea
                    bind:value={description}
                    rows="3"
                    placeholder="Brief overview of the feature..."
                    class="w-full border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-zinc-400 resize-none {descriptionError ? 'border-red-300 bg-red-50' : ''}"
                ></textarea>
                {#if descriptionError}
                    <p class="text-xs text-red-500 mt-1">{descriptionError}</p>
                {/if}
            </div>

            <!-- Acceptance Criteria -->
            <div>
                <Label variant="form" optional>Acceptance Criteria</Label>
                <AcceptanceCriteriaList
                    bind:criteria
                    placeholder="e.g. Must persist theme preference"
                    maxItems={10}
                />
            </div>

            <!-- Actions -->
            <div class="pt-6 border-t border-zinc-100 flex justify-end gap-3">
                <Button variant="ghost" onclick={goBack} disabled={isSubmitting}>
                    Cancel
                </Button>
                <Button
                    variant="primary"
                    type="submit"
                    loading={isSubmitting}
                    disabled={!title || !description}
                    icon="mdi:arrow-right"
                >
                    {#if isSubmitting}
                        Starting...
                    {:else}
                        Proceed to Interview
                    {/if}
                </Button>
            </div>
        </form>
    </div>
</div>
