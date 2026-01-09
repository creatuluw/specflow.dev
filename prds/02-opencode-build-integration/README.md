# PRD 2: OpenCode Build Agent Integration

**Version:** 1.0  
**Date:** January 9, 2026  
**Status:** Ready for Development  
**Priority:** P0 (Critical Path - MVP)

---

## 1. Overview

### 1.1 Purpose
This PRD covers the integration of the SpecFlow Manager with the OpenCode Build Agent. The primary goal is to enable users to hand off tasks from the TODO stage to the IN PROGRESS stage, where the AI build agent takes over development work. This is the critical MVP integration that validates the core AI-driven development workflow.

### 1.1.1 Strategic Alignment
This integration represents the first AI agent integration and serves as the foundation for all subsequent agent integrations (Test, Refactor, Interview). Success here validates the OpenCode service architecture and establishes patterns for future agent coordinators.

### 1.2 Target Users
- **Developers** - Initiating build tasks and monitoring progress
- **Technical Leads** - Overseeing AI-driven development
- **Build Agents** - AI agents that implement code changes

### 1.3 Success Criteria
- User can hand off a TODO task to the build agent with one click
- OpenCode session is created successfully
- Build agent receives task context and begins implementation
- Progress updates are streamed in real-time via SSE
- Errors are handled gracefully with user feedback
- Task transitions from TODO to IN PROGRESS automatically
- Build completion transitions task to TESTING
- User can cancel in-progress builds

---

## 2. Scope

### 2.1 In Scope
- OpenCode service implementation
- Session creation and management
- Message passing to build agent
- SSE-based progress monitoring
- Health checking for OpenCode server
- Error handling and recovery
- Task state transitions (TODO → IN PROGRESS → TESTING)
- Build prompt construction
- Agent configuration management
- Connection status monitoring

### 2.2 Out of Scope
- Interview agent integration
- Test agent integration
- Refactor agent integration
- Git integration (PR creation)
- Multi-session management
- Agent coordination beyond build agent
- Advanced error recovery (retry logic for specific failures)

