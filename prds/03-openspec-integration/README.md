# PRD 3: OpenSpec Integration

**Version:** 1.0  
**Date:** January 9, 2026  
**Status:** Pending  
**Priority:** P1 (High)  

---

## 1. Overview

### 1.1 Purpose
This PRD covers the integration of SpecFlow Manager with OpenSpec, the specification management CLI tool. The goal is to enable users to create, validate, apply, and archive specification changes through the SpecFlow Manager UI, providing a seamless spec-driven development experience.

### 1.2 Target Users
- **Product Owners** - Creating and managing feature specifications
- **Technical Leads** - Reviewing and approving spec changes
- **Developers** - Accessing and following specifications during implementation
- **Reviewers** - Validating that implementations match specifications

### 1.3 Success Criteria
- Users can create OpenSpec proposals from the UI
- Specifications are validated before application
- Changes can be applied to the spec repository
- Completed changes can be archived automatically
- Task-spec synchronization works bidirectionally
- OpenSpec command execution is robust and error-free

---

## 2. Scope

### 2.1 In Scope
- OpenSpec service implementation
- Proposal creation workflow
- Change validation
- Change application to specs
- Archive management
- Spec synchronization with tasks
- OpenSpec change directory management
- Spec format parsing and rendering

### 2.2 Out of Scope
- Interview agent integration (covered in PRD 4)
- Multi-repository spec management
- Advanced spec versioning
- Spec comparison/diff tools

### 2.3 Dependencies
- **PRD 1:** Complete UI Implementation ✅
- **PRD 2:** OpenCode Build Agent Integration ✅
- **OpenSpec CLI:** Installed and accessible
- **Design Document:** E:/specflow.dev/specs/design-document.md (lines 211-336, 774-783, 1356-1433)

---

## 3. User Stories

### 3.1 Proposal Management

**US-3.1: Create Proposal**
As a product owner, I want to create a new OpenSpec proposal so that I can document a feature request or bug fix.

**US-3.2: Edit Proposal**
As a product owner, I want to edit an existing proposal so that I can refine the specification.

**US-3.3: Delete Proposal**
As a product owner, I want to delete a proposal so that I can remove work that's no longer needed.

### 3.2 Change Management

**US-3.4: Validate Change**
As a technical lead, I want to validate a spec change so that I can ensure it's correct before applying it.

**US-3.5: Apply Change**
As a developer, I want to apply a validated change so that the specification becomes the source of truth.

**US-3.6: Archive Change**
As a developer, I want to archive a completed change so that it's preserved in the archive directory.

### 3.3 Spec Synchronization

**US-3.7: Link Task to Spec**
As a developer, I want to link a task to a spec so that the implementation follows the specification.

**US-3.8: View Related Specs**
As a reviewer, I want to view the spec related to a task so that I can verify implementation compliance.

**US-3.9: Auto-Archive on Task Completion**
As a developer, I want completed tasks to automatically archive their associated changes.

---

## 4. Functional Requirements

### 4.1 OpenSpec Service

**FR-3.1: Create Change**
```typescript
interface CreateChangeInput {
  title: string;
  type: 'feature' | 'bug' | 'refactor';
  description: string;
  proposal: Proposal;
  tasks: Task[];
}

interface CreateChangeResponse {
  changeId: string;
  changePath: string;
  status: 'created';
}

async createChange(input: CreateChangeInput): Promise<CreateChangeResponse>
```

**FR-3.2: Validate Change**
```typescript
interface ValidateChangeResponse {
  valid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
}

async validateChange(changeId: string): Promise<ValidateChangeResponse>
```

**FR-3.3: Apply Change**
```typescript
async applyChange(changeId: string): Promise<void>
```

**FR-3.4: Archive Change**
```typescript
async archiveChange(changeId: string): Promise<void>
```

**FR-3.5: List Changes**
```typescript
interface ChangeInfo {
  changeId: string;
  title: string;
  type: string;
  status: string;
  createdAt: Date;
}

async listChanges(): Promise<ChangeInfo[]>
```

**FR-3.6: Get Change**
```typescript
async getChange(changeId: string): Promise<OpenSpecChange>
```

### 4.2 Spec Management

**FR-3.7: Parse Spec**
```typescript
function parseSpec(specContent: string): Spec
```

**FR-3.8: Render Spec**
```typescript
function renderSpec(spec: Spec): string
```

**FR-3.9: Sync Task to Spec**
```typescript
async syncTaskToSpec(taskId: string, specPath: string): Promise<void>
```

