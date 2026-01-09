# SpecFlow Manager - PRD Quick Reference

**Version:** 1.0  
**Date:** January 9, 2026  
**Last Updated:** January 9, 2026

---

## Executive Summary

SpecFlow Manager is a spec-driven development web application with 10 phased PRDs. The development follows a **UI-first, incremental integration** approach:

1. **Phase 1 (Weeks 1-3):** Build complete UI foundation
2. **Phase 2 (Weeks 4-6):** Integrate OpenCode Build Agent (MVP)
3. **Phase 3 (Weeks 7-15):** Add remaining agents, Git integration, and production features

**Critical Path:** PRD 1 → PRD 2 → Remaining PRDs

---

## PRD Overview Table

| PRD | Name | Status | Priority | Duration | Dependencies |
|-----|------|--------|----------|----------|--------------|
| 1 | Complete UI Implementation | 📋 Ready | P0 | 14 days | None |
| 2 | OpenCode Build Agent Integration | 📋 Ready | P0 | 12 days | PRD 1 |
| 3 | OpenSpec Integration | ⏸️ Pending | P1 | 10 days | PRD 1, 2 |
| 4 | Interview Agent Integration | ⏸️ Pending | P1 | 10 days | PRD 1, 3 |
| 5 | Test Agent Integration | ⏸️ Pending | P1 | 8 days | PRD 2 |
| 6 | Refactor Agent Integration | ⏸️ Pending | P2 | 10 days | PRD 2 |
| 7 | Git Integration | ⏸️ Pending | P1 | 8 days | PRD 2 |
| 8 | Real-time Updates & Monitoring | ⏸️ Pending | P2 | 6 days | PRD 2, 3 |
| 9 | Error Handling & Recovery | ⏸️ Pending | P1 | 7 days | All PRDs |
| 10 | Production Features | ⏸️ Pending | P2 | 10 days | All PRDs |

**Legend:** 📋 = Ready for Development, ⏸️ = Pending, P0 = Critical, P1 = High, P2 = Medium

---

## Phase Breakdown

### Phase 1: Foundation (Weeks 1-3)

**PRD 1: Complete UI Implementation**
- **Goal:** Build full UI with no backend integration
- **Key Components:**
  - 7-stage Kanban board (DRAFT, TODO, IN PROGRESS, TESTING, REVIEW, DONE, CLOSED)
  - 8 UI components (Header, KanbanBoard, TaskCard, DetailsDrawer, CreateCardModal, ConnectionStatus, ErrorPopup, ReviewerInterface)
  - Svelte stores for state management
  - Mock data layer
- **Success:** All UI components interactive, task lifecycle simulatable
- **Deliverables:** Complete SvelteKit application, component library, state management

### Phase 2: MVP Integration (Weeks 4-6)

**PRD 2: OpenCode Build Agent Integration**
- **Goal:** Enable TODO → IN PROGRESS → TESTING workflow with AI
- **Key Components:**
  - OpenCode service (health check, session management, SSE)
  - Build coordinator (session management, progress monitoring)
  - Connection monitor (health checks, reconnection)
  - State management integration
- **Success:** User can start build, monitor progress, handle errors
- **Deliverables:** OpenCode service, Build coordinator, real-time updates

### Phase 3: Spec Management (Weeks 7-8)

**PRD 3: OpenSpec Integration**
- **Goal:** Integrate spec management through UI
- **Key Components:**
  - OpenSpec service (create, validate, apply, archive changes)
  - Proposal generation
  - Spec synchronization
- **Success:** Users can create/validate/apply spec changes
- **Deliverables:** OpenSpec service, proposal workflows

### Phase 4: Agent Integration (Weeks 9-11)

**PRD 4: Interview Agent Integration**
- **Goal:** AI-powered requirement gathering in DRAFT stage
- **Key Components:** Interview coordinator, question generation, PRD creation
- **Success:** Interview flows generate accurate PRDs

**PRD 5: Test Agent Integration**
- **Goal:** Automated testing in TESTING stage
- **Key Components:** Test coordinator, test execution, validation
- **Success:** Tests run automatically, results reported clearly

**PRD 6: Refactor Agent Integration**
- **Goal:** Code refactoring and optimization
- **Key Components:** Refactor coordinator, code analysis
- **Success:** Refactoring preserves functionality, improves quality

### Phase 5: Integration & Polish (Weeks 12-13)

**PRD 7: Git Integration**
- **Goal:** Pull request workflow integration
- **Key Components:** Git service, branch/PR creation, merge workflow
- **Success:** Git operations automated, diffs viewable