### 2.3 Dependencies
- **PRD 1:** Complete UI Implementation (must be complete)
- **OpenCode Server:** Running and accessible (http://localhost:11434)
- **Design Document:** E:/specflow.dev/specs/design-document.md (lines 336-463, 491-581, 1301-1353)
- **Build Agent Configuration:** agent.json with build agent definition

---

## 3. User Stories

### 3.1 Core Integration Stories

**US-2.1: Start Build**
As a developer, I want to click "Start" on a TODO task so that the build agent begins implementing the feature.

**US-2.2: Monitor Progress**
As a developer, I want to see real-time progress updates so that I know what the build agent is doing.

**US-2.3: View Build Output**
As a developer, I want to see the build agent's output so that I can understand the implementation approach.

**US-2.4: Handle Build Errors**
As a developer, I want to be notified if the build fails so that I can take corrective action.

**US-2.5: Cancel Build**
As a developer, I want to cancel an in-progress build so that I can stop the agent if needed.

**US-2.6: Complete Build**
As a developer, I want the task to automatically move to TESTING when the build completes successfully.

### 3.2 Connection Stories

**US-2.7: Check Connection Status**
As a developer, I want to know if OpenCode server is available before starting a build.

**US-2.8: Reconnect Automatically**
As a developer, I want the system to reconnect if the connection is temporarily lost.

**US-2.9: Receive Connection Alerts**
As a developer, I want to be notified if the OpenCode server becomes unavailable.

### 3.3 Configuration Stories

**US-2.10: Configure Build Agent**
As a technical lead, I want to configure the build agent's model, temperature, and tools so that it behaves according to project needs.

**US-2.11: Customize Build Prompts**
As a technical lead, I want to customize the build prompt template so that agents follow project conventions.

---

## 4. Functional Requirements

### 4.1 OpenCode Service

**FR-2.1: Health Check**
```typescript
interface HealthCheckResponse {
  status: 'healthy' | 'unhealthy';
  version: string;
  uptime: number;
  agents: string[];
}

async checkHealth(): Promise<HealthCheckResponse>
```

**FR-2.2: Create Session**
```typescript
interface CreateSessionRequest {
  title: string;
  parentID?: string;
  agent: string;
}

interface CreateSessionResponse {
  sessionID: string;
  status: 'created' | 'running';
}

async createSession(request: CreateSessionRequest): Promise<CreateSessionResponse>
```

**FR-2.3: Send Message**
```typescript
interface SendMessageRequest {
  sessionID: string;
  agent: string;
  parts: MessagePart[];
}

interface MessagePart {
  type: 'text' | 'file';
  text?: string;
  file?: string;
}

interface SendMessageResponse {
  messageID: string;
  status: 'queued' | 'processing';
}

async sendMessage(request: SendMessageRequest): Promise<SendMessageResponse>
```

**FR-2.4: Subscribe to Events**
```typescript
interface SessionEvent {
  type: 'progress' | 'error' | 'complete' | 'message';
  data: any;
  timestamp: Date;
}

function subscribeToEvents(sessionID: string, callback: (event: SessionEvent) => void): () => void
```

**FR-2.5: Cancel Session**
```typescript
interface CancelSessionRequest {
  sessionID: string;
  reason: string;
}

async cancelSession(request: CancelSessionRequest): Promise<void>
```

### 4.2 Build Coordinator

**FR-2.6: Start Development**
```typescript
interface StartDevelopmentInput {
  task: TaskCard;
  prd: PRD;
  specs: Spec[];
}

interface DevelopmentSession {
  sessionId: string;
  task: TaskCard;
  status: 'starting' | 'running' | 'complete' | 'error';
  startTime: Date;
  endTime?: Date;
  progress: ProgressInfo;
  error?: ErrorInfo;
}

async startDevelopment(input: StartDevelopmentInput): Promise<DevelopmentSession>
```

**FR-2.7: Build Development Prompt**
```typescript
interface BuildPromptInput {
  task: TaskCard;
  prd: PRD;
  specs: Spec[];
}

function buildDevelopmentPrompt(input: BuildPromptInput): string
```

**FR-2.8: Monitor Progress**
```typescript
interface ProgressUpdate {
  sessionId: string;
  stage: string;
  percentage: number;
  message: string;
  output?: string;
}

function monitorProgress(sessionId: string, callback: (update: ProgressUpdate) => void): void
```

**FR-2.9: Handle Completion**
```typescript
interface CompletionData {
  sessionId: string;
  task: TaskCard;
  output: string;
  filesModified: string[];
  nextStage: 'TESTING' | 'IN_PROGRESS';
}

async handleCompletion(data: CompletionData): Promise<void>
```

**FR-2.10: Handle Errors**
```typescript
interface ErrorData {
  sessionId: string;
  task: TaskCard;
  error: ErrorInfo;
  recoverable: boolean;
}

async handleError(data: ErrorData): Promise<void>
```

### 4.3 Agent Configuration

**FR-2.11: Load Agent Configuration**
```typescript
interface BuildAgentConfig {
  description: string;
  mode: 'chat' | 'edit';
  model: string;
  temperature: number;
  prompt: string;
  tools: Tool[];
  permissions: Permission[];
}

async loadAgentConfig(agentName: string): Promise<BuildAgentConfig>
```

**FR-2.12: Validate Agent Configuration**
```typescript
interface ValidationResult {
  valid: boolean;
  errors: string[];
}

function validateAgentConfig(config: BuildAgentConfig): ValidationResult
```

### 4.4 State Management Integration

**FR-2.13: Task State Updates**
```typescript
interface TaskUpdate {
  taskId: string;
  stage: Stage;
  progress: number;
  sessionId?: string;
  status?: string;
}

function updateTaskWithBuild(update: TaskUpdate): void
```

**FR-2.14: Connection State**
```typescript
interface OpenCodeConnectionState {
  connected: boolean;
  lastCheck: Date;
  serverUrl: string;
  version?: string;
  error?: string;
}
```

**FR-2.15: Build Session Store**
```typescript
interface BuildSessionStore {
  activeSessions: Map<string, DevelopmentSession>;
  completedSessions: DevelopmentSession[];
  failedSessions: DevelopmentSession[];
}
```

---

## 5. Non-Functional Requirements

### 5.1 Performance

**NFR-2.1: Response Times**
- Health check: < 500ms
- Session creation: < 1s
- Message send: < 500ms
- First progress update: < 2s

**NFR-2.2: Real-time Updates**
- SSE connection establishment: < 1s
- Progress update latency: < 100ms
- Reconnection time: < 5s

### 5.2 Reliability

**NFR-2.3: Error Handling**
- 100% error detection
- User-friendly error messages
- Graceful degradation
- No silent failures

**NFR-2.4: Connection Resilience**
- Automatic reconnection on temporary failures
- Connection retry with exponential backoff
- Max retry attempts: 5
- Connection timeout: 30s

### 5.3 Security

**NFR-2.5: API Security**
- Use HTTPS in production
- Validate all inputs
- Sanitize error messages
- No sensitive data in logs

**NFR-2.6: Agent Permissions**
- Explicit tool permissions
- File system sandboxing
- Command execution restrictions

### 5.4 Scalability

**NFR-2.7: Concurrent Builds**
- Support up to 5 concurrent build sessions
- Track each session independently
- Resource limit enforcement

**NFR-2.8: Memory Management**
- Clean up completed sessions
- Limit stored history per session
- Prevent memory leaks in SSE connections

---

## 6. Technical Specifications

### 6.1 OpenCode Service Implementation

```typescript
// src/lib/services/opencode.ts

export class OpenCodeService {
  private baseUrl: string;
  private eventSources: Map<string, EventSource> = new Map();

  constructor(baseUrl: string = 'http://localhost:11434') {
    this.baseUrl = baseUrl;
  }

  /**
   * Check OpenCode server health
   */
  async checkHealth(): Promise<HealthCheckResponse> {
    const response = await fetch(`${this.baseUrl}/api/health`);
    if (!response.ok) {
      throw new Error(`Health check failed: ${response.statusText}`);
    }
    return await response.json();
  }

  /**
   * Create a new OpenCode session
   */
  async createSession(request: CreateSessionRequest): Promise<CreateSessionResponse> {
    const response = await fetch(`${this.baseUrl}/api/sessions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(request)
    });

    if (!response.ok) {
      throw new Error(`Failed to create session: ${response.statusText}`);
    }

    return await response.json();
  }

  /**
   * Send a message to an agent
   */
  async sendMessage(request: SendMessageRequest): Promise<SendMessageResponse> {
    const response = await fetch(`${this.baseUrl}/api/sessions/${request.sessionID}/messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        agent: request.agent,
        parts: request.parts
      })
    });

    if (!response.ok) {
      throw new Error(`Failed to send message: ${response.statusText}`);
    }

    return await response.json();
  }

  /**
   * Subscribe to session events via SSE
   */
  subscribeToEvents(
    sessionId: string, 
    callback: (event: SessionEvent) => void
  ): () => void {
    const eventSource = new EventSource(
      `${this.baseUrl}/api/sessions/${sessionId}/events`
    );

    this.eventSources.set(sessionId, eventSource);

    eventSource.addEventListener('progress', (event) => {
      callback({
        type: 'progress',
        data: JSON.parse(event.data),
        timestamp: new Date()
      });
    });

    eventSource.addEventListener('error', (event) => {
      callback({
        type: 'error',
        data: JSON.parse(event.data),
        timestamp: new Date()
      });
    });

    eventSource.addEventListener('complete', (event) => {
      callback({
        type: 'complete',
        data: JSON.parse(event.data),
        timestamp: new Date()
      });
    });

    eventSource.addEventListener('message', (event) => {
      callback({
        type: 'message',
        data: JSON.parse(event.data),
        timestamp: new Date()
      });
    });

    eventSource.onerror = (error) => {
      callback({
        type: 'error',
        data: { message: 'SSE connection error' },
        timestamp: new Date()
      });
    };

    // Return unsubscribe function
    return () => {
      eventSource.close();
      this.eventSources.delete(sessionId);
    };
  }

  /**
   * Cancel an active session
   */
  async cancelSession(request: CancelSessionRequest): Promise<void> {
    const response = await fetch(
      `${this.baseUrl}/api/sessions/${request.sessionID}/cancel`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ reason: request.reason })
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to cancel session: ${response.statusText}`);
    }

    // Close SSE connection
    const eventSource = this.eventSources.get(request.sessionID);
    if (eventSource) {
      eventSource.close();
      this.eventSources.delete(request.sessionID);
    }
  }

  /**
   * Cleanup all connections
   */
  disconnect(): void {
    this.eventSources.forEach((eventSource) => {
      eventSource.close();
    });
    this.eventSources.clear();
  }
}