### 4.3 State Management

**FR-3.10: Spec Store**
```typescript
interface SpecStore {
  changes: OpenSpecChange[];
  currentChange: OpenSpecChange | null;
  syncStatus: SyncStatus;
}
```

---

## 5. Technical Specifications

### 5.1 OpenSpec Service Implementation

```typescript
// src/lib/services/openspec.ts

export class OpenSpecService {
  private basePath: string;
  private exec: (command: string) => Promise<string>;

  constructor(basePath: string = './openspec') {
    this.basePath = basePath;
    this.exec = this.createExecFunction();
  }

  /**
   * Create a new OpenSpec change
   */
  async createChange(input: CreateChangeInput): Promise<CreateChangeResponse> {
    const changeId = this.generateChangeId(input.title, input.type);
    const changePath = `${this.basePath}/changes/${changeId}`;

    // Create change directory structure
    await this.exec(`mkdir -p ${changePath}/specs`);
    
    // Generate proposal
    const proposal = this.generateProposal(input);
    await this.writeFile(`${changePath}/proposal.md`, proposal);
    
    // Generate tasks.md
    const tasksContent = this.formatTasks(input.tasks);
    await this.writeFile(`${changePath}/tasks.md`, tasksContent);
    
    // Generate spec deltas
    for (const specDelta of input.proposal.specDeltas) {
      const specPath = `${changePath}/specs/${specDelta.path}`;
      await this.writeFile(specPath, specDelta.content);
    }

    return {
      changeId,
      changePath,
      status: 'created'
    };
  }

  /**
   * Validate a change
   */
  async validateChange(changeId: string): Promise<ValidateChangeResponse> {
    try {
      const changePath = `${this.basePath}/changes/${changeId}`;
      
      // Validate proposal exists
      await this.exec(`test -f ${changePath}/proposal.md`);
      
      // Validate tasks.md exists
      await this.exec(`test -f ${changePath}/tasks.md`);
      
      // Validate spec format
      const proposal = await this.getChange(changeId);
      const validationErrors = this.validateProposalFormat(proposal);
      
      if (validationErrors.length > 0) {
        return {
          valid: false,
          errors: validationErrors,
          warnings: []
        };
      }

      return {
        valid: true,
        errors: [],
        warnings: []
      };

    } catch (error) {
      return {
        valid: false,
        errors: [{
          field: 'structure',
          message: error instanceof Error ? error.message : 'Unknown error'
        }],
        warnings: []
      };
    }
  }

  /**
   * Apply a change to specs
   */
  async applyChange(changeId: string): Promise<void> {
    const validation = await this.validateChange(changeId);
    
    if (!validation.valid) {
      throw new Error(`Cannot apply invalid change: ${validation.errors.join(', ')}`);
    }

    const changePath = `${this.basePath}/changes/${changeId}`;
    const specsPath = `${this.basePath}/specs`;

    // Apply spec deltas
    await this.exec(`openspec apply ${changeId}`);
    
    // Update task states
    const change = await this.getChange(changeId);
    for (const task of change.tasks) {
      tasks.updateTask(task.id, {
        specChangeId: changeId
      });
    }
  }

  /**
   * Archive a completed change
   */
  async archiveChange(changeId: string): Promise<void> {
    const sourcePath = `${this.basePath}/changes/${changeId}`;
    const archivePath = `${this.basePath}/archive/${changeId}`;
    
    await this.exec(`mkdir -p ${this.basePath}/archive`);
    await this.exec(`mv ${sourcePath} ${archivePath}`);
  }

  /**
   * List all changes
   */
  async listChanges(): Promise<ChangeInfo[]> {
    const changesPath = `${this.basePath}/changes`;
    const result = await this.exec(`ls ${changesPath}`);
    
    const changeIds = result.trim().split('\n').filter(Boolean);
    
    const changes: ChangeInfo[] = [];
    for (const changeId of changeIds) {
      try {
        const change = await this.getChange(changeId);
        changes.push({
          changeId,
          title: change.proposal.title,
          type: change.proposal.type,
          status: 'pending',
          createdAt: change.proposal.createdAt
        });
      } catch (error) {
        // Skip changes that can't be read
      }
    }
    
    return changes;
  }

  /**
   * Get a specific change
   */
  async getChange(changeId: string): Promise<OpenSpecChange> {
    const changePath = `${this.basePath}/changes/${changeId}`;
    
    const proposalContent = await this.readFile(`${changePath}/proposal.md`);
    const tasksContent = await this.readFile(`${changePath}/tasks.md`);
    const proposal = this.parseProposal(proposalContent);
    const tasks = this.parseTasks(tasksContent);
    
    // Get spec deltas
    const specDeltas: SpecDelta[] = [];
    const specFilesResult = await this.exec(`find ${changePath}/specs -name "*.md"`);
    const specFiles = specFilesResult.trim().split('\n').filter(Boolean);
    
    for (const specFile of specFiles) {
      const content = await this.readFile(specFile);
      const relativePath = specFile.replace(`${changePath}/specs/`, '');
      specDeltas.push({
        path: relativePath,
        type: 'modify',
        content
      });
    }

    return {
      changeId,
      proposal,
      tasks,
      specDeltas,
      createdAt: proposal.createdAt,
      updatedAt: new Date()
    };
  }

  /**
   * Generate unique change ID
   */
  private generateChangeId(title: string, type: string): string {
    const normalizedTitle = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const timestamp = Date.now();
    return `${type}-${normalizedTitle}-${timestamp}`;
  }

  /**
   * Generate proposal markdown
   */
  private generateProposal(input: CreateChangeInput): string {
    const proposal = input.proposal;
    
    return `# ${proposal.title}

