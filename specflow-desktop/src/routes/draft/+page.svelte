<script lang="ts">
	import { page } from '$app/stores';
	import { navigation, workflow, appState } from '$lib/stores/app.svelte';
	import { specsStore } from '$lib/stores/specs.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import Card from '$lib/components/ui/Card.svelte';
	import Badge from '$lib/components/ui/Badge.svelte';
	import TextArea from '$lib/components/ui/TextArea.svelte';
	import ProgressRing from '$lib/components/ProgressRing.svelte';
	import type { SpecFile } from '$lib/types/spec';

	let {
		specId,
	}: {
		specId?: string;
	} = $props();

	let draftContent = $state(appState.draftContent || '');
	let feedbackText = $state('');
	let isRewriting = $state(false);
	let isApproving = $state(false);
	let showFeedback = $state(false);

	// Mock spec data - will be loaded from store in production
	let currentSpec = $state<SpecFile | null>({
		metadata: {
			id: specId || 'spec-draft-001',
			title: 'Real-time Notification System',
			status: 'draft',
			createdAt: new Date().toISOString(),
			updatedAt: new Date().toISOString(),
			provider: 'openai',
			acceptanceCriteria: ['Must use WebSockets', 'Show unread count badge', 'Persist for 30 days'],
			selectedOption: 'WebSocket Stream',
			description: 'In-app notifications for user activities and updates',
		},
		content: `# Real-time Notification System

**Status:** Draft

## Overview

This specification outlines a real-time notification system that provides instant updates to users about activities and events within the application. The system will use WebSocket connections for immediate delivery and maintain a 30-day history of notifications.

## Requirements

### Functional Requirements

1. **WebSocket Connection**
   - Establish persistent WebSocket connection on user login
   - Automatically reconnect on connection loss
   - Gracefully fallback to HTTP polling if WebSocket unavailable

2. **Notification Display**
   - Show unread count badge in navigation header
   - Display notification list in dropdown panel
   - Mark notifications as read on view
   - Allow bulk mark-as-read for all notifications

3. **Notification Storage**
   - Store notifications in database for 30 days
   - Automatically purge notifications older than 30 days
   - Index notifications by user_id and created_at for fast queries

4. **Notification Types**
   - Support multiple notification types: info, success, warning, error
   - Each type has distinct visual styling
   - Allow users to filter by type

### Non-Functional Requirements

1. **Performance**
   - Notification delivery within 500ms of event trigger
   - Support 10,000 concurrent WebSocket connections
   - Database queries complete within 100ms

2. **Scalability**
   - Horizontal scaling of WebSocket servers
   - Load balancing across multiple instances
   - Redis pub/sub for cross-instance notification delivery

3. **Reliability**
   - 99.9% uptime for notification service
   - Automatic failover to backup systems
   - Comprehensive error logging and monitoring

## Technical Implementation

### Architecture

- **Frontend:** Svelte 5 with WebSocket client
- **Backend:** Node.js with ws library
- **Database:** PostgreSQL with notifications table
- **Cache:** Redis for pub/sub messaging

### Database Schema

\`\`\`sql
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id),
  type VARCHAR(20) NOT NULL,
  title VARCHAR(255) NOT NULL,
  message TEXT,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP
);

CREATE INDEX idx_notifications_user_created ON notifications(user_id, created_at DESC);
\`\`\`

### API Endpoints

- \`GET /api/notifications\` - Fetch user notifications
- \`PUT /api/notifications/:id/read\` - Mark as read
- \`PUT /api/notifications/read-all\` - Mark all as read
- \`DELETE /api/notifications/:id\` - Delete notification

## Acceptance Criteria

- [ ] WebSocket connection established on login
- [ ] Unread count badge displays accurate count
- [ ] Notifications persist for 30 days
- [ ] Auto-cleanup of expired notifications
- [ ] Graceful degradation to polling if WebSocket fails
- [ ] Support 10k concurrent connections
`,
		frontmatterFormat: 'yaml',
	});

	function handleRewrite() {
		if (!feedbackText.trim()) return;

		isRewriting = true;

		// Simulate AI rewrite - in production this calls LLM service
		setTimeout(() => {
			draftContent = draftContent + '\n\n---\n\n*Revised based on feedback: ' + feedbackText + '*';
			isRewriting = false;
			feedbackText = '';
			showFeedback = false;
		}, 2000);
	}

	function handleApprove() {
		isApproving = true;

		// Simulate approval and save
		setTimeout(() => {
			if (currentSpec) {
				specsStore.updateStatus(currentSpec.metadata.id, 'approved');
				workflow.updateDraftContent(draftContent);
			}
			workflow.approveDraft();
			isApproving = false;
		}, 1000);
	}

	function handleBack() {
		navigation.previousStep();
	}

	function toggleFeedback() {
		showFeedback = !showFeedback;
	}