export const opencodeService = new OpenCodeService();
```

### 6.2 Build Coordinator Implementation

```typescript
// src/lib/coordinators/build.ts

export class BuildCoordinator {
  private activeSessions: Map<string, DevelopmentSession> = new Map();
  private agentConfig: BuildAgentConfig;

  constructor(private opencodeService: OpenCodeService) {
    this.agentConfig = this.loadBuildAgentConfig();
  }

  /**
   * Start development on a task
   */
  async startDevelopment(input: StartDevelopmentInput): Promise<DevelopmentSession> {
    // Update task state to IN PROGRESS
    tasks.updateTask(input.task.id, {
      stage: 'IN_PROGRESS',
      progress: 0,
      status: 'starting'
    });

    // Create OpenCode session
    const sessionResponse = await this.opencodeService.createSession({
      title: `Build: ${input.task.title}`,
      agent: 'build'
    });

    // Create development session
    const session: DevelopmentSession = {
      sessionId: sessionResponse.sessionID,
      task: input.task,
      status: 'starting',
      startTime: new Date(),
      progress: {
        stage: 'initializing',
        percentage: 0,
        message: 'Starting build agent...',
        output: ''
      }
    };

    this.activeSessions.set(session.sessionId, session);

    // Update task with session ID
    tasks.updateTask(input.task.id, {
      sessionId: session.sessionId
    });

    // Build and send development prompt
    const prompt = this.buildDevelopmentPrompt({
      task: input.task,
      prd: input.prd,
      specs: input.specs
    });

    await this.opencodeService.sendMessage({
      sessionID: session.sessionId,
      agent: 'build',
      parts: [
        {
          type: 'text',
          text: prompt
        }
      ]
    });

    // Monitor progress
    this.monitorProgress(session.sessionId);

    return session;
  }