**Type:** ${input.type}  
**Created:** ${new Date().toISOString()}  
**Status:** ${proposal.status}

## Purpose

${proposal.description}

## Requirements

${proposal.requirements.map((req, i) => `
### ${i + 1}. ${req.title}

${req.description}

**Acceptance Criteria:**
${req.acceptanceCriteria.map((ac, j) => `- ${ac}`).join('\n')}
`).join('\n')}

## Tasks

${input.tasks.map((task, i) => `
### ${i + 1}. ${task.title}

- **Type:** ${task.type}
- **Priority:** ${task.priority}
- **Description:** ${task.description}
`).join('\n')}

## Design Decisions

${proposal.designDecisions.map((decision, i) => `
### ${i + 1}. ${decision.title}

${decision.description}

**Rationale:** ${decision.rationale}

**Alternatives Considered:**
${decision.alternatives.map(alt => `- ${alt}`).join('\n')}
`).join('\n')}

## Risks

${proposal.risks.map((risk, i) => `
### ${i + 1}. ${risk.title}

${risk.description}

**Mitigation:** ${risk.mitigation}

**Impact:** ${risk.impact}
`).join('\n')}
`;
  }

  /**
   * Execute OpenSpec command
   */
  private createExecFunction() {
    return async (command: string): Promise<string> => {
      return new Promise((resolve, reject) => {
        const { exec } = require('child_process');
        exec(command, (error: Error | null, stdout: string, stderr: string) => {
          if (error) {
            reject(error);
          } else {
            resolve(stdout);
          }
        });
      });
    };
  }

  /**
   * Write file helper
   */
  private async writeFile(path: string, content: string): Promise<void> {
    const fs = require('fs').promises;
    await fs.writeFile(path, content, 'utf-8');
  }

  /**
   * Read file helper
   */
  private async readFile(path: string): Promise<string> {
    const fs = require('fs').promises;
    return await fs.readFile(path, 'utf-8');
  }

  /**
   * Parse proposal markdown
   */
  private parseProposal(content: string): Proposal {
    // Implementation would parse markdown content
    // For now, return a basic structure
    return {
      title: content.match(/^# (.+)$/m)?.[1] || '',
      description: '',
      status: 'draft',
      requirements: [],
      designDecisions: [],
      risks: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  /**
   * Parse tasks markdown
   */
  private parseTasks(content: string): Task[] {
    // Implementation would parse tasks from markdown
    return [];
  }

  /**
   * Validate proposal format
   */
  private validateProposalFormat(proposal: OpenSpecChange): ValidationError[] {
    const errors: ValidationError[] = [];
    
    if (!proposal.proposal.title) {
      errors.push({ field: 'title', message: 'Title is required' });
    }
    
    if (proposal.requirements.length === 0) {
      errors.push({ field: 'requirements', message: 'At least one requirement is required' });
    }
    
    return errors;
  }

  /**
   * Format tasks as markdown
   */
  private formatTasks(tasks: Task[]): string {
    return tasks.map((task, i) => `
### ${i + 1}. ${task.title}

**ID:** ${task.id}  
**Type:** ${task.type}  
**Priority:** ${task.priority}  
**Status:** ${task.status}

${task.description}

