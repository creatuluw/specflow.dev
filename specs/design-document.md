# SpecFlow Manager - Design Document

**Version:** 1.0  
**Date:** January 9, 2026  
**Status:** Draft

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [System Overview](#system-overview)
3. [Architecture](#architecture)
4. [Workflow and Stages](#workflow-and-stages)
5. [OpenSpec Integration](#openspec-integration)
6. [OpenCode Integration](#opencode-integration)
7. [Agent Definitions](#agent-definitions)
8. [Data Models](#data-models)
9. [API Endpoints](#api-endpoints)
10. [UI/UX Design](#uiux-design)
11. [Technical Implementation](#technical-implementation)
12. [Best Practices](#best-practices)
13. [Security Considerations](#security-considerations)
14. [Deployment Strategy](#deployment-strategy)
15. [Future Enhancements](#future-enhancements)

---

## Executive Summary

SpecFlow Manager is a spec-driven development web application that manages AI-powered development workflows using OpenSpec and OpenCode. The application provides a visual interface for creating, tracking, and reviewing development tasks through a Kanban board, with seamless integration to OpenCode's AI agents and OpenSpec's specification management.

**Key Benefits:**
- Streamlined spec-driven development workflow
- Real-time monitoring of AI agent progress
- Progressive disclosure for code reviews
- Seamless Git integration with pull requests
- Multi-agent coordination (Interview, Build, Test, Refactor)

---

## System Overview

### Purpose

SpecFlow Manager bridges the gap between human intent and AI implementation by:
1. Capturing requirements through guided interviews
2. Creating structured specifications using OpenSpec
3. Managing development tasks across multiple stages
4. Coordinating AI agents through OpenCode
5. Providing visibility into progress and outcomes

### Target Users

- **Developers:** Managing spec-driven development workflows
- **Technical Leads:** Overseeing multiple concurrent tasks
- **Reviewers:** Approving and reviewing implementation changes
- **Product Owners:** Tracking feature progress and specifications

### Scope

The application manages the complete lifecycle of development work:
- Feature specification and planning
- Bug reporting and fixing
- Code refactoring initiatives
- Automated testing and validation
- Pull request creation and review

---

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     SpecFlow Manager                         │
│                    (SvelteKit + Node.js)                     │
└─────────────────────────┬───────────────────────────────────┘
                          │
          ┌───────────────┼───────────────┐
          │               │               │
          ▼               ▼               ▼
    ┌──────────┐   ┌──────────┐   ┌──────────┐
    │ OpenCode │   │ OpenSpec │   │   Git    │
    │  Server  │   │    CLI   │   │  Repo    │
    └──────────┘   └──────────┘   └──────────┘
```

### Technology Stack

**Frontend:**
- **Framework:** SvelteKit with Svelte 5 runes
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Svelte stores (writable, derived)
- **HTTP Client:** Native fetch API
- **Real-time:** Server-Sent Events (SSE)

**Backend:**
- **Runtime:** Node.js
- **API:** Custom endpoints for OpenCode/OpenSpec integration
- **Process Management:** Child processes for CLI execution
- **File System:** Native fs module for spec management

**Storage:**
- **Specifications:** OpenSpec files in `openspec/` directory
- **Progress Tracking:** `prd.json` for spec-level tracking
- **Project Config:** `opencode.json` for agent configurations
- **Git:** Version control for all specs and code

### System Components

1. **Web Application (SvelteKit)**
   - UI components and pages
   - State management
   - API client
   - SSE event handling

2. **OpenCode Integration Layer**
   - Server connection management
   - Session creation and monitoring
   - Agent coordination
   - Progress tracking

3. **OpenSpec Integration Layer**
   - Change proposal creation
   - Specification validation
   - Archive management
   - PRD synchronization

4. **Git Integration Layer**
   - Branch management
   - Pull request creation
   - Merge operations
   - Diff generation

---

## Workflow and Stages

### Kanban Board Workflow

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│  DRAFT   │───▶│   TODO   │───▶│IN PROGRESS│───▶│ TESTING  │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
     │              │              │              │
     │              │              │              ▼
     │              │              │        ┌──────────┐
     │              │              │        │  REVIEW  │
     │              │              │        └──────────┘
     │              │              │              │
     │              │              │              ▼
     │              │              │        ┌──────────┐
     │              │              │        │   DONE   │
     │              │              │        └──────────┘
     │              │              │              │
     │              │              │              ▼
     │              │              │        ┌──────────┐
     └──────────────┴──────────────┴────────▶│  CLOSED  │
                                              └──────────┘
```

### Stage Definitions

#### 1. DRAFT
- **Purpose:** Interview and PRD creation
- **Actions:** Conduct interview, generate PRD, create OpenSpec change
- **Agent:** Interview Agent
- **Transitions:** Move to TODO when approved

#### 2. TODO
- **Purpose:** Ready for development
- **Actions:** Review PRD, approve for development
- **Agent:** None (waiting state)
- **Transitions:** Move to IN PROGRESS when "Start" clicked

#### 3. IN PROGRESS
- **Purpose:** Active development by AI agent
- **Actions:** Implement tasks, write code, update specs
- **Agent:** Build Agent
- **Transitions:** Move to TESTING when development complete

#### 4. TESTING
- **Purpose:** Automated testing and validation
- **Actions:** Run tests, validate acceptance criteria
- **Agent:** Test Agent
- **Transitions:** Move to REVIEW when tests pass, back to IN PROGRESS if fail

#### 5. REVIEW
- **Purpose:** Human review and approval
- **Actions:** Review changes, approve PR, request changes
- **Agent:** Human user
- **Transitions:** Move to DONE when approved, back to TESTING if changes needed

#### 6. DONE
- **Purpose:** Ready for merge
- **Actions:** Merge PR, archive OpenSpec change
- **Agent:** Human user (with automation)
- **Transitions:** Move to CLOSED when merged

#### 7. CLOSED
- **Purpose:** Completed and deployed
- **Actions:** No actions, archive only
- **Agent:** None
- **Transitions:** None (terminal state)

---

## OpenSpec Integration

### Directory Structure

```
openspec/
├── specs/                    # Current source of truth
│   ├── auth/
│   │   └── spec.md
│   ├── profile/
│   │   └── spec.md
│   └── checkout/
│       └── spec.md
├── changes/                  # Proposed changes
│   ├── add-remember-me/
│   │   ├── proposal.md
│   │   ├── tasks.md
│   │   ├── design.md
│   │   └── specs/
│   │       └── auth/
│   │           └── spec.md
│   └── fix-bug-123/
│       ├── proposal.md
│       ├── tasks.md
│       └── specs/
│           └── payment/
│               └── spec.md
├── archive/                  # Completed changes
│   └── add-2fa/
│       ├── proposal.md
│       ├── tasks.md
│       └── specs/
│           └── auth/
│               └── spec.md
├── project.md                # Project context
└── prd.json                  # Progress tracking
```

### OpenSpec Commands

#### Proposal Creation
```bash
openspec proposal --title "Add feature" --type feature
```

#### Change Application
```bash
openspec apply <change-id>
```

#### Archive Management
```bash
openspec archive <change-id> --yes
```

#### Validation
```bash
openspec validate <change-id>
```

#### Listing
```bash
openspec list              # List active changes
openspec show <change-id>  # Show change details
```

### Spec Format

#### proposal.md
```markdown
# Add Remember Me Checkbox

## Purpose
Allow users to stay logged in for extended sessions.

## Change Summary
Add a "Remember me" checkbox on the login form that extends session duration to 30 days.

## Affected Specs
- openspec/specs/auth/spec.md
```

#### tasks.md
```markdown
## 1. Backend Implementation
- [ ] 1.1 Add remember me flag to user sessions
- [ ] 1.2 Implement 30-day session token
- [ ] 1.3 Update session validation logic

## 2. Frontend Implementation
- [ ] 2.1 Add checkbox to login form
- [ ] 2.2 Implement checkbox state management
- [ ] 2.3 Update session token storage

## 3. Testing
- [ ] 3.1 Unit tests for session logic
- [ ] 3.2 Integration tests for login flow
- [ ] 3.3 E2E tests for remember me flow
```

#### spec.md (Delta)
```markdown
# Delta for Auth

## ADDED Requirements
### Requirement: Extended Session Support
The system SHALL support extended session duration via "Remember me" option.

#### Scenario: Extended session
- GIVEN user checks "Remember me" at login
- WHEN 30 days have passed
- THEN invalidate the session token
- AND clear persistent cookie
```

### Integration Points

1. **Creation:** When user completes interview, create OpenSpec change
2. **Validation:** Validate spec format before moving to TODO
3. **Application:** Build agent applies changes during development
4. **Archive:** Archive change after PR merge
5. **Tracking:** Update prd.json after each stage transition

---

## OpenCode Integration

### Server Architecture

```
┌─────────────────────────────────────────────────────────┐
│                 OpenCode Server                          │
│                 (HTTP + SSE)                             │
└─────────────────────────┬───────────────────────────────┘
                          │
          ┌───────────────┼───────────────┐
          │               │               │
          ▼               ▼               ▼
    ┌──────────┐   ┌──────────┐   ┌──────────┐
    │ Session 1│   │ Session 2│   │ Session N│
    │ (Build)  │   │ (Test)   │   │ (Refactor)│
    └──────────┘   └──────────┘   └──────────┘
```

### Server Startup

```typescript
// Auto-start on app launch
async function startOpenCodeServer(): Promise<void> {
  const server = spawn('opencode', ['serve', '--port', '4096', '--hostname', '127.0.0.1'], {
    env: { ...process.env, OPENCODE_AUTO_SHARE: 'true' }
  });
  
  server.stdout.on('data', (data) => {
    log(`OpenCode: ${data}`);
  });
  
  server.stderr.on('data', (data) => {
    logError(`OpenCode Error: ${data}`);
    showPopup({
      title: 'OpenCode Server Error',
      message: data.toString(),
      actions: [{ label: 'Restart Server', action: restartServer }]
    });
  });
}
```

### Session Management

#### Create Session
```typescript
async function createSession(taskId: string, agent: string): Promise<string> {
  const response = await fetch('http://localhost:4096/session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: `Task: ${taskId}`,
      parentID: null
    })
  });
  
  const session = await response.json();
  return session.id;
}
```

#### Send Message to Agent
```typescript
async function sendMessage(sessionId: string, message: string): Promise<void> {
  const response = await fetch(`http://localhost:4096/session/${sessionId}/message`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      agent: 'build',
      parts: [{ type: 'text', text: message }]
    })
  });
}
```

#### Monitor Progress (SSE)
```typescript
function monitorSession(sessionId: string, callback: (event: any) => void): EventSource {
  const eventSource = new EventSource(`http://localhost:4096/event`);
  
  eventSource.onmessage = (event) => {
    const data = JSON.parse(event.data);
    if (data.sessionId === sessionId) {
      callback(data);
    }
  };
  
  return eventSource;
}
```

### Health Monitoring

```typescript
async function checkServerHealth(): Promise<boolean> {
  try {
    const response = await fetch('http://localhost:4096/global/health');
    const health = await response.json();
    return health.healthy;
  } catch {
    return false;
  }
}
```

### Error Handling

```typescript
function handleOpenCodeError(error: Error, taskId: string): void {
  // Update task with error indicator
  updateTaskStatus(taskId, 'error');
  
  // Show popup with error details
  showPopup({
    title: 'OpenCode Error',
    message: error.message,
    actions: [
      { label: 'Retry', action: () => retryTask(taskId) },
      { label: 'Restart Server', action: restartServer },
      { label: 'View Logs', action: () => showLogs(taskId) }
    ]
  });
}
```

### Concurrent Task Management

- **Maximum Parallel Tasks:** 30
- **Session Pooling:** Reuse idle sessions
- **Resource Limits:** Monitor CPU/memory usage
- **Queue Management:** Queue tasks when limit reached

---

## Agent Definitions

### Agent Configuration Structure

```json
{
  "$schema": "https://opencode.ai/config.json",
  "agent": {
    "interview": {
      "description": "Conducts interviews for feature specifications",
      "mode": "primary",
      "model": "anthropic/claude-sonnet-4-20250514",
      "temperature": 0.7,
      "prompt": "{file:./agents/interview.md}",
      "tools": {
        "read": true,
        "write": true,
        "bash": false
      }
    },
    "build": {
      "description": "Implements development tasks",
      "mode": "primary",
      "model": "anthropic/claude-sonnet-4-20250514",
      "temperature": 0.3,
      "prompt": "{file:./agents/build.md}",
      "tools": {
        "read": true,
        "write": true,
        "edit": true,
        "bash": true,
        "grep": true,
        "glob": true
      },
      "permission": {
        "edit": "allow",
        "bash": "ask",
        "webfetch": "allow"
      }
    },
    "test": {
      "description": "Validates implementation against acceptance criteria",
      "mode": "primary",
      "model": "anthropic/claude-haiku-4-20250514",
      "temperature": 0.1,
      "prompt": "{file:./agents/test.md}",
      "tools": {
        "read": true,
        "bash": true,
        "grep": true
      },
      "permission": {
        "edit": "deny",
        "bash": "allow"
      }
    },
    "refactor": {
      "description": "Analyzes and refactors existing code",
      "mode": "primary",
      "model": "anthropic/claude-sonnet-4-20250514",
      "temperature": 0.3,
      "prompt": "{file:./agents/refactor.md}",
      "tools": {
        "read": true,
        "write": true,
        "edit": true,
        "bash": true,
        "grep": true,
        "glob": true
      }
    }
  }
}
```

### 1. Interview Agent

**Purpose:** Conduct guided interviews to gather requirements and create PRDs

**Skills:**
- Requirement elicitation
- Question generation
- Clarification handling
- Spec structure knowledge

**Commands:**
- `/interview-start` - Begin interview process
- `/interview-next` - Ask next question
- `/interview-complete` - Finalize interview

**Prompt Outline:**
```
You are the Interview Agent. Your role is to gather requirements from the user through a structured interview process.

Process:
1. Start by understanding the change type (feature/bug/refactor)
2. Ask relevant questions based on type
3. Clarify ambiguities
4. Create OpenSpec proposal with gathered information
5. Generate initial tasks.md with breakdown
6. Update prd.json with new spec entry

Guidelines:
- Be concise but thorough
- Ask one question at a time
- Validate responses before proceeding
- Use best practices for spec structure
```

### 2. Build Agent

**Purpose:** Implement development tasks based on PRD and specs

**Skills:**
- Code generation
- File modification
- Testing setup
- Documentation writing

**Commands:**
- `/build-start` - Begin implementation
- `/build-task` - Work on specific task
- `/build-complete` - Mark development complete

**Prompt Outline:**
```
You are the Build Agent. Your role is to implement the development tasks specified in the OpenSpec change.

Process:
1. Read the OpenSpec change (proposal.md, tasks.md, spec deltas)
2. Analyze existing codebase for context
3. Implement tasks in order
4. Write tests for implementation
5. Update documentation
6. Commit changes to feature branch
7. Create pull request
8. Hand off to Test Agent

Guidelines:
- Follow code style from AGENTS.md
- Write clean, maintainable code
- Include error handling
- Update relevant specs
- Test thoroughly before PR
```

### 3. Test Agent

**Purpose:** Validate implementation against acceptance criteria

**Skills:**
- Test execution
- Criteria validation
- Bug detection
- Report generation

**Commands:**
- `/test-start` - Begin testing
- `/test-validate` - Validate against criteria
- `/test-complete` - Mark testing complete

**Prompt Outline:**
```
You are the Test Agent. Your role is to validate that the implementation meets all acceptance criteria.

Process:
1. Read the OpenSpec change and acceptance criteria
2. Run all tests (unit, integration, E2E)
3. Validate each criterion
4. Generate test report
5. If all pass: move to REVIEW
6. If any fail: report failures, move back to IN PROGRESS

Validation:
- Check all requirements are met
- Verify behavior matches spec
- Test edge cases
- Ensure no regressions
```

### 4. Refactor Agent

**Purpose:** Analyze and refactor existing code for improvements

**Skills:**
- Code analysis
- Refactoring strategies
- Best practices
- Impact assessment

**Commands:**
- `/refactor-analyze` - Analyze code for opportunities
- `/refactor-plan` - Create refactor plan
- `/refactor-implement` - Execute refactor

**Prompt Outline:**
```
You are the Refactor Agent. Your role is to analyze existing code and suggest/implement improvements.

Process:
1. Analyze existing implementation
2. Identify improvement opportunities
3. Assess impact and risk
4. Create refactor plan
5. Implement changes
6. Ensure no behavior changes
7. Update tests
8. Hand off to Test Agent

Refactoring Types:
- Code style consistency
- Performance improvements
- Maintainability enhancements
- Bug fixes
- Architecture improvements
```

---

## Data Models

### Task Card

```typescript
interface TaskCard {
  id: string;                    // Unique identifier
  title: string;                 // Card title
  description: string;           // Short description (truncated)
  spec: string;                  // Associated spec/feature
  type: 'feature' | 'bug' | 'refactor' | 'other';
  status: 'draft' | 'todo' | 'in_progress' | 'testing' | 'review' | 'done' | 'closed';
  agent?: string;                // Currently assigned agent
  sessionId?: string;            // OpenCode session ID
  changeId?: string;             // OpenSpec change ID
  prId?: number;                 // GitHub PR number
  branch?: string;               // Git branch name
  createdAt: Date;
  updatedAt: Date;
  error?: ErrorInfo;             // Error information if applicable
  progress?: ProgressInfo;       // Task progress details
}

interface ErrorInfo {
  message: string;
  code?: string;
  timestamp: Date;
  retryable: boolean;
}

interface ProgressInfo {
  currentStage: string;
  currentTask?: string;
  tasksCompleted: number;
  tasksTotal: number;
  percentage: number;
}
```

### PRD.json

```typescript
interface PRD {
  version: string;
  lastUpdated: Date;
  specs: SpecProgress[];
}

interface SpecProgress {
  id: string;
  title: string;
  description: string;
  type: 'feature' | 'bug' | 'refactor';
  status: 'draft' | 'active' | 'testing' | 'review' | 'done' | 'closed';
  changeId: string;
  tasks: TaskProgress[];
  acceptanceCriteria: AcceptanceCriteria[];
  createdAt: Date;
  completedAt?: Date;
}

interface TaskProgress {
  id: string;
  title: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  sessionId?: string;
  startedAt?: Date;
  completedAt?: Date;
}

interface AcceptanceCriteria {
  id: string;
  description: string;
  status: 'pending' | 'passed' | 'failed';
  testResults?: TestResult;
}

interface TestResult {
  passed: boolean;
  output: string;
  timestamp: Date;
}
```

### OpenSpec Change

```typescript
interface OpenSpecChange {
  id: string;
  proposal: Proposal;
  tasks: Task[];
  specs: SpecDelta[];
  design?: Design;
}

interface Proposal {
  title: string;
  purpose: string;
  changeSummary: string;
  affectedSpecs: string[];
}

interface Task {
  id: string;
  title: string;
  status: 'pending' | 'in_progress' | 'completed';
  subtasks: Subtask[];
}

interface Subtask {
  id: string;
  title: string;
  status: 'pending' | 'completed';
}

interface SpecDelta {
  specPath: string;
  addedRequirements: Requirement[];
  modifiedRequirements: Requirement[];
  removedRequirements: Requirement[];
}

interface Requirement {
  id: string;
  title: string;
  text: string;
  scenarios: Scenario[];
}

interface Scenario {
  given: string;
  when: string;
  then: string[];
}

interface Design {
  architecture: string;
  technicalDecisions: TechnicalDecision[];
  risks: Risk[];
}

interface TechnicalDecision {
  id: string;
  title: string;
  rationale: string;
  alternatives: string[];
  decision: string;
}

interface Risk {
  id: string;
  description: string;
  mitigation: string;
}
```

---

## API Endpoints

### OpenCode Server Integration

#### Server Health
```
GET /api/opencode/health
Response: { healthy: boolean, version: string }
```

#### Session Management
```
POST /api/opencode/session
Body: { title: string, parentID?: string }
Response: { id: string, title: string, createdAt: Date }

GET /api/opencode/session/:id
Response: SessionDetails

GET /api/opencode/session/:id/status
Response: SessionStatus

DELETE /api/opencode/session/:id
Response: boolean
```

#### Messages
```
POST /api/opencode/session/:id/message
Body: { agent: string, parts: MessagePart[] }
Response: { info: Message, parts: Part[] }

GET /api/opencode/session/:id/message?limit=N
Response: Message[]
```

#### Commands
```
POST /api/opencode/session/:id/command
Body: { command: string, arguments: object }
Response: Message
```

### OpenSpec Integration

#### Change Management
```
POST /api/openspec/changes
Body: { type: string, title: string, description: string }
Response: { changeId: string, path: string }

GET /api/openspec/changes
Response: Change[]

GET /api/openspec/changes/:id
Response: OpenSpecChange

POST /api/openspec/changes/:id/validate
Response: { valid: boolean, errors: string[] }

POST /api/openspec/changes/:id/apply
Response: { success: boolean, branch: string }

POST /api/openspec/changes/:id/archive
Response: { success: boolean }
```

#### PRD Management
```
GET /api/prd
Response: PRD

POST /api/prd/specs/:id/status
Body: { status: string }
Response: SpecProgress

POST /api/prd/specs/:id/tasks/:taskId
Body: { status: string, sessionId?: string }
Response: TaskProgress
```

### Task Management

#### Kanban Board
```
GET /api/tasks?status=draft&spec=auth
Response: TaskCard[]

POST /api/tasks
Body: { type: string, initialData: object }
Response: TaskCard

PATCH /api/tasks/:id
Body: Partial<TaskCard>
Response: TaskCard

DELETE /api/tasks/:id
Response: boolean
```

#### Task Actions
```
POST /api/tasks/:id/approve
Response: TaskCard

POST /api/tasks/:id/start
Body: { agent: string }
Response: TaskCard

POST /api/tasks/:id/retry
Response: TaskCard

POST /api/tasks/:id/merge
Response: TaskCard
```

### Git Integration

#### Pull Requests
```
POST /api/git/pr
Body: { changeId: string, title: string, description: string }
Response: { prId: number, url: string }

GET /api/git/pr/:id
Response: PullRequest

POST /api/git/pr/:id/merge
Body: { method: 'merge' | 'squash' | 'rebase' }
Response: { success: boolean, sha: string }
```

#### Branches
```
GET /api/git/branches
Response: Branch[]

POST /api/git/branches
Body: { name: string, from: string }
Response: Branch
```

---

## UI/UX Design

### Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│ Header: Logo | Search | Filter | Connection Status      │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌───────┐ │
│  │ DRAFT  │ │  TODO  │ │IN PROG │ │TESTING │ │REVIEW│ │
│  └────────┘ └────────┘ └────────┘ └────────┘ └───────┘ │
│                                                         │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌───────┐ │
│  │  DONE  │ │ CLOSED │                                     │
│  └────────┘ └────────┘                                      │
│                                                         │
│  [+] Create New Card                                   │
└─────────────────────────────────────────────────────────┘
```

### Components

#### 1. Header Component
```typescript
interface HeaderProps {
  connectionStatus: 'connected' | 'disconnected' | 'error';
  searchQuery: string;
  filters: FilterOptions;
  onCreateCard: () => void;
}

// Features:
// - Connection status indicator (green/red/yellow)
// - Search bar with auto-suggest
// - Filter dropdown (by type, status, spec)
// - "Create New Card" button (+)
```

#### 2. Kanban Board Component
```typescript
interface KanbanBoardProps {
  columns: Column[];
  tasks: TaskCard[];
  onTaskMove: (taskId: string, toStatus: string) => void;
  onTaskClick: (taskId: string) => void;
}

// Features:
// - Horizontal scrolling for 7 columns
// - Drag and drop support
// - Task count per column
// - Visual indicators for status
```

#### 3. Task Card Component
```typescript
interface TaskCardProps {
  task: TaskCard;
  onClick: () => void;
}

// Features:
// - Title (truncated if long)
// - Short description (2 lines max)
// - Spec badge (colored by type)
// - Error indicator (if applicable)
// - Progress bar (if in progress)
// - Hover effects
```

#### 4. Details Drawer Component
```typescript
interface DetailsDrawerProps {
  task: TaskCard;
  isOpen: boolean;
  onClose: () => void;
  onApprove: () => void;
  onStart: () => void;
  onMerge: () => void;
}

// Features:
// - Progressive disclosure tabs
// - Tab 1: Overview (proposal, specs)
// - Tab 2: Tasks (task list, progress)
// - Tab 3: Implementation (code changes)
// - Tab 4: Testing (test results, criteria)
// - Tab 5: PR (pull request details)
// - Action buttons based on status
```

#### 5. Create Card Modal
```typescript
interface CreateCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTypeSelect: (type: CardType) => void;
}

// Features:
// - Type selection (Feature, Bug, Refactor, Other)
// - Initial form based on type
// - Interview flow for features
// - Error message input for bugs
// - Target spec selection for refactors
```

#### 6. Reviewer Interface (Progressive Disclosure)
```typescript
interface ReviewerInterfaceProps {
  taskId: string;
  prId: number;
}

// Level 1 - Overview:
// - Feature title and description
// - Spec reference with link
// - Overall test badge (✅/⚠️/❌)
// - Quick stats (stories, files, lines)
// - Action buttons (Approve/Request Changes)

// Level 2 - Feature Breakdown:
// - Story cards with expand/collapse
// - Story descriptions and status
// - Test result indicators

// Level 3 - Story Details:
// - Acceptance criteria checklist
// - Before/after behavior comparison
// - Test results summary

// Level 4 - Implementation:
// - Component cards organized by logic
// - What it does now
// - Why it changed
// - Which requirement it satisfies
// - Targeted code diff

// Level 5 - Technical Deep Dive:
// - Full git diff
// - Complete test logs
// - Auto-generated change narrative
// - Links to related specs/PRDs
```

#### 7. Connection Status Component
```typescript
interface ConnectionStatusProps {
  status: 'connected' | 'disconnected' | 'error';
  error?: string;
  onRetry: () => void;
}

// Features:
// - Green dot for connected
// - Red dot for disconnected
// - Yellow dot with error icon for errors
// - Click to see details
// - Auto-retry on disconnect
```

#### 8. Error Popup Component
```typescript
interface ErrorPopupProps {
  title: string;
  message: string;
  actions: ErrorAction[];
  isOpen: boolean;
  onClose: () => void;
}

// Features:
// - Dismissible popup
// - Action buttons (Retry, Restart, View Logs)
// - Error details expansion
// - Copy error to clipboard
```

### State Management

```typescript
// Global stores using Svelte 5 runes

// Connection status
const connectionStatus = writable<ConnectionStatus>('disconnected');

// Tasks
const tasks = writable<TaskCard[]>([]);

// Current task (for drawer)
const currentTask = writable<TaskCard | null>(null);

// Filters
const filters = writable<FilterOptions>({
  type: null,
  status: null,
  spec: null,
  search: ''
});

// Loading states
const isLoading = writable<boolean>(false);

// Error states
const errors = writable<ErrorInfo[]>([]);
```

---

## Technical Implementation

### Project Structure

```
specflow-manager/
├── src/
│   ├── lib/
│   │   ├── components/          # Svelte components
│   │   │   ├── kanban/
│   │   │   │   ├── Board.svelte
│   │   │   │   ├── Column.svelte
│   │   │   │   └── TaskCard.svelte
│   │   │   ├── drawer/
│   │   │   │   ├── DetailsDrawer.svelte
│   │   │   │   ├── OverviewTab.svelte
│   │   │   │   ├── TasksTab.svelte
│   │   │   │   ├── ImplementationTab.svelte
│   │   │   │   └── TestingTab.svelte
│   │   │   ├── modals/
│   │   │   │   ├── CreateCardModal.svelte
│   │   │   │   └── ErrorPopup.svelte
│   │   │   ├── shared/
│   │   │   │   ├── Header.svelte
│   │   │   │   ├── ConnectionStatus.svelte
│   │   │   │   └── ReviewerInterface.svelte
│   │   ├── stores/
│   │   │   ├── tasks.ts
│   │   │   ├── connection.ts
│   │   │   ├── filters.ts
│   │   │   └── errors.ts
│   │   ├── services/
│   │   │   ├── opencode.ts      # OpenCode API client
│   │   │   ├── openspec.ts      # OpenSpec API client
│   │   │   ├── git.ts           # Git operations
│   │   │   └── prd.ts           # PRD management
│   │   ├── utils/
│   │   │   ├── formatting.ts
│   │   │   ├── validation.ts
│   │   │   └── errors.ts
│   │   ├── types/
│   │   │   ├── task.ts
│   │   │   ├── opencode.ts
│   │   │   ├── openspec.ts
│   │   │   └── prd.ts
│   │   └── agents/
│   │       ├── interview.ts
│   │       ├── build.ts
│   │       ├── test.ts
│   │       └── refactor.ts
│   ├── routes/
│   │   ├── +layout.svelte       # Root layout
│   │   ├── +page.svelte         # Kanban board (home)
│   │   ├── tasks/
│   │   │   ├── [id]/
│   │   │   │   └── +page.svelte # Task details page
│   │   │   └── +page.server.ts  # Task API endpoints
│   │   ├── api/
│   │   │   ├── opencode/
│   │   │   │   ├── +server.ts
│   │   │   │   └── session/
│   │   │   │       └── [id]/
│   │   │   │           └── +server.ts
│   │   │   ├── openspec/
│   │   │   │   ├── +server.ts
│   │   │   │   └── changes/
│   │   │   │       ├── +server.ts
│   │   │   │       └── [id]/
│   │   │   │           └── +server.ts
│   │   │   └── git/
│   │   │       ├── +server.ts
│   │   │       └── pr/
│   │   │           └── +server.ts
│   │   └── prd/
│   │       └── +server.ts
│   ├── app.css                 # Global styles
│   ├── app.html                # HTML template
│   └── app.d.ts                # TypeScript declarations
├── docs/
│   ├── interview-transcript.md
│   └── design-document.md
├── static/
│   └── icons/                  # SVG icons
├── openspec/                   # OpenSpec directory
│   ├── specs/
│   ├── changes/
│   ├── archive/
│   ├── project.md
│   └── prd.json
├── opencode.json              # OpenCode agent config
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── svelte.config.js
└── vite.config.ts
```

### Key Implementation Files

#### opencode.ts (Service)
```typescript
class OpenCodeService {
  private baseUrl = 'http://localhost:4096';
  private eventSource: EventSource | null = null;

  async checkHealth(): Promise<boolean> {
    const response = await fetch(`${this.baseUrl}/global/health`);
    const health = await response.json();
    return health.healthy;
  }

  async createSession(title: string): Promise<string> {
    const response = await fetch(`${this.baseUrl}/session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });
    const session = await response.json();
    return session.id;
  }

  async sendMessage(
    sessionId: string,
    agent: string,
    message: string
  ): Promise<void> {
    await fetch(`${this.baseUrl}/session/${sessionId}/message`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        agent,
        parts: [{ type: 'text', text: message }]
      })
    });
  }

  subscribeToEvents(callback: (event: any) => void): void {
    this.eventSource = new EventSource(`${this.baseUrl}/event`);
    this.eventSource.onmessage = (event) => {
      callback(JSON.parse(event.data));
    };
  }

  unsubscribe(): void {
    if (this.eventSource) {
      this.eventSource.close();
      this.eventSource = null;
    }
  }
}

export const opencodeService = new OpenCodeService();
```

#### openspec.ts (Service)
```typescript
class OpenSpecService {
  private basePath = './openspec';

  async createChange(
    type: 'feature' | 'bug' | 'refactor',
    title: string,
    description: string
  ): Promise<string> {
    const changeId = this.generateChangeId(title);
    const changePath = `${this.basePath}/changes/${changeId}`;

    // Create change directory structure
    await this.createDirectory(changePath);
    await this.createDirectory(`${changePath}/specs`);

    // Create proposal.md
    await this.writeFile(
      `${changePath}/proposal.md`,
      this.generateProposal(type, title, description)
    );

    // Create empty tasks.md
    await this.writeFile(
      `${changePath}/tasks.md`,
      '# Tasks\n\n## Tasks will be added during planning\n'
    );

    return changeId;
  }

  async validateChange(changeId: string): Promise<boolean> {
    // Validate OpenSpec change format
    const changePath = `${this.basePath}/changes/${changeId}`;
    const proposal = await this.readFile(`${changePath}/proposal.md`);
    const tasks = await this.readFile(`${changePath}/tasks.md`);

    // Validation logic
    return this.isValidProposal(proposal) && this.isValidTasks(tasks);
  }

  async archiveChange(changeId: string): Promise<void> {
    const sourcePath = `${this.basePath}/changes/${changeId}`;
    const targetPath = `${this.basePath}/archive/${changeId}`;

    // Move to archive
    await this.moveDirectory(sourcePath, targetPath);

    // Merge spec deltas into main specs
    await this.mergeSpecDeltas(targetPath);
  }

  private generateChangeId(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

  private generateProposal(
    type: string,
    title: string,
    description: string
  ): string {
    return `# ${title}

## Purpose
${description}

## Type
${type}

## Affected Specs
<!-- To be filled during interview -->
`;
  }
}

export const openspecService = new OpenSpecService();
```

#### git.ts (Service)
```typescript
class GitService {
  async createBranch(branchName: string, from: string = 'main'): Promise<void> {
    await this.exec(`git checkout -b ${branchName} ${from}`);
  }

  async commit(message: string): Promise<string> {
    await this.exec('git add .');
    const result = await this.exec(`git commit -m "${message}"`);
    return result.stdout;
  }

  async push(branch: string): Promise<void> {
    await this.exec(`git push -u origin ${branch}`);
  }

  async createPullRequest(
    title: string,
    description: string,
    base: string = 'main'
  ): Promise<number> {
    // Using GitHub CLI
    const result = await this.exec(
      `gh pr create --title "${title}" --body "${description}" --base ${base}`
    );
    const prIdMatch = result.stdout.match(/#(\d+)/);
    return prIdMatch ? parseInt(prIdMatch[1]) : 0;
  }

  async mergePullRequest(prId: number, method: string = 'squash'): Promise<string> {
    const result = await this.exec(`gh pr merge ${prId} --${method}`);
    return result.stdout;
  }

  async getDiff(ref: string): Promise<string> {
    const result = await this.exec(`git diff ${ref}`);
    return result.stdout;
  }

  private async exec(command: string): Promise<{ stdout: string; stderr: string }> {
    const { exec } = require('child_process');
    return new Promise((resolve, reject) => {
      exec(command, (error: Error | null, stdout: string, stderr: string) => {
        if (error) reject(error);
        resolve({ stdout, stderr });
      });
    });
  }
}

export const gitService = new GitService();
```

### Agent Coordinators

#### Interview Coordinator
```typescript
class InterviewCoordinator {
  private questions: InterviewQuestion[] = [];
  private answers: Record<string, string> = {};
  private currentQuestionIndex = 0;

  async startInterview(type: CardType): Promise<InterviewQuestion> {
    this.questions = await this.generateQuestions(type);
    this.answers = {};
    this.currentQuestionIndex = 0;

    return this.questions[0];
  }

  async submitAnswer(answer: string): Promise<InterviewQuestion | null> {
    const currentQuestion = this.questions[this.currentQuestionIndex];
    this.answers[currentQuestion.id] = answer;

    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
      return this.questions[this.currentQuestionIndex];
    }

    // Interview complete, create PRD
    await this.createPRD();
    return null;
  }

  private async generateQuestions(type: CardType): Promise<InterviewQuestion[]> {
    // Generate questions based on type and existing specs
    // This would use AI to generate relevant questions
    return [];
  }

  private async createPRD(): Promise<void> {
    // Create OpenSpec change with gathered information
    // Generate tasks.md with breakdown
    // Update prd.json
  }
}

interface InterviewQuestion {
  id: string;
  text: string;
  type: 'text' | 'choice' | 'multi-choice';
  options?: string[];
  required: boolean;
}
```

#### Build Coordinator
```typescript
class BuildCoordinator {
  async startDevelopment(taskId: string, changeId: string): Promise<string> {
    // Create OpenCode session
    const sessionId = await opencodeService.createSession(`Build: ${taskId}`);

    // Load PRD and specs
    const prd = await this.loadPRD(changeId);
    const specs = await this.loadSpecs(changeId);

    // Send development prompt to Build agent
    const prompt = this.buildDevelopmentPrompt(prd, specs);
    await opencodeService.sendMessage(sessionId, 'build', prompt);

    // Monitor progress
    this.monitorProgress(sessionId, taskId);

    return sessionId;
  }

  private buildDevelopmentPrompt(prd: PRD, specs: Spec[]): string {
    return `Implement the following PRD:

${JSON.stringify(prd, null, 2)}

Specs:
${specs.map(s => s.content).join('\n\n')}

Please:
1. Analyze the existing codebase
2. Implement tasks in order
3. Write tests for each implementation
4. Update documentation
5. When complete, hand off to Test Agent
`;
  }

  private monitorProgress(sessionId: string, taskId: string): void {
    opencodeService.subscribeToEvents(async (event) => {
      if (event.sessionId === sessionId) {
        // Update task progress
        await this.updateProgress(taskId, event);

        // Check if development is complete
        if (event.type === 'session_complete') {
          await this.handoffToTest(taskId);
        }
      }
    });
  }

  private async handoffToTest(taskId: string): Promise<void> {
    // Update task status to TESTING
    await this.updateTaskStatus(taskId, 'testing');

    // Notify Test Agent
    await testAgent.startTesting(taskId);
  }
}
```

### Real-time Updates

```typescript
// Using Server-Sent Events for real-time updates

class RealTimeUpdates {
  private eventSource: EventSource | null = null;
  private subscribers: Map<string, Set<(data: any) => void>> = new Map();

  connect(): void {
    this.eventSource = new EventSource('/api/events');

    this.eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      this.notifySubscribers(data.type, data);
    };

    this.eventSource.onerror = (error) => {
      console.error('SSE Error:', error);
      this.reconnect();
    };
  }

  subscribe(eventType: string, callback: (data: any) => void): () => void {
    if (!this.subscribers.has(eventType)) {
      this.subscribers.set(eventType, new Set());
    }

    this.subscribers.get(eventType)!.add(callback);

    // Return unsubscribe function
    return () => {
      this.subscribers.get(eventType)?.delete(callback);
    };
  }

  private notifySubscribers(eventType: string, data: any): void {
    const subscribers = this.subscribers.get(eventType);
    subscribers?.forEach(callback => callback(data));
  }

  private reconnect(): void {
    setTimeout(() => {
      this.connect();
    }, 5000);
  }

  disconnect(): void {
    this.eventSource?.close();
    this.eventSource = null;
  }
}

export const realTimeUpdates = new RealTimeUpdates();
```

---

## Best Practices

### 1. Git Workflow Best Practices

**Feature Branch Strategy:**
- Create branch from `main`: `feature/change-id`
- Descriptive branch names
- Atomic commits with clear messages
- Pull request for review before merge
- Squash merge to `main` to maintain clean history

**Branch Naming Convention:**
```
feature/add-remember-me
bug/fix-auth-timeout
refactor/optimize-query-performance
```

**Commit Message Format:**
```
type(scope): subject

- feat: new feature
- fix: bug fix
- refactor: code refactoring
- test: adding or updating tests
- docs: documentation changes
```

### 2. OpenSpec Best Practices

**Spec Structure:**
- Keep specs focused and atomic
- One spec per capability/feature
- Use clear, unambiguous language (SHALL/MUST)
- Include realistic scenarios with GIVEN/WHEN/THEN
- Maintain spec deltas separate from source of truth

**Change Management:**
- Validate changes before approval
- Keep change proposals concise
- Link changes to affected specs
- Archive completed changes
- Update prd.json after each stage

### 3. OpenCode Integration Best Practices

**Session Management:**
- One session per task
- Clean up completed sessions
- Monitor session health
- Handle session timeouts gracefully

**Agent Coordination:**
- Clear handoff protocols between agents
- Minimal context passing between sessions
- Progress tracking at task level
- Error handling and recovery

**Resource Management:**
- Limit concurrent sessions (max 30)
- Monitor CPU/memory usage
- Queue tasks when at capacity
- Prioritize critical tasks

### 4. Testing Best Practices

**Acceptance Criteria:**
- Define criteria in spec deltas
- Make criteria measurable and testable
- Link tests to specific criteria
- Generate test reports with pass/fail status

**Test Types:**
- Unit tests for individual functions
- Integration tests for component interactions
- E2E tests for user flows
- Regression tests for existing functionality

**Test Automation:**
- Run tests automatically after build
- Fail fast on test failures
- Generate detailed test reports
- Provide actionable feedback

### 5. Code Review Best Practices

**Progressive Disclosure:**
- Start with high-level overview
- Drill down into details as needed
- Show what changed, not just code
- Link changes to requirements

**Review Checklist:**
- [ ] Requirements met
- [ ] Acceptance criteria passed
- [ ] Code quality
- [ ] Tests added
- [ ] Documentation updated
- [ ] No regressions

### 6. Error Handling Best Practices

**Error Classification:**
- Transient errors (retry)
- Permanent errors (alert user)
- Expected errors (handle gracefully)
- Unexpected errors (log and alert)

**User Communication:**
- Clear error messages
- Actionable next steps
- Context preservation
- Recovery options

**Logging:**
- Structured error logs
- Request/response tracing
- Session correlation
- Performance metrics

---

## Security Considerations

### 1. OpenCode Server Security

- **Network Access:** Bind to localhost only (`127.0.0.1`)
- **CORS:** Configure allowed origins for web UI
- **Authentication:** Implement if needed for multi-user
- **Rate Limiting:** Prevent API abuse

### 2. Git Operations Security

- **Authentication:** Use SSH or personal access tokens
- **Branch Protection:** Protect main branch from direct commits
- **PR Requirements:** Require review before merge
- **Secret Management:** Never commit sensitive data

### 3. OpenSpec File Security

- **Access Control:** Restrict write access to specs
- **Validation:** Validate spec format before applying
- **Backup:** Maintain version history
- **Integrity:** Detect unauthorized changes

### 4. Data Protection

- **Session Isolation:** Separate sessions per task
- **Data Sanitization:** Sanitize user inputs
- **Encryption:** Encrypt sensitive data at rest
- **Audit Logging:** Track all critical operations

---

## Deployment Strategy

### Development Environment

1. **Setup:**
   ```bash
   npm install
   npm run dev
   ```

2. **Configuration:**
   - Copy `.env.example` to `.env`
   - Configure OpenCode server settings
   - Set up Git credentials

3. **Testing:**
   - Run test suite
   - Manual testing of workflows
   - Integration testing

### Production Deployment

#### Option 1: Self-Hosted (Docker)

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["node", "build"]
```

#### Option 2: Cloud Platform (Railway.app/Vercel)

1. Connect repository
2. Configure environment variables
3. Deploy automatically on push
4. Set up monitoring and alerts

#### Option 3: On-Premises

1. Install Node.js 20+
2. Install OpenCode CLI globally
3. Install OpenSpec CLI globally
4. Configure Nginx reverse proxy
5. Set up SSL certificates
6. Configure firewall rules

### Monitoring and Maintenance

- **Health Checks:** Monitor OpenCode server status
- **Performance Metrics:** Track response times, resource usage
- **Error Tracking:** Aggregate and alert on errors
- **Log Aggregation:** Centralize logs for analysis
- **Backup Strategy:** Regular backups of specs and PRD

---

## Future Enhancements

### Short-Term (Next 3 months)

1. **Enhanced Filtering:**
   - Multi-select filters
   - Saved filter presets
   - Advanced search with boolean operators

2. **Collaboration Features:**
   - Multiple user support
   - Comments on tasks
   - @mentions and notifications
   - Task assignment

3. **Analytics Dashboard:**
   - Task completion metrics
   - Agent performance tracking
   - Cycle time analysis
   - Bottleneck identification

### Medium-Term (3-6 months)

1. **Advanced Git Integration:**
   - GitLab and Bitbucket support
   - Custom branch strategies
   - Automated changelog generation
   - Release management

2. **Agent Improvements:**
   - Custom agent configurations per project
   - Agent skill marketplace
   - Multi-agent workflows
   - Agent performance optimization

3. **Enhanced Testing:**
   - Visual regression testing
   - Performance testing
   - Security scanning
   - Accessibility testing

### Long-Term (6-12 months)

1. **Workspace Management:**
   - Multi-project support
   - Project templates
   - Workspace-level analytics
   - Cross-project dependencies

2. **AI Enhancements:**
   - Natural language queries
   - Automated impact analysis
   - Predictive task estimation
   - Smart recommendations

3. **Integrations:**
   - Jira/Linear ticket integration
   - CI/CD pipeline integration
   - Slack/Discord notifications
   - Custom webhooks

---

## Conclusion

SpecFlow Manager provides a comprehensive solution for managing spec-driven development workflows. By integrating OpenSpec for specification management and OpenCode for AI-powered development, it creates a seamless experience that bridges the gap between human intent and machine implementation.

The application's progressive disclosure approach, real-time monitoring, and multi-agent coordination ensure that development work is transparent, reviewable, and efficient. The modular architecture allows for easy extension and customization based on specific project needs.

With this design document as a guide, the implementation team can build a robust, scalable application that transforms how teams approach AI-assisted development.

---

**Document Version:** 1.0  
**Last Updated:** January 9, 2026  
**Next Review:** February 9, 2026