  /**
   * Build the development prompt for the build agent
   */
  private buildDevelopmentPrompt(input: BuildPromptInput): string {
    const { task, prd, specs } = input;

    return `
You are the Build Agent for SpecFlow Manager. Your task is to implement the following feature:

## Task Details
- Title: ${task.title}
- Description: ${task.description}
- Type: ${task.type}
- Priority: ${task.priority}

## Product Requirements
${this.formatPRD(prd)}

## Relevant Specifications
${this.formatSpecs(specs)}

## Instructions
1. Read and understand the requirements
2. Analyze the existing codebase
3. Implement the changes according to specifications
4. Write tests for new functionality
5. Document your changes
6. Report progress frequently

## Constraints
- Follow existing code style and conventions
- Ensure backward compatibility
- Add appropriate error handling
- Update relevant documentation

Please begin implementation and report your progress.
`.trim();
  }

  /**
   * Monitor build progress via SSE
   */
  private monitorProgress(sessionId: string): void {
    const unsubscribe = this.opencodeService.subscribeToEvents(
      sessionId,
      async (event: SessionEvent) => {
        const session = this.activeSessions.get(sessionId);
        if (!session) return;

        switch (event.type) {
          case 'progress':
            await this.handleProgressUpdate(sessionId, event.data);
            break;
          case 'message':
            await this.handleAgentMessage(sessionId, event.data);
            break;
          case 'complete':
            await this.handleCompletion(sessionId, event.data);
            unsubscribe();
            break;
          case 'error':
            await this.handleError(sessionId, event.data);
            unsubscribe();
            break;
        }
      }
    );
  }

  /**
   * Handle progress updates from agent
   */
  private async handleProgressUpdate(
    sessionId: string,
    data: any
  ): Promise<void> {
    const session = this.activeSessions.get(sessionId);
    if (!session) return;

    // Update session progress
    session.progress = {
      stage: data.stage || session.progress.stage,
      percentage: data.percentage || session.progress.percentage,
      message: data.message || session.progress.message,
      output: data.output || session.progress.output
    };

    // Update task progress
    tasks.updateTask(session.task.id, {
      progress: session.progress.percentage,
      status: session.progress.message
    });
  }

  /**
   * Handle completion event from agent
   */
  private async handleCompletion(
    sessionId: string,
    data: any
  ): Promise<void> {
    const session = this.activeSessions.get(sessionId);
    if (!session) return;

    // Update session
    session.status = 'complete';
    session.endTime = new Date();
    session.progress = {
      ...session.progress,
      percentage: 100,
      message: 'Build completed successfully',
      output: data.output || session.progress.output
    };

    // Update task state
    tasks.updateTask(session.task.id, {
      stage: 'TESTING',
      progress: 100,
      status: 'complete',
      output: data.output
    });

    // Notify user of completion
    notifications.add({
      type: 'success',
      title: 'Build Complete',
      message: `Task "${session.task.title}" is ready for testing`
    });

    // Move session to completed
    this.activeSessions.delete(sessionId);
    this.completedSessions.push(session);
  }