**Subtasks:**
${task.subtasks.map(st => `- [ ] ${st.title}`).join('\n')}
`).join('\n');
  }
}

export const openspecService = new OpenSpecService();
```

### 5.2 State Management

```typescript
// src/lib/stores/openspec.ts

import { writable, derived } from 'svelte/store';

export interface OpenSpecState {
  changes: OpenSpecChange[];
  currentChange: OpenSpecChange | null;
  isLoading: boolean;
  error: ErrorInfo | null;
}

function createOpenSpecStore() {
  const { subscribe, update, set } = writable<OpenSpecState>({
    changes: [],
    currentChange: null,
    isLoading: false,
    error: null
  });

  return {
    subscribe,
    loadChanges: async () => {
      update(state => ({ ...state, isLoading: true, error: null }));
      try {
        const changes = await openspecService.listChanges();
        update(state => ({ ...state, changes, isLoading: false }));
      } catch (error) {
        update(state => ({
          ...state,
          error: {
            id: crypto.randomUUID(),
            type: 'openspec',
            title: 'Failed to load changes',
            message: error instanceof Error ? error.message : 'Unknown error',
            timestamp: new Date(),
            retryable: true
          },
          isLoading: false
        }));
      }
    },
    createChange: async (input: CreateChangeInput) => {
      update(state => ({ ...state, isLoading: true }));
      try {
        const result = await openspecService.createChange(input);
        await this.loadChanges();
        update(state => ({ ...state, isLoading: false }));
        return result;
      } catch (error) {
        update(state => ({
          ...state,
          error: {
            id: crypto.randomUUID(),
            type: 'openspec',
            title: 'Failed to create change',
            message: error instanceof Error ? error.message : 'Unknown error',
            timestamp: new Date(),
            retryable: false
          },
          isLoading: false
        }));
        throw error;
      }
    },
    setCurrentChange: (change: OpenSpecChange | null) =>
      update(state => ({ ...state, currentChange: change })),
    reset: () => set({
      changes: [],
      currentChange: null,
      isLoading: false,
      error: null
    })
  };
}

export const openspec = createOpenSpecStore();
```

---

## 6. Acceptance Criteria

### 6.1 Functional Acceptance

**Proposal Creation**
- [ ] User can create a new proposal
- [ ] Proposal is saved to correct directory
- [ ] Proposal markdown is correctly formatted
- [ ] Tasks are included in proposal

**Change Validation**
- [ ] Validation checks proposal structure
- [ ] Validation errors are reported
- [ ] Validation warnings are reported
- [ ] Invalid changes cannot be applied

**Change Application**
- [ ] Valid changes can be applied
- [ ] Specs are updated correctly
- [ ] Tasks are linked to spec changes
- [ ] History is tracked

**Archive Management**
- [ ] Completed changes are archived
- [ ] Archive directory is maintained
- [ ] Archived changes can be retrieved
- [ ] Auto-archive works on task completion

### 6.2 Technical Acceptance

- [ ] All OpenSpec commands execute correctly
- [ ] File operations are error-free
- [ ] State management works correctly
- [ ] Error handling is comprehensive
- [ ] No memory leaks

---

## 7. Deliverables

### 7.1 Code Deliverables
- [ ] OpenSpec service implementation
- [ ] Proposal generation logic
- [ ] Validation implementation
- [ ] State management integration
- [ ] Spec parsing utilities
- [ ] Unit tests for services

### 7.2 Documentation Deliverables
- [ ] API documentation
- [ ] Spec format documentation
- [ ] OpenSpec CLI integration guide
- [ ] Troubleshooting guide

---

## 8. Timeline Estimates

**Sprint 1: Service Foundation (3 days)**
- OpenSpec service implementation
- Command execution
- File I/O operations

**Sprint 2: Proposal Management (3 days)**
- Proposal creation
- Proposal editing
- Proposal deletion

**Sprint 3: Change Management (2 days)**
- Validation implementation
- Change application
- Archive management

**Sprint 4: UI Integration & Testing (2 days)**
- UI components for spec management
- Integration testing
- Bug fixes

**Total Estimated Time:** 10 working days

---

## 9. Next Steps

After completion of PRD 3:

1. **Integration Testing** - Test with real OpenSpec CLI
2. **PRD 4 Preparation** - Prepare for Interview Agent integration
3. **Documentation** - Complete spec format documentation
4. **User Training** - Train users on spec workflow

---

**End of PRD 3: OpenSpec Integration**