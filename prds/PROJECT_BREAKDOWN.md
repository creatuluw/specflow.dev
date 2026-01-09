# SpecFlow Manager - Project Breakdown

**Version:** 1.0  
**Date:** January 9, 2026  
**Status:** In Development - Phase 1  
**Current Focus:** PRD 1 - Complete UI Implementation

---

## Executive Summary

SpecFlow Manager is a spec-driven development web application that orchestrates AI agents to implement features based on formal specifications. The project follows a **phased development approach** that prioritizes UI-first implementation followed by incremental backend integration.

**Development Philosophy:**
- UI-First: Build complete user interface before integrating backend services
- Incremental Integration: Add backend services one at a time, validating each integration
- MVP Focus: Deliver minimum viable functionality for each phase before expanding
- Agent Foundation: Establish patterns with Build Agent before adding other agents

**Critical Path:** PRD 1 (UI) → PRD 2 (Build Agent) → Remaining PRDs

---

## Project Overview

### What is SpecFlow Manager?

SpecFlow Manager is a web application that:
1. Captures requirements through guided interviews
2. Creates structured specifications using OpenSpec
3. Manages development tasks across 7 Kanban stages
4. Coordinates AI agents through OpenCode
5. Provides visibility into progress and outcomes
6. Automates Git workflows and code reviews

### Target Users

- **Product Owners:** Creating and managing feature specifications
- **Technical Leads:** Overseeing AI-driven development workflows
- **Developers:** Implementing features with AI assistance
- **Reviewers:** Approving and reviewing implementation changes

### Key Benefits

- Streamlined spec-driven development workflow
- Real-time monitoring of AI agent progress
- Progressive disclosure for code reviews
- Seamless Git integration with pull requests
- Multi-agent coordination (Interview, Build, Test, Refactor)

---

## Documentation Structure

```
specflow.dev/
├── PROJECT_BREAKDOWN.md         # This file - Main project overview
├── prds/                        # Product Requirements Documents
│   ├── README.md                # PRD index and detailed roadmap
│   ├── QUICK_REFERENCE.md       # Quick reference for developers
│   ├── 01-ui-implementation/    # Phase 1: UI Foundation
│   │   └── README.md           # Complete PRD with requirements
│   ├── 02-opencode-build-integration/  # Phase 2: Build Agent MVP
│   │   └── README.md           # Complete PRD with requirements
│   ├── 03-openspec-integration/ # Phase 3: Spec Management
│   │   └── README.md           # Complete PRD with requirements
│   ├── 04-interview-agent/      # Phase 4: Interview Agent
│   ├── 05-test-agent/           # Phase 4: Test Agent
│   ├── 06-refactor-agent/       # Phase 4: Refactor Agent
│   ├── 07-git-integration/      # Phase 5: Git Integration
│   ├── 08-realtime-updates/     # Phase 5: Real-time Updates
│   ├── 09-error-handling/       # Phase 6: Error Handling
│   └── 10-production-features/  # Phase 6: Production Features
└── specs/
    └── design-document.md       # Complete system design document
```

---

## Development Phases

### Phase 1: Foundation (Weeks 1-3) 🚀 CURRENT

**PRD 1: Complete UI Implementation**
- **Status:** 📋 Ready for Development
- **Duration:** 14 working days
- **Dependencies:** None

**Goal:** Build complete, interactive UI with no backend integration

**Key Components:**
- 7-stage Kanban board (DRAFT, TODO, IN PROGRESS, TESTING, REVIEW, DONE, CLOSED)
- 8 core UI components
- Svelte stores for state management
- Mock data layer
- Responsive design with Tailwind CSS

**Deliverables:**
- Complete SvelteKit application
- Component library with documentation
- State management architecture
- Manual testing framework

**Success Criteria:**
- All UI components implemented and interactive
- Task lifecycle can be simulated manually
- Drag-and-drop works smoothly
- Responsive on all screen sizes
- WCAG AA accessibility compliant

