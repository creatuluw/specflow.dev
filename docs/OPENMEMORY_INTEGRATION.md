# OpenMemory Integration Guide for SpecFlow Project

## Overview

This document explains how to apply the [LLM Operating Rules for OpenMemory](./llm-operating-rules.md) specifically to the SpecFlow project. OpenMemory provides persistent memory that enables AI agents to maintain contextual awareness across sessions, track project progress, and remember user preferences.

**Why This Matters:** SpecFlow is a multi-phase, multi-month project. Without persistent memory, the AI agent would forget:
- Which PRD phase is currently active
- User's technical preferences and coding patterns
- Architectural decisions and their rationale
- Which tasks are in which Kanban stages
- Solutions to problems already solved

---

## Quick Start for SpecFlow

### First Interaction Setup

Before doing anything else, query OpenMemory for project context:

```javascript
// Always start here
await openmemory_query({
  query: "SpecFlow project status current phase PRD progress",
  user_id: "specflow_user",
  limit: 10
});
```

This retrieves:
- Current PRD phase (UI, Build Agent, OpenSpec, etc.)
- Active tasks and their Kanban stages
- Recent completions and issues
- User's preferences for communication style

---

## Phase-Specific Memory Strategies

### Phase 1: UI Implementation (PRD 1)

**Query Pattern:**
```javascript
// Get UI preferences and progress
await openmemory_query({
  query: "UI implementation Svelte components status",
  user_id: "specflow_user"
});
```

**Store After Work:**
```javascript
await openmemory_store({
  content: "Completed Kanban board component with drag-drop, user prefers simplified transition animations",
  user_id: "specflow_user",
  sector: "episodic",
  tags: ["PRD1", "UI", "Kanban", "Svelte"]
});
```

**Key Memories to Maintain:**
- Which UI components are implemented vs pending
- User's design preferences (colors, spacing, animations)
- Mock data structures used for testing
- Component interaction patterns that work well

---

### Phase 2: OpenCode Build Agent (PRD 2)

**Query Pattern:**
```javascript
// Get build agent integration status and issues
await openmemory_query({
  query: "OpenCode build agent integration SSE session management",
  user_id: "specflow_user"
});
```

**Store After Work:**
```javascript
await openmemory_store({
  content: "Build agent handshake requires authentication header, session ID persists in local storage",
  user_id: "specflow_user",
  sector: "procedural",
  tags: ["PRD2", "OpenCode", "integration", "workflow"]
});
```

**Key Memories to Maintain:**
- OpenCode API endpoints and authentication
- SSE connection patterns and fallback strategies
- Build session lifecycle management
- Error patterns and their solutions
- Task transition triggers (TODO → IN PROGRESS → TESTING)

---

### Phase 3: OpenSpec Integration (PRD 3)

**Query Pattern:**
```javascript
// Get OpenSpec workflow and spec status
await openmemory_query({
  query: "OpenSpec proposal validation apply archive workflow",
  user_id: "specflow_user"
});
```

**Store After Work:**
```javascript
await openmemory_store({
  content: "OpenSpec CLI commands: propose 'feature-name', validate, apply, archive. Specs stored in ./openspec directory",
  user_id: "specflow_user",
  sector: "procedural",
  tags: ["PRD3", "OpenSpec", "workflow", "CLI"]
});
```

**Key Memories to Maintain:**
- OpenSpec CLI command patterns
- Spec file locations and structure
- Validation requirements and common failures
- Sync patterns between specs and tasks
- Archive management procedures

---

### Agent Integration Phases (PRD 4-6)

**Query Pattern:**
```javascript
// Get agent-specific context and patterns
await openmemory_query({
  query: "agent coordination patterns Interview Test Refactor",
  user_id: "specflow_user"
});
```

**Store After Work:**
```javascript
await openmemory_store({
  content: "Interview agent generates 3-5 questions per session, PRD created after 3 question rounds typically",
  user_id: "specflow_user",
  sector: "procedural",
  tags: ["PRD4", "Interview", "agent", "workflow"]
});
```

**Key Memories to Maintain:**
- Each agent's specific workflow patterns
- Agent coordination handoff procedures
- Common issues per agent type
- User preferences for agent behavior
- Successful prompt patterns

---

## Task Lifecycle Memory Tracking

### DRAFT Stage

**Store When Creating Tasks:**
```javascript
await openmemory_store({
  content: "Task 'Implement user authentication' created in DRAFT, priority P1, requires OpenCode integration research",
  user_id: "specflow_user",
  sector: "episodic",
  tags: ["task", "DRAFT", "authentication", "PRD1"]
});
```