  /**
   * Handle error event from agent
   */
  private async handleError(
    sessionId: string,
    data: any
  ): Promise<void> {
    const session = this.activeSessions.get(sessionId);
    if (!session) return;

    const error: ErrorInfo = {
      id: crypto.randomUUID(),
      type: 'build',
      title: 'Build Failed',
      message: data.message || 'An unknown error occurred',
      timestamp: new Date(),
      retryable: this.isErrorRecoverable(data)
    };

    // Update session
    session.status = 'error';
    session.error = error;

    // Update task state
    tasks.updateTask(session.task.id, {
      status: 'error'
    });

    // Add error to notifications
    errors.add(error);

    // Move session to failed
    this.activeSessions.delete(sessionId);
    this.failedSessions.push(session);
  }

  /**
   * Load build agent configuration
   */
  private loadBuildAgentConfig(): BuildAgentConfig {
    // Load from agent.json or use defaults
    return {
      description: 'Implements code changes based on specifications',
      mode: 'edit',
      model: 'gpt-4',
      temperature: 0.7,
      prompt: '',
      tools: ['read', 'write', 'edit', 'bash', 'grep', 'glob'],
      permissions: {
        edit: true,
        bash: true,
        webfetch: true
      }
    };
  }

  /**
   * Check if error is recoverable
   */
  private isErrorRecoverable(data: any): boolean {
    const recoverableErrors = [
      'timeout',
      'connection',
      'rate_limit'
    ];

    return recoverableErrors.some(
      type => data.type?.toLowerCase().includes(type)
    );
  }

  /**
   * Format PRD for prompt
   */
  private formatPRD(prd: PRD): string {
    return `
## ${prd.title}
${prd.description}

### Requirements
${prd.requirements.map(r => `- ${r.title}`).join('\n')}
`.trim();
  }

  /**
   * Format specs for prompt
   */
  private formatSpecs(specs: Spec[]): string {
    return specs.map(spec => `
### ${spec.name}
${spec.path}
${spec.description}
`).join('\n');
  }

  /**
   * Cancel an active build
   */
  async cancelBuild(taskId: string, reason: string): Promise<void> {
    // Find session by task ID
    const session = Array.from(this.activeSessions.values())
      .find(s => s.task.id === taskId);

    if (!session) {
      throw new Error('No active build found for task');
    }

    // Cancel OpenCode session
    await this.opencodeService.cancelSession({
      sessionID: session.sessionId,
      reason
    });

    // Update task state
    tasks.updateTask(taskId, {
      stage: 'TODO',
      progress: 0,
      status: 'cancelled'
    });

    // Remove from active sessions
    this.activeSessions.delete(session.sessionId);
  }

  /**
   * Get active build sessions
   */
  getActiveBuilds(): DevelopmentSession[] {
    return Array.from(this.activeSessions.values());
  }
}

export const buildCoordinator = new BuildCoordinator(opencodeService);
```

### 6.3 State Management Integration

```typescript
// src/lib/stores/build.ts

import { writable, derived } from 'svelte/store';

export interface BuildState {
  connection: OpenCodeConnectionState;
  activeSessions: DevelopmentSession[];
  selectedSession: DevelopmentSession | null;
}

function createBuildStore() {
  const { subscribe, update, set } = writable<BuildState>({
    connection: {
      connected: false,
      lastCheck: new Date(),
      serverUrl: 'http://localhost:11434'
    },
    activeSessions: [],
    selectedSession: null
  });

  return {
    subscribe,
    updateConnection: (connection: Partial<OpenCodeConnectionState>) =>
      update(state => ({
        ...state,
        connection: { ...state.connection, ...connection }
      })),
    addSession: (session: DevelopmentSession) =>
      update(state => ({
        ...state,
        activeSessions: [...state.activeSessions, session]
      })),
    updateSession: (sessionId: string, updates: Partial<DevelopmentSession>) =>
      update(state => ({
        ...state,
        activeSessions: state.activeSessions.map(s =>
          s.sessionId === sessionId ? { ...s, ...updates } : s
        )
      })),
    removeSession: (sessionId: string) =>
      update(state => ({
        ...state,
        activeSessions: state.activeSessions.filter(s => s.sessionId !== sessionId)
      })),
    selectSession: (session: DevelopmentSession | null) =>
      update(state => ({ ...state, selectedSession: session })),
    reset: () => set({
      connection: {
        connected: false,
        lastCheck: new Date(),
        serverUrl: 'http://localhost:11434'
      },
      activeSessions: [],
      selectedSession: null
    })
  };
}

