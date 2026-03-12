<script lang="ts">
    import { goto } from "$app/navigation";
    import { Icon, Button } from "$lib/components/ui";
    import type { SpecCard } from "$lib/types/spec";

    // Mock spec data - matches demo exactly
    let specs: SpecCard[] = [
        {
            id: "spec-001",
            title: "User Authentication",
            status: "completed",
            createdAt: "2024-01-15T10:30:00Z",
            updatedAt: "2024-01-15T12:30:00Z",
            description: "Last updated 2h ago",
            progress: 80,
            icon: "mdi:shield-account",
            color: "blue",
        },
        {
            id: "spec-002",
            title: "Checkout Flow",
            status: "completed",
            createdAt: "2024-01-14T09:00:00Z",
            updatedAt: "2024-01-14T16:45:00Z",
            description: "Last updated 1d ago",
            progress: 100,
            icon: "mdi:cart",
            color: "green",
        },
    ];

    let activeSpecId: string | null = null;

    function createNewSpec() {
        goto("/create");
    }

    function openSpec(specId: string) {
        activeSpecId = specId;
        console.log("Open spec:", specId);
    }

    function getColorClass(color: string): string {
        switch (color) {
            case "blue":
                return "bg-blue-100 text-blue-600";
            case "green":
                return "bg-green-100 text-green-600";
            default:
                return "bg-zinc-100 text-zinc-600";
        }
    }

    function getProgressColor(color: string): string {
        return color === "blue" ? "bg-blue-500" : "bg-green-500";
    }
</script>

<div class="h-full flex flex-col p-8 overflow-auto bg-zinc-50">
    <div class="max-w-4xl mx-auto w-full">
        <!-- Header with Create Button -->
        <div class="flex justify-between items-center mb-8">
            <div>
                <h1 class="text-3xl font-semibold text-zinc-900">
                    Project Overview
                </h1>
                <p class="text-zinc-500 text-sm">
                    Track progress across all specifications
                </p>
            </div>
            <Button variant="primary" onclick={createNewSpec} icon="mdi:plus">
                New Spec
            </Button>
        </div>

        <!-- Progress Stats Cards -->
        <div class="grid grid-cols-3 gap-4 mb-8">
            <div class="bg-white p-5 rounded-xl border border-zinc-200">
                <div class="text-3xl font-bold mb-1">{specs.length}</div>
                <div class="text-xs text-zinc-500">Active Specs</div>
            </div>
            <div class="bg-white p-5 rounded-xl border border-zinc-200">
                <div class="text-3xl font-bold mb-1">{specs.filter((s) => (s.progress ?? 0) === 100).length * 5}</div>
                <div class="text-xs text-zinc-500">Tasks Completed</div>
            </div>
            <div class="bg-white p-5 rounded-xl border border-zinc-200">
                <div class="text-3xl font-bold mb-1">
                    {specs.length > 0
                        ? Math.round(
                              specs.reduce((acc, s) => acc + (s.progress ?? 0), 0) /
                                  specs.length,
                          ) + "%"
                        : "0%"}
                </div>
                <div class="text-xs text-zinc-500">Avg. Progress</div>
            </div>
        </div>

        <!-- Recent Specs Section -->
        <h3 class="text-lg font-semibold mb-4 text-zinc-900">Recent Specs</h3>
        <div id="specs-container" class="space-y-3">
            {#each specs as spec (spec.id)}
                <div
                    class="spec-card-list bg-white p-4 rounded-xl flex items-center justify-between cursor-pointer"
                    onclick={() => openSpec(spec.id)}
                    onkeydown={(e) => e.key === 'Enter' && openSpec(spec.id)}
                    role="button"
                    tabindex="0"
                >
                    <div class="flex items-center gap-4">
                        <div
                            class="w-10 h-10 {getColorClass(
                                spec.color ?? 'zinc',
                            )} rounded-lg flex items-center justify-center"
                        >
                            <Icon icon={spec.icon ?? 'mdi:file-document'} size="md" />
                        </div>
                        <div>
                            <div class="font-medium text-sm">
                                {spec.title}
                            </div>
                            <div class="text-xs text-zinc-400">
                                {spec.description}
                            </div>
                        </div>
                    </div>
                    <div
                        class="w-24 bg-zinc-100 h-2 rounded-full overflow-hidden"
                    >
                        <div
                            class="{getProgressColor(spec.color ?? 'zinc')} h-full rounded-full transition-all"
                            style="width: {spec.progress ?? 0}%"
                        />
                    </div>
                </div>
            {/each}
        </div>
    </div>
</div>

<style>
    .spec-card-list {
        transition: all 0.3s ease;
        border: 1px solid #e4e4e7;
    }
    .spec-card-list:hover {
        border-color: #d4d4d8;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    }
</style>