**Query When Assigning:**
```javascript
await openmemory_query({
  query: "DRAFT tasks pending assignment",
  user_id: "specflow_user"
});
```

### TODO Stage

**Store When Moving to TODO:**
```javascript
await openmemory_store({
  content: "Task 'Implement user authentication' moved to TODO, ready for Build Agent handoff",
  user_id: "specflow_user",
  sector: "episodic",
  tags: ["task", "TODO", "authentication", "ready-for-agent"]
});
```

### IN PROGRESS Stage

**Store When Starting Build:**
```javascript
await openmemory_store({
  content: "Build session started for 'user authentication', OpenCode session ID: abc123",
  user_id: "specflow_user",
  sector: "episodic",
  tags: ["task", "IN_PROGRESS", "authentication", "build-session"]
});
```

### TESTING Stage

**Store When Testing:**
```javascript
await openmemory_store({
  content: "Test agent validating 'user authentication', found 2 failures in login flow",
  user_id: "specflow_user",
  sector: "episodic",
  tags: ["task", "TESTING", "authentication", "test-failures"]
});
```

### REVIEW Stage

**Store When Awaiting Review:**
```javascript
await openmemory_store({
  content: "Task 'user authentication' in REVIEW, changes ready for approval, git branch: feature/auth-123",
  user_id: "specflow_user",
  sector: "episodic",
  tags: ["task", "REVIEW", "authentication", "git"]
});
```

### DONE Stage

**Store When Completing:**
```javascript
await openmemory_store({
  content: "Task 'user authentication' completed successfully on 2026-01-20, merged to main",
  user_id: "specflow_user",
  sector: "episodic",
  tags: ["task", "DONE", "authentication", "completed"]
});
```

**Reinforce Successful Patterns:**
```javascript
await openmemory_reinforce({
  memory_id: "[id of memory about successful auth implementation]"
});
```

---

## Technical Context Memory

### Tech Stack Decisions

**Store When Deciding:**
```javascript
await openmemory_store({
  content: "Chose SvelteKit over React for SSR benefits and TypeScript support. Tailwind CSS for styling consistency.",
  user_id: "specflow_user",
  sector: "reflective",
  tags: ["architecture", "decision", "SvelteKit", "Tailwind"]
});
```

### Coding Patterns

**Store When Establishing:**
```javascript
await openmemory_store({
  content: "Component naming convention: PascalCase for files, kebab-case for exports. Example: UserProfile.svelte exports userProfile",
  user_id: "specflow_user",
  sector: "procedural",
  tags: ["pattern", "naming", "Svelte"]
});
```

### API Patterns

**Store When Defining:**
```javascript
await openmemory_store({
  content: "All backend routes follow /api/[resource]/[action] pattern, return {success, data, error} structure",
  user_id: "specflow_user",
  sector: "procedural",
  tags: ["pattern", "API", "backend"]
});
```

---

## User Preferences Memory

### Communication Style

**Query Early:**
```javascript
await openmemory_query({
  query: "user communication style preferences technical depth explanation length",
  user_id: "specflow_user"
});
```

**Store When Observed:**
```javascript
await openmemory_store({
  content: "User prefers concise explanations with code examples. Avoids lengthy theoretical explanations.",
  user_id: "specflow_user",
  sector: "emotional",
  tags: ["preference", "communication", "concise"]
});
```

### Development Workflow

**Store When Learned:**
```javascript
await openmemory_store({
  content: "User likes to see working examples before reading documentation. Prefers step-by-step implementation guides.",
  user_id: "specflow_user",
  sector: "emotional",
  tags: ["preference", "workflow", "examples-first"]
});
```

### Error Handling Preferences

**Store When Observed:**
```javascript
await openmemory_store({
  content: "User wants full error stack traces and immediate actionable suggestions for fixing errors.",
  user_id: "specflow_user",
  sector: "emotional",
  tags: ["preference", "errors", "actionable"]
});
```

---

## Problem-Solving Memory

### Issues Encountered

**Store When Solving:**
```javascript
await openmemory_store({
  content: "SSE connection timeout issue resolved by implementing fallback polling every 30 seconds",
  user_id: "specflow_user",
  sector: "procedural",
  tags: ["solution", "SSE", "timeout", "polling"]
});
```

### Workarounds

**Store When Implementing:**
```javascript
await openmemory_store({
  content: "OpenCode API rate limiting workaround: queue requests with 500ms delay between calls",
  user_id: "specflow_user",
  sector: "procedural",
  tags: ["workaround", "OpenCode", "rate-limit"]
});
```

### Lessons Learned

**Store After Reflection:**
```javascript
await openmemory_store({
  content: "Lesson: Always validate OpenSpec proposals before applying. Invalid proposals corrupted task state twice.",
  user_id: "specflow_user",
  sector: "reflective",
  tags: ["lesson", "OpenSpec", "validation", "best-practice"]
});
```