export const build = createBuildStore();

export const activeBuildsCount = derived(
  build,
  ($build) => $build.activeSessions.length
);

export const isConnected = derived(
  build,
  ($build) => $build.connection.connected
);
```

### 6.4 Connection Health Monitor

```typescript
// src/lib/services/connection-monitor.ts

export class ConnectionMonitor {
  private healthCheckInterval: NodeJS.Timeout | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;

  constructor(
    private opencodeService: OpenCodeService,
    private intervalMs: number = 30000
  ) {}

  /**
   * Start monitoring connection health
   */
  start(): void {
    this.checkHealth();
    this.healthCheckInterval = setInterval(() => {
      this.checkHealth();
    }, this.intervalMs);
  }

  /**
   * Stop monitoring
   */
  stop(): void {
    if (this.healthCheckInterval) {
      clearInterval(this.healthCheckInterval);
      this.healthCheckInterval = null;
    }
  }

  /**
   * Check OpenCode server health
   */
  private async checkHealth(): Promise<void> {
    try {
      const health = await this.opencodeService.checkHealth();
      
      build.updateConnection({
        connected: health.status === 'healthy',
        lastCheck: new Date(),
        version: health.version,
        error: undefined
      });

      // Reset reconnect attempts on success
      this.reconnectAttempts = 0;

    } catch (error) {
      build.updateConnection({
        connected: false,
        lastCheck: new Date(),
        error: error instanceof Error ? error.message : 'Unknown error'
      });

      // Attempt reconnection
      this.attemptReconnect();
    }
  }

  /**
   * Attempt to reconnect with exponential backoff
   */
  private attemptReconnect(): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      errors.add({
        id: crypto.randomUUID(),
        type: 'connection',
        title: 'Connection Failed',
        message: `Failed to reconnect after ${this.maxReconnectAttempts} attempts`,
        timestamp: new Date(),
        retryable: true
      });
      return;
    }

    const backoffTime = Math.pow(2, this.reconnectAttempts) * 1000;
    
    setTimeout(async () => {
      this.reconnectAttempts++;
      await this.checkHealth();
    }, backoffTime);
  }
}