</script>

<div class="draft-view min-h-screen bg-bg-primary">
	<!-- Header -->
	<div class="flex-between mb-6">
		<div>
			<h1 class="mb-2">Draft Specification</h1>
			<p class="text-text-secondary">Review and refine the AI-generated specification</p>
		</div>
		<div class="flex items-center gap-3">
			<Badge variant="status" color="zinc">Draft</Badge>
			<ProgressRing progress={75} size={40} strokeWidth={4} />
		</div>
	</div>

	<!-- Main Content Grid -->
	<div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
		<!-- Specification Content -->
		<div class="lg:col-span-2">
			<Card class="min-h-[600px]">
				<div class="card-header flex-between mb-4">
					<div>
						<h2 class="text-xl font-semibold mb-1">{currentSpec?.metadata.title}</h2>
						<p class="text-sm text-text-muted">Generated using {currentSpec?.metadata.provider}</p>
					</div>
					<div class="flex gap-2">
						<Button variant="ghost" size="sm" onclick={toggleFeedback}>
							{showFeedback ? 'Hide Feedback' : 'Provide Feedback'}
						</Button>
					</div>
				</div>

				<!-- Feedback Section -->
				{#if showFeedback}
					<div class="feedback-section mb-6 p-4 bg-glass-100 rounded-lg border border-glass">
						<label class="label mb-2">Feedback for Revision</label>
						<TextArea
							value={feedbackText}
							placeholder="E.g., Make it more concise, add more technical details, focus on security..."
							rows={3}
						/>
						<div class="flex justify-end mt-3">
							<Button variant="primary" onclick={handleRewrite} loading={isRewriting}>
								Rewrite Specification
							</Button>
						</div>
					</div>
				{/if}

				<!-- Markdown Content Display -->
				<div class="markdown-content p-4 bg-glass-50 rounded-lg font-mono text-sm max-h-[500px] overflow-y-auto">
					{#if draftContent}
						{#each draftContent.split('\n') as line, i}
							<p class="mb-2">{line}</p>
						{/each}
					{:else}
						<p class="text-text-muted italic">No content loaded</p>
					{/if}
				</div>
			</Card>
		</div>

		<!-- Actions Sidebar -->
		<div class="lg:col-span-1">
			<div class="flex-col gap-4 sticky top-24">
				<!-- Status Card -->
				<Card>
					<h3 class="text-lg font-semibold mb-4">Specification Status</h3>
					<div class="flex-col gap-3">
						<div class="flex justify-between items-center">
							<span class="text-text-secondary">Status</span>
							<Badge variant="status" color="zinc">Draft</Badge>
						</div>
						<div class="flex justify-between items-center">
							<span class="text-text-secondary">Created</span>
							<span class="text-sm">{new Date(currentSpec?.metadata.createdAt ?? Date.now()).toLocaleDateString()}</span>
						</div>
						<div class="flex justify-between items-center">
							<span class="text-text-secondary">Provider</span>
							<span class="text-sm">{currentSpec?.metadata.provider ?? 'Not set'}</span>
						</div>
						<div class="flex justify-between items-center">
							<span class="text-text-secondary">Option</span>
							<span class="text-sm truncate max-w-[150px]">{currentSpec?.metadata.selectedOption ?? 'Not selected'}</span>
						</div>
					</div>
				</Card>

				<!-- Acceptance Criteria -->
				<Card>
					<h3 class="text-lg font-semibold mb-4">Acceptance Criteria</h3>
					<ul class="space-y-2">
						{#each currentSpec?.metadata.acceptanceCriteria ?? [] as criterion}
							<li class="criteria-item text-sm">
								<span class="text-primary-400 mr-2">✓</span>
								{criterion}
							</li>
						{/each}
					</ul>
				</Card>

				<!-- Action Buttons -->
				<div class="flex-col gap-3">
					<Button
						variant="success"
						class="w-full"
						onclick={handleApprove}
						loading={isApproving}
						disabled={!draftContent}
					>
						<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
							<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>
						</svg>
						Approve & Continue
					</Button>

					<Button
						variant="ghost"
						class="w-full"
						onclick={handleBack}
						disabled={isApproving || isRewriting}
					>
						<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
							<polyline points="15 18 9 12 15 6"/>
						</svg>
						Back to Options
					</Button>
				</div>

				<!-- Info Card -->
				<Card class="bg-glass-50">
					<div class="flex items-start gap-3">
						<div class="text-primary-400">
							<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
								<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>
							</svg>
						</div>
						<div class="text-sm text-text-secondary">
							<p class="mb-2">Your specification will be saved automatically. You can request rewrites with feedback before approving.</p>
							<p>Once approved, you'll proceed to task breakdown.</p>
						</div>
					</div>
				</Card>
			</div>
		</div>
	</div>
</div>