**PRD 8: Real-time Updates & Monitoring**
- **Goal:** Enhanced real-time capabilities
- **Key Components:** Real-time updates service, notifications, multi-user awareness
- **Success:** Updates propagate instantly, system is monitorable

### Phase 6: Production Readiness (Weeks 14-15)

**PRD 9: Error Handling & Recovery**
- **Goal:** Comprehensive error handling
- **Key Components:** Error categorization, retry mechanisms, recovery workflows
- **Success:** All errors caught, recovery succeeds >80%

**PRD 10: Production Features**
- **Goal:** Production deployment capabilities
- **Key Components:** Authentication, multi-user support, audit logging, monitoring
- **Success:** System is production-ready, performant, secure

---

## Implementation Order & Dependencies

```
Week 1-3:  PRD 1 (UI) ──────────────────┐
                                       │
Week 4-6:  PRD 2 (Build Agent) ───────┼─┐
                                       │ │
Week 7-8:  PRD 3 (OpenSpec) ──────────┼─┼─┐
                    │                  │ │ │
Week 9-10: PRD 4 (Interview Agent) ────┼─┼─┼─┐
                    │                  │ │ │ │
Week 11:   PRD 5 (Test Agent) ─────────┼─┼─┼─┼─┐
                    │                  │ │ │ │ │
Week 12:   PRD 6 (Refactor Agent) ─────┼─┼─┼─┼─┼─┐
                    │                  │ │ │ │ │ │
Week 13:   PRD 7 (Git Integration) ────┼─┼─┼─┼─┼─┼─┐
                    │                  │ │ │ │ │ │ │
Week 14:   PRD 8 (Real-time Updates) ──┼─┼─┼─┼─┼─┼─┼─┐
                    │                  │ │ │ │ │ │ │ │
Week 15:   PRD 9 (Error Handling) ─────┼─┼─┼─┼─┼─┼─┼─┼─┐
                    │                  │ │ │ │ │ │ │ │ │
           PRD 10 (Production Features) ┼─┼─┼─┼─┼─┼─┼─┼─┼─┘
                    │                  │ │ │ │ │ │ │ │
                    └──────────────────┴─┴─┴─┴─┴─┴─┴─┘
                         Completion Gates
```

**Critical Path:** PRD 1 → PRD 2 → Any order for remaining PRDs

---

## Kanban Workflow Quick Reference

| Stage | Agent | Purpose | Transitions | Key Actions |
|-------|-------|---------|-------------|-------------|
| DRAFT | Interview Agent | Interview and PRD creation | → TODO | Conduct interview, generate PRD |
| TODO | None (waiting) | Ready for development | → IN PROGRESS | Review PRD, click "Start" |
| IN PROGRESS | Build Agent | Active development | → TESTING, ← TODO | Implement code, write tests |
| TESTING | Test Agent | Automated testing | → REVIEW, → IN PROGRESS | Run tests, validate criteria |
| REVIEW | Human (user) | Human review and approval | → DONE, → TESTING, → IN PROGRESS | Review changes, approve/reject |
| DONE | Human (user) | Ready for merge | → CLOSED | Merge PR, archive change |
| CLOSED | None | Completed and deployed | (terminal) | No actions, archive only |

---

## Technology Stack Summary

### Frontend
- **Framework:** SvelteKit with Svelte 5 runes
- **Language:** TypeScript 5.x
- **Styling:** Tailwind CSS 3.x
- **State Management:** Svelte stores (writable, derived)
- **HTTP:** Native fetch API
- **Real-time:** Server-Sent Events (SSE)