export const connectionMonitor = new ConnectionMonitor(opencodeService);
```

---

## 7. Acceptance Criteria

### 7.1 Functional Acceptance

**Task Handoff**
- [ ] User can click "Start" on a TODO task
- [ ] Task transitions to IN PROGRESS
- [ ] OpenCode session is created
- [ ] Build agent receives prompt
- [ ] Progress updates begin streaming

**Progress Monitoring**
- [ ] SSE connection is established
- [ ] Progress updates are received in real-time
- [ ] Task progress percentage is updated
- [ ] Current build stage is displayed
- [ ] Agent output is captured and displayed

**Error Handling**
- [ ] Build errors are detected
- [ ] Error messages are displayed to user
- [ ] Task status is updated to error
- [ ] Retry option is available for recoverable errors
- [ ] Connection errors trigger reconnection

**Build Completion**
- [ ] Task transitions to TESTING on success
- [ ] Completion notification is displayed
- [ ] Build output is stored
- [ ] Session is cleaned up

**Connection Management**
- [ ] Health check runs on startup
- [ ] Health check runs periodically
- [ ] Connection status is displayed
- [ ] Automatic reconnection works
- [ ] Manual reconnection is available

### 7.2 Technical Acceptance

**OpenCode Service**
- [ ] All API methods are implemented
- [ ] SSE connections are properly managed
- [ ] Error handling is comprehensive
- [ ] Connection cleanup works correctly

**Build Coordinator**
- [ ] Session management is robust
- [ ] Progress tracking is accurate
- [ ] Error handling is graceful
- [ ] State updates are consistent

**State Management**
- [ ] Build store updates correctly
- [ ] Derived stores work as expected
- [ ] No race conditions in updates
- [ ] Memory is properly managed

### 7.3 User Experience Acceptance

- [ ] Start button provides immediate feedback
- [ ] Progress updates are visible and informative
- [ ] Error messages are clear and actionable
- [ ] Completion notification is timely
- [ ] Overall workflow is smooth

### 7.4 Performance Acceptance

- [ ] Health check completes in < 500ms
- [ ] Session creation completes in < 1s
- [ ] Progress updates appear within 100ms
- [ ] UI remains responsive during builds
- [ ] No memory leaks after multiple builds

---

## 8. Testing Strategy

### 8.1 Unit Tests

**OpenCode Service**
```typescript
describe('OpenCodeService', () => {
  it('should check health successfully', async () => {
    // Test implementation
  });

  it('should create session', async () => {
    // Test implementation
  });

  it('should send message', async () => {
    // Test implementation
  });

  it('should handle connection errors', async () => {
    // Test implementation
  });
});
```

**Build Coordinator**
```typescript
describe('BuildCoordinator', () => {
  it('should start development', async () => {
    // Test implementation
  });

  it('should handle progress updates', async () => {
    // Test implementation
  });

  it('should handle completion', async () => {
    // Test implementation
  });

  it('should handle errors', async () => {
    // Test implementation
  });
});
```

### 8.2 Integration Tests

**End-to-End Build Flow**
```typescript
describe('Build Flow Integration', () => {
  it('should complete full build workflow', async () => {
    // 1. Create task in TODO
    // 2. Click start
    // 3. Verify IN PROGRESS
    // 4. Simulate progress updates
    // 5. Simulate completion
    // 6. Verify TESTING state
  });
});
```

### 8.3 Manual Testing Checklist

**Setup**
- [ ] OpenCode server is running
- [ ] Agent configuration is loaded
- [ ] UI is connected to server

**Normal Flow**
- [ ] Create a TODO task
- [ ] Click "Start" button
- [ ] Verify task moves to IN PROGRESS
- [ ] Observe progress updates
- [ ] Verify completion notification
- [ ] Verify task moves to TESTING

**Error Scenarios**
- [ ] Stop OpenCode server before starting build
- [ ] Verify error message appears
- [ ] Restart server
- [ ] Verify reconnection works
- [ ] Cancel an in-progress build
- [ ] Verify task returns to TODO

**Performance**
- [ ] Start multiple builds concurrently
- [ ] Verify all builds are tracked separately
- [ ] Verify no UI lag
- [ ] Verify memory usage is reasonable

---

## 9. Implementation Notes

### 9.1 Development Setup

**Prerequisites**
- OpenCode server running on http://localhost:11434
- Agent configuration file (agent.json) in project root
- Build agent defined in agent.json

**Installation**
```bash
npm install
npm run dev
```

### 9.2 Configuration

**agent.json**
```json
{
  "$schema": "./agent-schema.json",
  "agent": {
    "build": {
      "description": "Implements code changes based on specifications",
      "mode": "edit",
      "model": "gpt-4",
      "temperature": 0.7,
      "prompt": "",
      "tools": ["read", "write", "edit", "bash", "grep", "glob"],
      "permissions": {
        "edit": true,
        "bash": true,
        "webfetch": true
      }
    }
  }
}
```

### 9.3 Debugging

**Enable Logging**
```typescript
const DEBUG = true;