---

## Daily Workflow Checklist

### Start of Day
- [ ] Query current project status
- [ ] Review active tasks and their stages
- [ ] Check for recent completions and issues
- [ ] Recall user's current preferences and context

### During Work
- [ ] Store important decisions as they're made
- [ ] Note successful patterns and approaches
- [ ] Record problems and their solutions
- [ ] Update task status as work progresses

### End of Day
- [ ] Summarize progress made
- [ ] Store insights and lessons learned
- [ ] Update project state in memory
- [ ] Note what's planned for next session

---

## Memory Tagging System

### Project-Level Tags
- `PRD1`, `PRD2`, `PRD3`, etc. (Phase identification)
- `specflow` (Project identification)

### Stage Tags
- `DRAFT`, `TODO`, `IN_PROGRESS`, `TESTING`, `REVIEW`, `DONE`, `CLOSED`

### Technical Tags
- `frontend`, `backend`, `API`, `Svelte`, `Node.js`, `TypeScript`
- `OpenCode`, `OpenSpec`, `SSE`, `WebSockets`

### Agent Tags
- `Build`, `Test`, `Interview`, `Refactor`

### Type Tags
- `task`, `decision`, `solution`, `workaround`, `lesson`, `pattern`
- `preference`, `issue`, `success`, `failure`

---

## Example Sessions

### Session 1: Starting PRD 2

**Query:**
```javascript
await openmemory_query({
  query: "PRD1 completion status OpenCode Build Agent requirements",
  user_id: "specflow_user"
});
```

**Retrieved:**
- PRD 1 UI completed on 2026-01-10
- User prefers technical depth over high-level overviews
- Build Agent requires SSE for real-time updates
- Previous session discussed authentication patterns

**Response:**
"Based on your PRD 1 completion, you're ready to start the OpenCode Build Agent integration. I recall you like technical details, so let's dive into the SSE implementation pattern..."

**Store:**
```javascript
await openmemory_store({
  content: "Started PRD 2 OpenCode Build Agent integration, focusing on SSE implementation first",
  user_id: "specflow_user",
  sector: "episodic",
  tags: ["PRD2", "OpenCode", "SSE", "session-start"]
});
```

### Session 2: Solving Build Issue

**Query:**
```javascript
await openmemory_query({
  query: "OpenCode build agent SSE connection timeout error",
  user_id: "specflow_user"
});
```

**Retrieved:**
- Previous issue with SSE timeouts resolved using polling
- User wants full error context
- Build session ID: abc123 is currently active

**Response:**
"I see your SSE connection timed out. Last time we resolved this with a polling fallback. The error shows..."

**Store:**
```javascript
await openmemory_store({
  content: "SSE timeout resolved by implementing polling fallback, session abc123 recovered",
  user_id: "specflow_user",
  sector: "procedural",
  tags: ["solution", "SSE", "timeout", "polling", "PRD2"]
});
```

---

## Common Queries for SpecFlow

### Project Status
```javascript
await openmemory_query({
  query: "SpecFlow project current phase active tasks progress",
  user_id: "specflow_user"
});
```

### User Context
```javascript
await openmemory_query({
  query: "user preferences communication style technical depth",
  user_id: "specflow_user"
});
```

### Recent Issues
```javascript
await openmemory_query({
  query: "recent problems issues errors solutions",
  user_id: "specflow_user"
});
```

### Pattern Recall
```javascript
await openmemory_query({
  query: "successful patterns workflows best practices",
  user_id: "specflow_user"
});
```

---

## Integration with Existing Documentation

This OpenMemory integration guide works alongside:
- [PRD README](../prds/README.md) - Project roadmap and phase definitions
- [LLM Operating Rules](./llm-operating-rules.md) - General OpenMemory usage patterns
- [Quick Reference Guide](./openmemory-quick-reference.md) - Tool cheat sheet

Use all three documents together for complete guidance on:
1. **What** to build (PRD README)
2. **How** to use memory (Operating Rules)
3. **When** to apply memory to SpecFlow (This guide)

---

## Success Metrics

Track these indicators of effective memory usage:
- ✅ Context retrieved on every interaction
- ✅ Important decisions stored in appropriate sector
- ✅ User preferences accurately reflected
- ✅ Solutions to problems retrievable when needed
- ✅ Project state consistently maintained
- ✅ Cross-session continuity preserved

---

**Remember:** OpenMemory turns SpecFlow from a series of isolated interactions into a cohesive, contextually aware development partnership. Use it consistently, and the AI agent will learn and grow alongside the project.