<script lang="ts">
    import { onMount } from "svelte";
    import { goto } from "$app/navigation";
    import { page } from "$app/stores";
    import {
        navigation,
        workflow,
        appState,
        VIEW_NAMES,
    } from "$lib/stores/app.svelte";
    import {
        interviewStore,
        getInterviewState,
    } from "$lib/stores/interview.svelte";
    import { specsStore } from "$lib/stores/specs.svelte";
    import ChatMessage from "$lib/components/ChatMessage.svelte";
    import Button from "$lib/components/ui/Button.svelte";
    import Input from "$lib/components/ui/Input.svelte";
    import Card from "$lib/components/ui/Card.svelte";
    import ProgressRing from "$lib/components/ProgressRing.svelte";
    import Badge from "$lib/components/ui/Badge.svelte";
    import type { ChatMessage as ChatMessageType } from "$lib/types/spec";

    let userInput = $state("");
    let isSending = $state(false);
    let interviewComplete = $state(false);
    const messages = $derived(interviewStore.stateValue.messages);
    const isProcessing = $derived(interviewStore.stateValue.isProcessing);
    const isComplete = $derived(interviewStore.stateValue.isComplete);

    // Auto-scroll to bottom of chat
    let chatContainer: HTMLDivElement | undefined;

    function scrollToBottom() {
        if (chatContainer) {
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }
    }

    $effect(() => {
        scrollToBottom();
    });

    onMount(async () => {
        // Check if we have an active spec to interview about
        if (!appState.activeSpecId) {
            // No active spec, redirect to create view
            goto("/create");
            return;
        }

        // Initialize interview if not already started
        if (!interviewStore.stateValue.isActive) {
            const spec = specsStore.getSpecById(appState.activeSpecId);
            if (spec) {
                interviewStore.startInterview(appState.activeSpecId, {
                    title: spec.title,
                    description: spec.description,
                    criteria: [], // Would be populated from create view
                });

                // Add initial AI question
                await simulateAIResponse(
                    "Who is the primary user for this feature? Please describe their role and needs.",
                );
            }
        }
    });

    async function sendMessage() {
        if (!userInput.trim() || isSending || isProcessing) return;

        isSending = true;

        // Add user message
        interviewStore.addUserMessage(userInput.trim());
        const userText = userInput;
        userInput = "";
        isSending = false;

        // Simulate AI processing and response
        await simulateAIResponse(`Thank you for that information. Based on what you've shared about "${userText}", let me ask the next question:

What are the key functional requirements that must be delivered in the first version? Please list the must-have features.`);
    }

    async function simulateAIResponse(content: string) {
        interviewStore.setProcessing(true);

        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        interviewStore.addAssistantMessage(content);
        interviewStore.setProcessing(false);

        // Check if we should complete the interview (after 3-5 questions)
        const assistantMessages = messages.filter(
            (m) => m.role === "assistant",
        ).length;
        if (assistantMessages >= 4 && !interviewComplete) {
            interviewComplete = true;
            interviewStore.completeInterview();

            // Auto-navigate to options after brief delay
            setTimeout(() => {
                workflow.completeInterview();
                goto("/options");
            }, 2000);
        }
    }

    function handleKeyDown(e: KeyboardEvent) {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    }

    function skipToInterview() {
        // For demo/testing - immediately complete interview
        interviewStore.completeInterview();
        workflow.completeInterview();
        goto("/options");
    }
</script>