function log(message: string, data?: any) {
  if (DEBUG) {
    console.log(`[OpenCode] ${message}`, data || '');
  }
}
```

**Monitor SSE Events**
```typescript
eventSource.addEventListener('*', (event) => {
  console.log('SSE Event:', event.type, event.data);
});
```

### 9.4 Error Recovery Patterns

**Retry Logic for Recoverable Errors**
```typescript
async function retryOperation<T>(
  operation: () => Promise<T>,
  maxAttempts: number = 3,
  delayMs: number = 1000
): Promise<T> {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await operation();
    } catch (error) {
      if (attempt === maxAttempts) throw error;
      
      console.log(`Attempt ${attempt} failed, retrying...`);
      await new Promise(resolve => setTimeout(resolve, delayMs * attempt));
    }
  }
  throw new Error('Max retry attempts exceeded');
}
```

---

## 10. Deliverables

### 10.1 Code Deliverables
- [ ] OpenCode service implementation
- [ ] Build coordinator implementation
- [ ] Connection monitor implementation
- [ ] State management integration
- [ ] Error handling utilities
- [ ] Unit tests for services
- [ ] Integration tests for workflows

### 10.2 Documentation Deliverables
- [ ] API documentation
- [ ] Configuration guide
- [ ] Troubleshooting guide
- [ ] Component integration guide

### 10.3 Testing Deliverables
- [ ] Unit test suite
- [ ] Integration test suite
- [ ] Manual test scenarios
- [ ] Performance benchmarks

---

## 11. Timeline Estimates

### Sprint Breakdown

**Sprint 1: Service Foundation (3 days)**
- Day 1: OpenCode service implementation
- Day 2: Connection monitoring
- Day 3: Unit tests for services

**Sprint 2: Build Coordinator (4 days)**
- Day 1: Build coordinator skeleton
- Day 2: Session management
- Day 3: Progress monitoring
- Day 4: Error handling

**Sprint 3: UI Integration (2 days)**
- Day 1: Start button implementation
- Day 2: Progress display component

**Sprint 4: Testing & Refinement (3 days)**
- Day 1: Integration tests
- Day 2: Manual testing
- Day 3: Bug fixes and polish

**Total Estimated Time:** 12 working days

### Milestones

- **Milestone 1 (Day 3):** OpenCode service functional
- **Milestone 2 (Day 7):** Build coordinator complete
- **Milestone 3 (Day 9):** UI integration working
- **Milestone 4 (Day 12):** Ready for next phase

---

## 12. Risks and Mitigations

### 12.1 Technical Risks

**Risk 1: OpenCode Server Unavailability**
- **Likelihood:** High
- **Impact:** High
- **Mitigation:** Comprehensive error handling, clear user messaging, reconnection logic

**Risk 2: SSE Connection Instability**
- **Likelihood:** Medium
- **Impact:** High
- **Mitigation:** Automatic reconnection, connection monitoring, fallback polling

**Risk 3: Build Agent Timeout**
- **Likelihood:** Medium
- **Impact:** Medium
- **Mitigation:** Timeout handling, progress tracking, cancellation support

**Risk 4: Memory Leaks in Long-Running Sessions**
- **Likelihood:** Low
- **Impact:** High
- **Mitigation:** Proper cleanup, session limits, memory monitoring

### 12.2 Integration Risks

**Risk 5: UI State Synchronization**
- **Likelihood:** Medium
- **Impact:** Medium
- **Mitigation:** Centralized state management, derived stores, careful updates

**Risk 6: Race Conditions in Concurrent Builds**
- **Likelihood:** Low
- **Impact:** High
- **Mitigation:** Session isolation, proper locking, careful state updates

### 12.3 User Experience Risks

**Risk 7: Poor Error Messages**
- **Likelihood:** Medium
- **Impact:** Medium
- **Mitigation:** User-friendly error copy, actionable suggestions, error categorization

**Risk 8: Confusing Progress Display**
- **Likelihood:** Low
- **Impact:** Medium
- **Mitigation:** Clear stage names, meaningful messages, visual indicators

---

## 13. Success Metrics

### 13.1 Technical Metrics
- Build success rate > 90%
- Average build time < 5 minutes
- Error recovery rate > 80%
- Connection uptime > 95%

### 13.2 User Experience Metrics
- Time to start build < 2s
- Progress update latency < 200ms
- Error resolution time < 1 minute
- User satisfaction > 4/5

### 13.3 Code Quality Metrics
- Test coverage > 80%
- Zero critical bugs
- < 3 minor bugs
- Performance targets met

---

## 14. Next Steps

After completion of PRD 2:

1. **Validation Testing** - Conduct thorough testing of build workflow
2. **Performance Tuning** - Optimize for speed and reliability
3. **Documentation** - Complete integration documentation
4. **Handoff to PRD 3** - Begin OpenSpec integration
5. **User Feedback** - Gather feedback on build experience

---

## 15. Appendix

### 15.1 References
- Design Document: E:/specflow.dev/specs/design-document.md
- OpenCode API Documentation: [Link]
- Build Agent Config: agent.json
- PRD 1: UI Implementation

### 15.2 Glossary

- **OpenCode** - AI agent orchestration server
- **Build Agent** - AI agent that implements code changes
- **SSE** - Server-Sent Events for real-time updates
- **Session** - OpenCode execution context
- **Coordinator** - Logic layer managing agent interactions
- **Handoff** - Transferring task control to AI agent

### 15.3 Change Log

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | 2026-01-09 | Initial PRD creation | AI Assistant |

---

**End of PRD 2: OpenCode Build Agent Integration**