---

### Phase 2: MVP Integration (Weeks 4-6)

**PRD 2: OpenCode Build Agent Integration**
- **Status:** 📋 Ready for Development
- **Duration:** 12 working days
- **Dependencies:** PRD 1 ✅

**Goal:** Enable users to hand off TODO tasks to AI for implementation

**Key Components:**
- OpenCode service implementation
- Build coordinator for session management
- SSE-based progress monitoring
- TODO → IN PROGRESS → TESTING workflow
- Connection health monitoring

**Deliverables:**
- OpenCode service with API integration
- Build coordinator with progress tracking
- Real-time updates via SSE
- Error handling and recovery

**Success Criteria:**
- User can start build with one click
- Progress updates stream in real-time
- Errors are handled gracefully
- Task transitions automatically on completion
- Build success rate > 90%

---

### Phase 3: Spec Management (Weeks 7-8)

**PRD 3: OpenSpec Integration**
- **Status:** ⏸️ Pending
- **Duration:** 10 working days
- **Dependencies:** PRD 1, PRD 2

**Goal:** Integrate spec management through UI

**Key Components:**
- OpenSpec service implementation
- Proposal creation workflow
- Change validation and application
- Archive management
- Spec-task synchronization

---

### Phase 4: Agent Integration (Weeks 9-11)

**PRD 4: Interview Agent Integration** (10 days)
- AI-powered requirement gathering in DRAFT stage
- Question generation and answer processing
- PRD generation from interviews

**PRD 5: Test Agent Integration** (8 days)
- Automated testing in TESTING stage
- Test execution and result reporting
- Acceptance criteria validation

**PRD 6: Refactor Agent Integration** (10 days)
- Code refactoring and optimization
- Performance analysis and improvement
- Regression testing

---

### Phase 5: Integration & Polish (Weeks 12-13)

**PRD 7: Git Integration** (8 days)
- Pull request workflow automation
- Branch management
- Diff viewing and merge workflows

**PRD 8: Real-time Updates & Monitoring** (6 days)
- Enhanced real-time capabilities
- Notification system
- Multi-user awareness
- Auto-reconnection logic

---

### Phase 6: Production Readiness (Weeks 14-15)

**PRD 9: Error Handling & Recovery** (7 days)
- Comprehensive error handling
- Retry mechanisms
- Recovery workflows
- User guidance

**PRD 10: Production Features** (10 days)
- Authentication/authorization
- Multi-user support
- Audit logging
- Performance optimization
- Monitoring and analytics

---

## Kanban Workflow Overview

### Stages and Transitions

```
DRAFT ──► TODO ──► IN PROGRESS ──► TESTING ──► REVIEW ──► DONE ──► CLOSED
  │           │            │              │            │         │
  │           │            │              │            │         └─ Terminal
  │           │            │              │            │
  │           │            │              │            └─ Merge PR
  │           │            │              │
  │           │            │              └─ Tests pass/fail
  │           │            │
  │           │            └─ Development complete
  │           │
  │           └─ Click "Start" to begin
  │
  └─ Interview complete
```

### Stage Details

| Stage | Agent | Purpose | Key Actions |
|-------|-------|---------|-------------|
| **DRAFT** | Interview Agent | Interview and PRD creation | Conduct interview, generate PRD |
| **TODO** | None (waiting) | Ready for development | Review PRD, click "Start" |
| **IN PROGRESS** | Build Agent | Active development | Implement code, write tests |
| **TESTING** | Test Agent | Automated testing | Run tests, validate criteria |
| **REVIEW** | Human (user) | Human review and approval | Review changes, approve/reject |
| **DONE** | Human (user) | Ready for merge | Merge PR, archive change |
| **CLOSED** | None | Completed and deployed | No actions, archive only |

---

## Technology Stack

