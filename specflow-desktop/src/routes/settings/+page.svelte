<script lang="ts">
    import { onMount } from "svelte";
    import { goto } from "$app/navigation";
    import { page } from "$app/stores";
    import Card from "$lib/components/ui/Card.svelte";
    import Button from "$lib/components/ui/Button.svelte";
    import Input from "$lib/components/ui/Input.svelte";
    import Badge from "$lib/components/ui/Badge.svelte";
    import type { LLMProviderConfig } from "$lib/types/spec";
    import {
        settings,
        initializeSettings,
        saveSettings,
        addProvider,
        removeProvider,
        setActiveProvider,
    } from "$lib/stores/settings.svelte";

    let providers = $state<LLMProviderConfig[]>([]);
    let activeProvider = $state<string>("");
    let isEditing = $state(false);
    let editingProvider = $state<LLMProviderConfig | null>(null);

    // Form state for adding/editing providers
    let providerName = $state("");
    let providerType = $state<"openai" | "anthropic" | "local" | "custom">(
        "openai",
    );
    let providerEndpoint = $state("");
    let providerApiKey = $state("");
    let providerModel = $state("");

    onMount(() => {
        initializeSettings();
        providers = settings.providers;
        activeProvider = settings.activeProvider;
    });

    function resetForm() {
        providerName = "";
        providerType = "openai";
        providerEndpoint = "";
        providerApiKey = "";
        providerModel = "";
        isEditing = false;
        editingProvider = null;
    }

    function startEdit(provider: LLMProviderConfig) {
        isEditing = true;
        editingProvider = provider;
        providerName = provider.name;
        providerType = provider.type;
        providerEndpoint = provider.endpoint;
        providerApiKey = provider.apiKey;
        providerModel = provider.model;
    }

    function saveProvider() {
        if (!providerName || !providerApiKey) {
            alert("Name and API Key are required");
            return;
        }

        const newProvider: LLMProviderConfig = {
            name: providerName,
            type: providerType,
            endpoint: providerEndpoint || getDefaultEndpoint(providerType),
            apiKey: providerApiKey,
            model: providerModel || getDefaultModel(providerType),
            isActive: providerName === activeProvider,
        };

        if (isEditing && editingProvider) {
            // Update existing provider
            const index = providers.findIndex(
                (p) => p.name === editingProvider!.name,
            );
            if (index >= 0) {
                providers[index] = newProvider;
            }
        } else {
            // Add new provider
            addProvider(newProvider);
            providers = settings.providers;
        }

        saveSettings();
        resetForm();
    }

    function deleteProvider(name: string) {
        if (confirm(`Are you sure you want to remove ${name}?`)) {
            removeProvider(name);
            providers = settings.providers;
            if (name === activeProvider && providers.length > 0) {
                activeProvider = providers[0].name;
            }
            saveSettings();
        }
    }

    function selectProvider(name: string) {
        setActiveProvider(name);
        activeProvider = name;
        saveSettings();
    }

    function testConnection(provider: LLMProviderConfig) {
        alert(
            `Testing connection to ${provider.name}... (mock - implement in Phase 3)`,
        );
    }

    function getDefaultEndpoint(type: string): string {
        switch (type) {
            case "openai":
                return "https://api.openai.com/v1";
            case "anthropic":
                return "https://api.anthropic.com";
            case "local":
                return "http://localhost:11434";
            default:
                return "";
        }
    }

    function getDefaultModel(type: string): string {
        switch (type) {
            case "openai":
                return "gpt-4";
            case "anthropic":
                return "claude-3";
            case "local":
                return "llama2";
            default:
                return "";
        }
    }

    function goBack() {
        goto("/");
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
                <a href="/settings" class="nav-link active">Settings</a>
            </div>
        </div>
    </nav>

    <!-- Main Content -->
    <main class="container section">
        <!-- Header -->
        <div class="flex-between mb-8">
            <div>
                <h1 class="mb-2">Settings</h1>
                <p class="text-text-secondary">
                    Configure LLM providers and application preferences
                </p>
            </div>
            <Button variant="ghost" onclick={goBack}>
                ← Back to Dashboard
            </Button>
        </div>

        <!-- LLM Providers Section -->
        <Card class="mb-8">
            <div class="flex-between mb-6">
                <h2 class="mb-0">LLM Providers</h2>
                {#if !isEditing}
                    <Button
                        variant="primary"
                        size="sm"
                        onclick={() => (isEditing = true)}
                    >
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
                        Add Provider
                    </Button>
                {:else}
                    <Button variant="ghost" size="sm" onclick={resetForm}>
                        Cancel
                    </Button>
                {/if}
            </div>

            {#if isEditing}
                <!-- Add/Edit Provider Form -->
                <div class="grid gap-4 mb-6">
                    <Input
                        label="Provider Name"
                        placeholder="e.g., My OpenAI"
                        value={providerName}
                        oninput={(e) => (providerName = (e.target as HTMLInputElement).value)}
                        required
                    />
                    <div class="grid gap-4">
                        <label class="label">Provider Type</label>
                        <select
                            class="input"
                            value={providerType}
                            onchange={(e) =>
                                (providerType = e.currentTarget.value as any)}
                        >
                            <option value="openai">OpenAI</option>
                            <option value="anthropic">Anthropic</option>
                            <option value="local">Local (Ollama, etc.)</option>
                            <option value="custom">Custom</option>
                        </select>
                    </div>
                    <Input
                        label="API Endpoint"
                        placeholder={getDefaultEndpoint(providerType)}
                        value={providerEndpoint}
                        oninput={(e) => (providerEndpoint = (e.target as HTMLInputElement).value)}
                        hint={`Default: ${getDefaultEndpoint(providerType)}`}
                    />
                    <Input
                        label="API Key"
                        type="password"
                        placeholder="sk-..."
                        value={providerApiKey}
                        oninput={(e) => (providerApiKey = (e.target as HTMLInputElement).value)}
                        required
                    />
                    <Input
                        label="Model Name"
                        placeholder={getDefaultModel(providerType)}
                        value={providerModel}
                        oninput={(e) => (providerModel = (e.target as HTMLInputElement).value)}
                        hint={`Default: ${getDefaultModel(providerType)}`}
                    />
                    <div class="flex gap-4">
                        <Button variant="success" onclick={saveProvider}>
                            Save Provider
                        </Button>
                        <Button variant="ghost" onclick={resetForm}>
                            Cancel
                        </Button>
                    </div>
                </div>
            {/if}

            {#if providers.length === 0 && !isEditing}
                <div class="flex-center py-12 flex-col">
                    <p class="text-text-secondary mb-4">
                        No providers configured yet
                    </p>
                    <Button
                        variant="primary"
                        onclick={() => (isEditing = true)}
                    >
                        Add Your First Provider
                    </Button>
                </div>
            {:else}
                <!-- Providers List -->
                <div class="grid gap-4">
                    {#each providers as provider}
                        <div
                            class="glass-panel p-4 {provider.name ===
                            activeProvider
                                ? 'active'
                                : ''}"
                        >
                            <div class="flex-between mb-2">
                                <div class="flex items-center gap-3">
                                    <h3 class="mb-0">{provider.name}</h3>
                                    {#if provider.name === activeProvider}
                                        <Badge variant="status" color="primary">Active</Badge>
                                    {/if}
                                </div>
                                <div class="flex gap-2">
                                    {#if provider.name !== activeProvider}
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onclick={() =>
                                                selectProvider(provider.name)}
                                        >
                                            Set Active
                                        </Button>
                                    {/if}
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onclick={() => testConnection(provider)}
                                    >
                                        Test
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onclick={() => startEdit(provider)}
                                    >
                                        Edit
                                    </Button>
                                    <Button
                                        variant="danger"
                                        size="sm"
                                        onclick={() =>
                                            deleteProvider(provider.name)}
                                    >
                                        Delete
                                    </Button>
                                </div>
                            </div>
                            <div class="text-sm text-text-secondary">
                                <p class="mb-1">
                                    <strong>Type:</strong>
                                    {provider.type}
                                </p>
                                <p class="mb-1">
                                    <strong>Endpoint:</strong>
                                    {provider.endpoint}
                                </p>
                                <p class="mb-0">
                                    <strong>Model:</strong>
                                    {provider.model}
                                </p>
                            </div>
                        </div>
                    {/each}
                </div>
            {/if}
        </Card>

        <!-- Application Preferences -->
        <Card class="mb-8">
            <h2 class="mb-6">Application Preferences</h2>
            <div class="grid gap-6">
                <div class="grid gap-4">
                    <label class="label">Project Folder Path</label>
                    <Input
                        placeholder="/path/to/your/projects"
                        value={settings.projectPath}
                        oninput={(e) => {
                            settings.projectPath = (e.target as HTMLInputElement).value;
                            saveSettings();
                        }}
                        hint="Where specifications will be stored"
                    />
                </div>
                <div class="flex-between">
                    <div>
                        <label class="label mb-0">Auto-Save Drafts</label>
                        <p class="text-xs text-text-muted">
                            Automatically save work every 5 seconds
                        </p>
                    </div>
                    <label
                        class="relative inline-flex items-center cursor-pointer"
                    >
                        <input
                            type="checkbox"
                            class="sr-only peer"
                            checked={settings.autoSaveEnabled}
                            onchange={(e) => {
                                settings.autoSaveEnabled =
                                    e.currentTarget.checked;
                                saveSettings();
                            }}
                        />
                        <div
                            class="w-11 h-6 bg-glass-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-800 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"
                        ></div>
                    </label>
                </div>
                <div class="grid gap-4">
                    <label class="label">UI Theme</label>
                    <div class="flex gap-4">
                        {#each ["dark", "light", "system"] as theme}
                            <button
                                class="btn {settings.theme === theme
                                    ? 'btn-primary'
                                    : 'btn-ghost'}"
                                onclick={() => {
                                    settings.theme = theme as 'system' | 'dark' | 'light';
                                    saveSettings();
                                }}
                            >
                                {theme}
                            </button>
                        {/each}
                    </div>
                </div>
            </div>
        </Card>

        <!-- Export/Import Settings -->
        <Card>
            <h2 class="mb-6">Data Management</h2>
            <div class="flex gap-4">
                <Button
                    variant="ghost"
                    onclick={() => alert("Export settings... (mock)")}
                >
                    Export Settings
                </Button>
                <Button
                    variant="ghost"
                    onclick={() => alert("Import settings... (mock)")}
                >
                    Import Settings
                </Button>
                <Button
                    variant="danger"
                    onclick={() => {
                        if (confirm("Reset all settings to defaults?")) {
                            settings.providers = [];
                            settings.activeProvider = "openai";
                            settings.projectPath = "";
                            saveSettings();
                            providers = [];
                            activeProvider = "openai";
                        }
                    }}
                >
                    Reset to Defaults
                </Button>
            </div>
        </Card>
    </main>
</div>