### Backend Services
- **OpenCode:** AI agent orchestration (http://localhost:11434)
- **OpenSpec:** Spec management CLI
- **Git:** Version control operations

### Development Tools
- **Bundler:** Vite
- **Linting:** ESLint
- **Formatting:** Prettier
- **Type Checking:** TypeScript

---

## Key Success Metrics

### Phase 1 (UI) - PRD 1
- [ ] All 7 stages implemented
- [ ] All 8 components interactive
- [ ] Task lifecycle simulatable
- [ ] Responsive on all devices
- [ ] WCAG AA compliant
- [ ] Load time < 2 seconds

### Phase 2 (MVP) - PRD 2
- [ ] Build success rate > 90%
- [ ] Progress update latency < 200ms
- [ ] Error recovery > 80%
- [ ] Connection uptime > 95%
- [ ] User can complete full workflow

### Phase 3 (Full Integration)
- [ ] All 4 agents functional (Interview, Build, Test, Refactor)
- [ ] Git integration seamless
- [ ] OpenSpec operations automated
- [ ] Real-time updates working
- [ ] Production deployment ready

---

## Component Quick Reference

### Core UI Components (PRD 1)

| Component | Purpose | Key Props | File Location |
|-----------|---------|-----------|---------------|
| Header | App header with search | `title`, `logo` | `src/lib/components/Header.svelte` |
| KanbanBoard | Main workflow display | `stages`, `tasks`, `onTaskMove` | `src/lib/components/KanbanBoard.svelte` |
| TaskCard | Individual task display | `task`, `onDragStart`, `onClick` | `src/lib/components/TaskCard.svelte` |
| DetailsDrawer | Task detail view | `task`, `isOpen`, `onClose` | `src/lib/components/DetailsDrawer.svelte` |
| CreateCardModal | New task creation | `isOpen`, `onClose`, `onSubmit` | `src/lib/components/CreateCardModal.svelte` |
| ConnectionStatus | Server connection indicator | `status`, `serverUrl` | `src/lib/components/ConnectionStatus.svelte` |
| ErrorPopup | Error notification | `errors`, `onDismiss` | `src/lib/components/ErrorPopup.svelte` |
| ReviewerInterface | Code review interface | `task`, `onChange` | `src/lib/components/ReviewerInterface.svelte` |

### Service Classes

| Service | Purpose | Key Methods | File Location |
|---------|---------|-------------|---------------|
| OpenCodeService | OpenCode API integration | `checkHealth()`, `createSession()`, `sendMessage()`, `subscribeToEvents()` | `src/lib/services/opencode.ts` |
| OpenSpecService | OpenSpec CLI integration | `createChange()`, `validateChange()`, `applyChange()`, `archiveChange()` | `src/lib/services/openspec.ts` |
| GitService | Git operations | `createBranch()`, `commit()`, `push()`, `createPullRequest()` | `src/lib/services/git.ts` |
| BuildCoordinator | Build agent orchestration | `startDevelopment()`, `monitorProgress()`, `cancelBuild()` | `src/lib/coordinators/build.ts` |
| InterviewCoordinator | Interview agent orchestration | `startInterview()`, `submitAnswer()`, `generateQuestions()` | `src/lib/coordinators/interview.ts` |

### State Stores

| Store | Purpose | Key State | File Location |
|-------|---------|-----------|---------------|
| `tasks` | Task management | `TaskCard[]`, `currentTask` | `src/lib/stores/tasks.ts` |
| `connection` | OpenCode connection | `connected`, `lastCheck`, `serverUrl` | `src/lib/stores/connection.ts` |
| `ui` | UI state | `isLoading`, `drawerOpen`, `modalOpen` | `src/lib/stores/ui.ts` |
| `build` | Build sessions | `activeSessions`, `selectedSession` | `src/lib/stores/build.ts` |
| `openspec` | Spec changes | `changes`, `currentChange` | `src/lib/stores/openspec.ts` |

---

## API Endpoint Quick Reference

### OpenCode Server (PRD 2)
```
GET    /api/health
POST   /api/sessions
POST   /api/sessions/:sessionId/messages
SSE    /api/sessions/:sessionId/events
POST   /api/sessions/:sessionId/cancel
```

### OpenSpec CLI (PRD 3)
```bash
openspec proposal --title "Feature" --type feature
openspec validate <change-id>
openspec apply <change-id>
openspec archive <change-id>
openspec list
```

### Git Operations (PRD 7)
```bash
git checkout -b <branch>
git commit -m "message"
git push origin <branch>
gh pr create --title "Title" --body "Body"
git merge <branch>
```

---

## Risk Management Summary

| Risk | Likelihood | Impact | Mitigation | Phase |
|------|------------|--------|------------|-------|
| OpenCode server instability | High | High | Robust error handling, reconnection logic | PRD 2 |
| SSE connection issues | Medium | High | Automatic reconnection, fallback polling | PRD 2 |
| Scope creep | High | High | Strict scope definition, phase gates | All |
| Agent coordination complexity | Medium | High | Incremental integration, testing | PRD 4-6 |
| UI state synchronization | Medium | Medium | Centralized state management | PRD 1 |
| Git operation failures | Medium | Medium | Error handling, manual override | PRD 7 |
| Performance degradation | Low | High | Performance monitoring, optimization | PRD 10 |

---

## Timeline Summary

| Week | PRD | Focus | Deliverable |
|------|-----|-------|-------------|
| 1-3 | PRD 1 | UI Foundation | Complete interactive UI |
| 4-6 | PRD 2 | Build Agent MVP | TODO → IN PROGRESS → TESTING workflow |
| 7-8 | PRD 3 | OpenSpec Integration | Spec management through UI |
| 9-10 | PRD 4 | Interview Agent | DRAFT stage automation |
| 11 | PRD 5 | Test Agent | TESTING stage automation |
| 12 | PRD 6 | Refactor Agent | Code refactoring |
| 12 | PRD 7 | Git Integration | PR workflow automation |
| 13 | PRD 8 | Real-time Updates | Enhanced monitoring |
| 14 | PRD 9 | Error Handling | Comprehensive error recovery |
| 15 | PRD 10 | Production | Deployment ready |

**Total Project Duration:** 15 weeks (75 working days)

---

## Quick Start Guide

### For Developers

**Starting PRD 1 (UI Implementation):**
```bash
# Create project
npm create svelte@latest specflow-manager-ui
cd specflow-manager-ui

# Install dependencies
npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Start development
npm run dev
```

**Starting PRD 2 (OpenCode Integration):**
```bash
# Ensure OpenCode server is running
# Open terminal 1: Start OpenCode
opencode serve

# Open terminal 2: Start app
cd specflow-manager-ui
npm run dev
```

**Starting PRD 3 (OpenSpec Integration):**
```bash
# Ensure OpenSpec CLI is installed
npm install -g openspec-cli

# Initialize OpenSpec in project
cd specflow-manager-ui
openspec init
```

### Common Tasks

**Creating a new component:**
```bash
# Create component file
touch src/lib/components/MyComponent.svelte

# Follow component pattern:
# - Props interface
# - Svelte 5 runes ($state, $derived)
# - Event handlers
# - Tailwind styling
```

**Adding a new store:**
```bash
# Create store file
touch src/lib/stores/myStore.ts

# Follow store pattern:
# - writable store
# - CRUD operations
# - Derived stores for computed values
```

**Adding a new service:**
```bash
# Create service file
touch src/lib/services/myService.ts

# Follow service pattern:
# - Singleton class
# - Async methods
# - Error handling
# - Type definitions
```

---

## Glossary

| Term | Definition |
|------|------------|
| **PRD** | Product Requirements Document - Detailed specification for a development phase |
| **OpenCode** | AI agent orchestration server (http://localhost:11434) |
| **OpenSpec** | Specification management CLI tool for spec-driven development |
| **Agent** | AI-powered component (Interview, Build, Test, Refactor) that performs specific tasks |
| **Coordinator** | Logic layer that manages agent interactions and workflows |
| **SSE** | Server-Sent Events - Protocol for real-time server-to-client updates |
| **Kanban** | Visual workflow management system with stages |
| **Stage** | Column in Kanban board representing workflow state |
| **Handoff** | Transferring task control from human to AI agent |
| **MVP** | Minimum Viable Product - Smallest feature set that provides value |
| **Runes** | Svelte 5 reactivity primitives ($state, $derived, $effect) |
| **Store** | Svelte reactive state container (writable, readable, derived) |

---

## File Structure Overview

```
specflow.dev/
├── prds/                          # Product Requirements Documents
│   ├── 01-ui-implementation/     # Phase 1: UI Foundation
│   ├── 02-opencode-build-integration/  # Phase 2: Build Agent MVP
│   ├── 03-openspec-integration/   # Phase 3: Spec Management
│   ├── 04-interview-agent/        # Phase 4: Interview Agent
│   ├── 05-test-agent/             # Phase 4: Test Agent
│   ├── 06-refactor-agent/         # Phase 4: Refactor Agent
│   ├── 07-git-integration/        # Phase 5: Git Integration
│   ├── 08-realtime-updates/       # Phase 5: Real-time Updates
│   ├── 09-error-handling/         # Phase 6: Error Handling
│   ├── 10-production-features/    # Phase 6: Production Features
│   ├── README.md                  # PRD index and roadmap
│   └── QUICK_REFERENCE.md         # This file
└── specs/
    └── design-document.md         # Complete system design
```

---

## Contact & Support

### Project Information
- **Project:** SpecFlow Manager
- **Status:** In Development (Phase 1)
- **Current PRD:** PRD 1 - Complete UI Implementation
- **Next PRD:** PRD 2 - OpenCode Build Agent Integration

### Documentation
- **Design Document:** `specs/design-document.md`
- **PRD Index:** `prds/README.md`
- **This Reference:** `prds/QUICK_REFERENCE.md`

### Getting Help
- Review the specific PRD for detailed requirements
- Check the design document for architecture details
- Refer to component documentation for implementation guidance

---

**End of Quick Reference**

*Last Updated: January 9, 2026*