### Frontend
- **Framework:** SvelteKit with Svelte 5 runes
- **Language:** TypeScript 5.x
- **Styling:** Tailwind CSS 3.x
- **State Management:** Svelte stores (writable, derived)
- **HTTP Client:** Native fetch API
- **Real-time:** Server-Sent Events (SSE)

### Backend Services
- **OpenCode:** AI agent orchestration server (http://localhost:11434)
- **OpenSpec:** Specification management CLI tool
- **Git:** Version control operations (via Git CLI or GitHub API)

### Development Tools
- **Bundler:** Vite
- **Linting:** ESLint
- **Formatting:** Prettier
- **Type Checking:** TypeScript strict mode

---

## Getting Started

### For New Developers

1. **Read the Documentation**
   - Start with this document (PROJECT_BREAKDOWN.md)
   - Review the design document: `specs/design-document.md`
   - Check the PRD index: `prds/README.md`
   - Keep the quick reference handy: `prds/QUICK_REFERENCE.md`

2. **Understand the Current Phase**
   - We're in **Phase 1: PRD 1 - Complete UI Implementation**
   - No backend integration yet
   - Focus is on UI components and state management
   - Read the full PRD: `prds/01-ui-implementation/README.md`

3. **Set Up Development Environment**
   ```bash
   # Clone the repository (if applicable)
   git clone <repository-url>
   cd specflow.dev
   
   # Navigate to PRD 1 directory
   cd prds/01-ui-implementation
   
   # Create SvelteKit project
   npm create svelte@latest specflow-manager-ui
   # Select: Skeleton project, TypeScript, ESLint, Prettier
   
   cd specflow-manager-ui
   npm install
   
   # Install Tailwind CSS
   npm install -D tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   
   # Start development server
   npm run dev
   ```

4. **Review Component Requirements**
   - 8 core components to implement
   - State management with Svelte stores
   - Mock data for testing workflows
   - Follow component patterns in the PRD

### For Project Managers

1. **Track Progress**
   - Phase 1 (UI): 14 days, currently in progress
   - Phase 2 (MVP): 12 days, starts after Phase 1
   - Total project: 15 weeks (75 working days)

2. **Key Milestones**
   - **Milestone 1 (Day 14):** Complete UI ready for review
   - **Milestone 2 (Day 26):** Build Agent MVP functional
   - **Milestone 3 (Day 75):** Production-ready system

3. **Dependencies**
   - PRD 1 must complete before PRD 2 can start
   - PRD 3 depends on PRD 1 and PRD 2
   - All subsequent PRDs depend on earlier ones

### For Product Owners

1. **Current Focus**
   - Building UI that demonstrates complete workflow
   - Validating user experience before backend integration
   - Gathering feedback on design and usability

2. **Upcoming Features**
   - AI-powered requirement gathering (Interview Agent)
   - Automated development (Build Agent)
   - Automated testing (Test Agent)
   - Automated code reviews and PRs

---

## Success Metrics

### Phase 1 Success (UI)
- [ ] All 7 stages implemented
- [ ] All 8 components interactive
- [ ] Task lifecycle fully simulatable
- [ ] Responsive on all devices
- [ ] WCAG AA compliant
- [ ] Load time < 2 seconds
- [ ] User satisfaction > 4/5

### Phase 2 Success (MVP)
- [ ] Build success rate > 90%
- [ ] Progress update latency < 200ms
- [ ] Error recovery rate > 80%
- [ ] Connection uptime > 95%
- [ ] User can complete full TODO → TESTING workflow

### Overall Project Success
- [ ] All 4 agents functional (Interview, Build, Test, Refactor)
- [ ] Git integration seamless
- [ ] OpenSpec operations automated
- [ ] Real-time updates working
- [ ] Production deployment ready
- [ ] System performance meets SLA targets

---

## Risk Management

### High-Priority Risks

| Risk | Likelihood | Impact | Mitigation Strategy |
|------|------------|--------|---------------------|
| OpenCode server instability | High | High | Robust error handling, reconnection logic, clear user messaging |
| SSE connection issues | Medium | High | Automatic reconnection, connection monitoring, fallback polling |
| Scope creep | High | High | Strict scope definition, phase gates, stakeholder alignment |
| Agent coordination complexity | Medium | High | Incremental integration, thorough testing at each phase |
| UI state synchronization issues | Medium | Medium | Centralized state management, careful update patterns |

### Mitigation Approach

1. **Phased Development** - Build incrementally, validate each phase
2. **Comprehensive Testing** - Unit, integration, and manual testing at each phase
3. **Early Feedback** - Gather user feedback on UI before backend integration
4. **Documentation** - Document decisions, patterns, and learnings
5. **Buffer Time** - Include 20% buffer in all estimates

---

## Architecture Overview

### High-Level System Design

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

### Component Architecture

```
UI Layer (Svelte Components)
├── Header Component
├── KanbanBoard Component
├── TaskCard Component
├── DetailsDrawer Component
├── CreateCardModal Component
├── ConnectionStatus Component
├── ErrorPopup Component
└── ReviewerInterface Component

State Management (Svelte Stores)
├── tasks store - Task management
├── connection store - OpenCode connection
├── ui store - UI state (drawers, modals)
├── build store - Build sessions
└── openspec store - Spec changes

Service Layer
├── OpenCodeService - OpenCode API integration
├── OpenSpecService - OpenSpec CLI integration
└── GitService - Git operations

Coordinator Layer
├── BuildCoordinator - Build agent orchestration
├── InterviewCoordinator - Interview agent orchestration
├── TestCoordinator - Test agent orchestration
└── RefactorCoordinator - Refactor agent orchestration
```

---

## Key Agents

### Build Agent
- **Stage:** IN PROGRESS
- **Purpose:** Implements code changes based on specifications
- **Tools:** read, write, edit, bash, grep, glob
- **Model:** gpt-4 (configurable)
- **Temperature:** 0.7 (configurable)

### Interview Agent
- **Stage:** DRAFT
- **Purpose:** Conducts guided interviews to gather requirements
- **Tools:** read, write, bash
- **Model:** gpt-4 (configurable)
- **Temperature:** 0.7 (configurable)

### Test Agent
- **Stage:** TESTING
- **Purpose:** Runs automated tests and validates acceptance criteria
- **Tools:** read, bash, grep
- **Model:** gpt-4 (configurable)
- **Temperature:** 0.5 (more deterministic)

### Refactor Agent
- **Stage:** Special tasks
- **Purpose:** Optimizes code quality and performance
- **Tools:** read, write, edit, bash, grep, glob
- **Model:** gpt-4 (configurable)
- **Temperature:** 0.6

---

## Project Team & Roles

### Current Structure
- **Project Lead:** To be assigned
- **Technical Lead:** To be assigned
- **Product Owner:** To be assigned
- **Developers:** To be assigned
- **Reviewers:** To be assigned

### Coordination Points
- **State Management:** Consistent patterns across all PRDs
- **Error Handling:** Unified error handling approach
- **API Design:** Consistent service interfaces
- **UI Components:** Reusable component library
- **Testing Strategy:** Shared testing framework

---

## Documentation Navigation

### Where to Start?

**I'm new to the project:**
1. Read this document (PROJECT_BREAKDOWN.md)
2. Review the design document: `specs/design-document.md`
3. Check the PRD index: `prds/README.md`
4. Bookmark the quick reference: `prds/QUICK_REFERENCE.md`

**I want to understand the UI requirements:**
1. Read PRD 1: `prds/01-ui-implementation/README.md`
2. Review component specifications in the PRD
3. Check state management architecture
4. Review mock data structure

**I want to understand the Build Agent integration:**
1. Read PRD 2: `prds/02-opencode-build-integration/README.md`
2. Review OpenCode service implementation
3. Check Build coordinator logic
4. Understand SSE implementation

**I want to understand the overall architecture:**
1. Read the design document: `specs/design-document.md`
2. Review system architecture section
3. Check data models and API endpoints
4. Review component architecture in PRD 1

---

## Frequently Asked Questions

### Q: Why start with UI instead of backend?
**A:** UI-first development allows us to validate user experience and design patterns before investing in backend integration. It's faster to iterate on UI with mock data, and it establishes the foundation for all subsequent integrations.

### Q: When will we start integrating AI agents?
**A:** We'll integrate the Build Agent (our first AI agent) in Phase 2 (weeks 4-6), immediately after completing the UI foundation. This is our MVP that validates the core AI-driven development workflow.

### Q: Can we skip some PRDs?
**A:** PRD 1 (UI) and PRD 2 (Build Agent) are mandatory as they form the critical path. PRD 3 (OpenSpec) is highly recommended. Other PRDs can be prioritized based on project needs, but all are planned for a complete solution.

### Q: How do we handle changes to requirements mid-project?
**A:** Any requirement changes should go through the PRD process. We maintain strict scope for each phase to ensure predictable delivery. New requirements can be added to future phases as needed.

### Q: What's the MVP?
**A:** The MVP consists of PRD 1 (Complete UI) + PRD 2 (OpenCode Build Agent Integration). This gives us a functional system where users can create tasks and hand them off to an AI agent for implementation, with real-time progress monitoring.

---

## Glossary

| Term | Definition |
|------|------------|
| **PRD** | Product Requirements Document - Detailed specification for a development phase |
| **OpenCode** | AI agent orchestration server that manages AI-powered development workflows |
| **OpenSpec** | Specification management CLI tool for creating, validating, and managing specifications |
| **Agent** | AI-powered software component that performs specific development tasks (Build, Test, Interview, Refactor) |
| **Coordinator** | Logic layer that manages agent interactions, session management, and workflow orchestration |
| **SSE** | Server-Sent Events - Protocol for real-time server-to-client data streaming |
| **Kanban** | Visual workflow management system with columns representing stages |
| **Stage** | Column in Kanban board representing a workflow state (DRAFT, TODO, etc.) |
| **Handoff** | Transferring task control from human to AI agent |
| **MVP** | Minimum Viable Product - Smallest feature set that provides value to users |
| **Runes** | Svelte 5 reactivity primitives ($state, $derived, $effect) |
| **Store** | Svelte reactive state container (writable, readable, derived) |

---

## Next Steps

### Immediate Actions (This Week)
1. ✅ Finalize PRD structure and documentation
2. 🔄 Set up development environment for PRD 1
3. 📋 Begin UI component implementation
4. 📊 Establish development metrics and tracking

### Short-Term Goals (Next 3 Weeks)
1. Complete all 8 UI components
2. Implement state management architecture
3. Create mock data layer
4. Conduct manual testing of workflows
5. Gather stakeholder feedback

### Mid-Term Goals (Next 2 Months)
1. Integrate OpenCode Build Agent
2. Establish real-time progress monitoring
3. Integrate OpenSpec for spec management
4. Add Interview Agent for requirement gathering

---

## Contact & Support

### Project Information
- **Project:** SpecFlow Manager
- **Status:** In Development - Phase 1
- **Current PRD:** PRD 1 - Complete UI Implementation
- **Next PRD:** PRD 2 - OpenCode Build Agent Integration

### Documentation
- **Design Document:** `specs/design-document.md`
- **PRD Index:** `prds/README.md`
- **Quick Reference:** `prds/QUICK_REFERENCE.md`
- **This Overview:** `PROJECT_BREAKDOWN.md`

### Getting Help
1. Check the specific PRD for detailed requirements
2. Review the design document for architecture details
3. Refer to the quick reference for common tasks
4. Reach out to the project lead for clarification

---

## Change Log

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | 2026-01-09 | Initial project breakdown and documentation | AI Assistant |

---

**Note:** This document is a living overview and will be updated as the project progresses. For the most current information, always refer to the specific PRD documents and the PRD index.

---

*End of Project Breakdown*