<div class="interview-view min-h-screen bg-zinc-50">
    <div class="container max-w-4xl">
        <!-- Header -->
        <div class="mb-8">
            <div class="flex-between mb-4">
                <div>
                    <h1 class="mb-2">Requirements Interview</h1>
                    <p class="text-zinc-500">
                        AI-powered clarification session to gather detailed
                        requirements
                    </p>
                </div>
                <div class="flex gap-2">
                    <Badge variant="status" color="primary">Step 3 of 7</Badge>
                </div>
            </div>

            <!-- Progress indicator -->
            <div class="flex gap-2 mb-6">
                {#each [1, 2, 3, 4, 5, 6, 7] as step}
                    <div
                        class="step-dot {step <= 3 ? 'active' : ''} {step < 3
                            ? 'completed'
                            : ''}"
                        title="Step {step}"
                    />
                {/each}
            </div>
        </div>

        <!-- Chat Container -->
        <Card class="mb-6">
            <div
                bind:this={chatContainer}
                class="chat-container"
                style="max-height: 500px; overflow-y: auto;"
            >
                {#if messages.length === 0}
                    <div class="flex-center py-12 flex-col">
                        <ProgressRing progress={0} />
                        <p class="mt-4 text-zinc-500">Starting interview...</p>
                    </div>
                {:else}
                    <div class="chat-messages py-4">
                        {#each messages as message}
                            <ChatMessage
                                {message}
                                isUser={message.role === "user"}
                                avatar={message.role === "assistant" ? "" : ""}
                            />
                        {/each}

                        {#if isProcessing}
                            <div class="chat-message assistant fade-in">
                                <div class="chat-message-avatar">AI</div>
                                <div class="chat-message-content">
                                    <div class="typing-indicator">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                </div>
                            </div>
                        {/if}
                    </div>
                {/if}
            </div>
        </Card>

        <!-- Input Section -->
        <Card>
            <div class="input-section">
                <div class="input-wrapper">
                    <textarea
                        bind:value={userInput}
                        placeholder="Type your response here..."
                        class="input"
                        rows="3"
                        disabled={isProcessing || interviewComplete}
                        onkeydown={handleKeyDown}
                        autofocus
                    />
                </div>

                <div class="input-actions flex-between mt-4">
                    <p class="hint text-xs text-zinc-400">
                        Press Enter to send, Shift+Enter for new line
                    </p>
                    <div class="flex gap-2">
                        {#if !interviewComplete}
                            <Button
                                variant="ghost"
                                size="sm"
                                onclick={skipToInterview}
                            >
                                Skip for Demo
                            </Button>
                        {/if}
                        <Button
                            variant="primary"
                            onclick={sendMessage}
                            disabled={!userInput.trim() ||
                                isProcessing ||
                                interviewComplete}
                            loading={isSending}
                        >
                            {#if interviewComplete}
                                Complete
                            {:else}
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                >
                                    <line x1="22" y1="2" x2="11" y2="13"></line>
                                    <polygon points="22 2 15 22 11 13 2 9 22 2"
                                    ></polygon>
                                </svg>
                                Send
                            {/if}
                        </Button>
                    </div>
                </div>
            </div>
        </Card>

        <!-- Completion Notice -->
        {#if interviewComplete}
            <div class="completion-notice glass-panel p-6 mt-6 fade-in-up">
                <div class="flex-center gap-4 mb-4">
                    <div class="text-success text-2xl">✓</div>
                    <h3 class="mb-0">Interview Complete</h3>
                </div>
                <p class="text-zinc-500 mb-4">
                    Sufficient context has been gathered. Generating solution
                    options...
                </p>
                <div class="flex-center">
                    <ProgressRing progress={100} variant="success" size={40} />
                </div>
            </div>
        {/if}
    </div>
</div>

<style>
    .interview-view {
        padding: 24px 0;
    }

    .chat-container {
        min-height: 400px;
    }

    .chat-messages {
        display: flex;
        flex-direction: column;
    }

    .typing-indicator {
        display: flex;
        gap: 4px;
        padding: 8px 0;
    }

    .typing-indicator span {
        width: 8px;
        height: 8px;
        background: var(--primary-400);
        border-radius: 50%;
        display: inline-block;
        animation: typing-bounce 1.4s infinite;
    }

    .typing-indicator span:nth-child(2) {
        animation-delay: 0.2s;
    }

    .typing-indicator span:nth-child(3) {
        animation-delay: 0.4s;
    }

    @keyframes typing-bounce {
        0%,
        60%,
        100% {
            transform: translateY(0);
            opacity: 0.7;
        }
        30% {
            transform: translateY(-10px);
            opacity: 1;
        }
    }

    .input-section {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .input-wrapper {
        width: 100%;
    }

    .input-actions {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

    @media (max-width: 768px) {
        .input-actions {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
        }
    }

    .completion-notice {
        text-align: center;
        border-left: 4px solid var(--success);
    }
</style>
