# SpecFlow Manager - Testing Strategy Guide

**Version:** 1.0  
**Date:** January 9, 2026  
**Scope:** All PRDs (1-10)  
**Status:** Ready for Implementation

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Testing Philosophy & Principles](#testing-philosophy--principles)
3. [Technology Stack Overview](#technology-stack-overview)
4. [Testing Setup & Configuration](#testing-setup--configuration)
5. [Unit Testing Guide (Vitest)](#unit-testing-guide-vitest)
6. [E2E Testing Guide (Playwright)](#e2e-testing-guide-playwright)
7. [Component Testing Patterns](#component-testing-patterns)
8. [Store Testing Patterns](#store-testing-patterns)
9. [Service Testing Patterns](#service-testing-patterns)
10. [Integration Testing Patterns](#integration-testing-patterns)
11. [E2E Test Scenarios & Workflows](#e2e-test-scenarios--workflows)
12. [Continuous Testing & CI/CD](#continuous-testing--cicd)
13. [Test Data Management](#test-data-management)
14. [Mocking Strategies](#mocking-strategies)
15. [Common Testing Challenges & Solutions](#common-testing-challenges--solutions)
16. [Testing Metrics & Reporting](#testing-metrics--reporting)
17. [Best Practices & Anti-Patterns](#best-practices--anti-patterns)
18. [PRD-Specific Testing Checklists](#prd-specific-testing-checklists)
19. [Testing Templates & Examples](#testing-templates--examples)
20. [Resources & References](#resources--references)

---

## Executive Summary

### Purpose

This testing strategy guide provides a comprehensive, reusable framework for testing SpecFlow Manager across all 10 Product Requirement Documents (PRDs). It establishes patterns, best practices, and workflows that can be applied consistently throughout the project's development lifecycle.

### Objectives

1. **Establish Testing Standards** - Define testing quality metrics and coverage targets
2. **Create Reusable Patterns** - Develop component, store, and service testing templates
3. **Enable Efficient Testing** - Provide guidance for writing tests quickly and effectively
4. **Ensure Quality Assurance** - Define success criteria and validation approaches
5. **Support All PRDs** - Address unique testing needs for UI, backend services, agents, and production features

### Testing Philosophy

**Principles:**
- **Test-First Development:** Write tests alongside code
- **Pyramid Testing:** 70% unit tests, 20% integration tests, 10% E2E tests
- **Test Isolation:** Each test should be independent and focused
- **Fast Feedback:** Test suite should complete in under 2 minutes
- **Comprehensive Coverage:** Test happy paths, edge cases, and error scenarios

**Quality Goals:**
- **Code Coverage:** > 80% for critical paths, > 60% overall
- **Test Reliability:** < 1% flakiness rate
- **Performance Tests:** All page loads under 2s, interactions under 100ms
- **Accessibility Tests:** WCAG AA compliance verified

---

## Technology Stack Overview

### Testing Tools

| Tool | Version | Purpose | Usage |
|-------|----------|---------|--------|
| **Vitest** | Latest | Unit testing, component testing, store testing |
| **Playwright** | Latest | E2E testing, cross-browser testing, visual regression |
| **Testing Library** | @testing-library/svelte | Svelte component testing |
| **Playwright Testing Library** | @playwright/test | User interaction simulation |
| **Coverage Tool** | v8/vite-plugin-coverage | Code coverage reporting |

### Application Stack

| Layer | Technology | Testing Considerations |
|--------|-------------|----------------------|
| **Frontend Framework** | SvelteKit + Svelte 5 | Component isolation, reactivity testing |
| **Language** | TypeScript 5.x | Type safety, strict mode |
| **Styling** | Tailwind CSS 4.x | Visual regression, responsive testing |
| **State Management** | Svelte Stores | Store isolation, derived store testing |
| **Build Tool** | Vite 7.x | Build verification, module testing |
| **Backend Services** | OpenCode, OpenSpec, Git | Service mocking, integration testing |

---

## Testing Setup & Configuration

### Initial Setup Commands

```bash
# Navigate to project root
cd specflow.dev/prds/01-ui-implementation/specflow-ui

# Ensure dependencies are installed
npm install

# Install development dependencies (if not already installed)
npm install -D vitest @vitest/ui @playwright/test @testing-library/svelte @testing-library/user-event jsdom @vitest/coverage-v8
```

### Vitest Configuration

The Vitest configuration is already in `vite.config.ts`:

```typescript
/// <reference types="vite/client" />
import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';

export default defineConfig({
  plugins: [sveltekit()],

  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    include: ['src/**/*.{test,spec}.{js,ts}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      exclude: [
        'node_modules/',
        'src/test/',
        '*.config.*',
        'static/',
        'build/',
        '*.svelte-kit',
        '.svelte-kit/**',
      ],
    },
  },
});
```

### Playwright Configuration

The Playwright configuration is already in `playwright.config.ts`:

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './src/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },
  ],
  webServer: {
    command: 'npm run build && npm run preview',
    url: 'http://localhost:4173',
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
```

### Test Environment Setup

Create `src/test/setup.ts` if not exists:

```typescript
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/svelte';

// Cleanup after each test
afterEach(() => {
  cleanup();
});

// Mock window.matchMedia for responsive design testing
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
  }),
});

// Mock IntersectionObserver for lazy loading components
global.IntersectionObserver = class IntersectionObserver {
  constructor() {
    super();
  }
  disconnect() {}
  observe() {
    return [];
  }
  takeRecords() {
    return [];
  }
  unobserve() {
    return;
  }
} as any;

// Mock fetch for API testing
global.fetch = vi.fn();

// Mock WebSocket/SSE for real-time features
global.WebSocket = class WebSocket {
  constructor() {
    throw new Error('WebSocket not implemented in tests');
  }
} as any;
```

### Package.json Scripts

Ensure these scripts are in `package.json`:

```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:run": "vitest run",
    "test:coverage": "vitest --coverage",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",
    "test:e2e:run": "playwright test --headed",
    "test:e2e:debug": "playwright test --debug",
    "test:e2e:report": "playwright show-report"
  }
}
```

---

## Unit Testing Guide (Vitest)

### Unit Testing Philosophy

Unit tests should focus on testing individual functions, methods, and components in isolation. They should be:
- **Fast:** Run in milliseconds
- **Independent:** No reliance on external systems
- **Deterministic:** Same inputs always produce same outputs
- **Isolated:** Each test tests one thing only

### Component Testing Structure

**File Naming:** `src/lib/components/[ComponentName].test.ts`

**Template:**

```typescript
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import Component from '$lib/components/Component.svelte';
import type { ComponentProps } from '$lib/types/component';

describe('ComponentName', () => {
  // Props setup for tests
  const defaultProps: ComponentProps = {
    // Define default props here
  };

  it('renders correctly with default props', () => {
    render(Component, defaultProps);
    
    // Assertions
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('handles user interactions correctly', async () => {
    const handleClick = vi.fn();
    render(Component, {
      ...defaultProps,
      onclick: handleClick
    });
    
    // User interaction
    const button = screen.getByRole('button');
    await userEvent.click(button);
    
    // Assertions
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('displays correct content based on props', () => {
    const customProps: ComponentProps = {
      ...defaultProps,
      title: 'Custom Title'
    };
    render(Component, customProps);
    
    expect(screen.getByText('Custom Title')).toBeInTheDocument();
  });

  it('handles error states correctly', () => {
    const errorProps: ComponentProps = {
      ...defaultProps,
      error: 'Something went wrong'
    };
    render(Component, errorProps);
    
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('is accessible via keyboard', async () => {
    render(Component, defaultProps);
    
    const button = screen.getByRole('button');
    button.focus();
    
    // Enter key
    await userEvent.keyboard('Enter');
    
    // Assertions
    const dialog = screen.getByRole('dialog');
    expect(dialog).toBeInTheDocument();
  });
});
```

### Store Testing Structure

**File Naming:** `src/lib/stores/[StoreName].test.ts`

**Template:**

```typescript
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { get, subscribe } from 'svelte/store';
import { createStore } from '$lib/stores/store';

describe('StoreName', () => {
  beforeEach(() => {
    // Reset store before each test
    createStore();
  });

  afterEach(() => {
    // Clean up subscriptions
  });

  it('initializes with correct default values', () => {
    const store = createStore();
    const state = get(store);
    
    expect(state).toEqual({
      // Expected default values
      key: 'value'
    });
  });

  it('updates state correctly via actions', () => {
    const store = createStore();
    
    // Call store action
    store.updateValue(newValue);
    
    const state = get(store);
    expect(state.value).toBe(newValue);
  });

  it('derived stores compute correct values', () => {
    const store = createStore();
    
    const derivedStore = derive(store, ($store) => $store.value * 2);
    
    const state = get(derivedStore);
    expect(state).toBe(initialValue * 2);
  });

  it('handles multiple concurrent updates correctly', () => {
    const store = createStore();
    
    // Simulate concurrent updates
    store.updateValue('value1');
    store.updateValue('value2');
    store.updateValue('value3');
    
    const state = get(store);
    expect(state.value).toBe('value3'); // Last update wins
  });

  it('notifies subscribers of changes', () => {
    const store = createStore();
    const updates: any[] = [];
    
    // Subscribe to store
    const unsubscribe = store.subscribe((state) => {
      updates.push(state);
    });
    
    // Trigger update
    store.updateValue('newValue');
    
    // Wait for notification
    await new Promise(resolve => setTimeout(resolve, 0));
    
    unsubscribe();
    
    expect(updates).toHaveLength(2); // Initial + Updated
  });
});
```

### Service Testing Structure

**File Naming:** `src/lib/services/[ServiceName].test.ts`

**Template:**

```typescript
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { OpenCodeService } from '$lib/services/opencode';
import type { HealthCheckResponse, CreateSessionRequest } from '$lib/types/opencode';

describe('OpenCodeService', () => {
  let service: OpenCodeService;
  
  beforeEach(() => {
    // Mock fetch API
    global.fetch = vi.fn();
    service = new OpenCodeService('http://localhost:11434');
  });

  afterEach(() => {
    vi.restoreAll();
  });

  describe('Health Check', () => {
    it('returns healthy status when server is up', async () => {
      const mockResponse: HealthCheckResponse = {
        status: 'healthy',
        version: '1.0.0',
        uptime: 1000,
        agents: ['build', 'test', 'interview']
      };
      
      global.fetch = vi.fn().mockResolvedValueOnce({
        json: async () => mockResponse
      } as Response);
      
      const result = await service.checkHealth();
      
      expect(result).toEqual(mockResponse);
      expect(global.fetch).toHaveBeenCalledWith(
        'http://localhost:11434/api/health',
        expect.objectContaining({
          method: 'GET',
          headers: expect.objectContaining({
            'Content-Type': 'application/json'
          })
        })
      );
    });

    it('throws error when server is down', async () => {
      global.fetch = vi.fn().mockRejectedValueOnce(
        new Error('Failed to fetch')
      );
      
      await expect(service.checkHealth()).rejects.toThrow();
    });

    it('retries on transient failures', async () => {
      let attempts = 0;
      
      global.fetch = vi.fn()
        .mockImplementationOnce(() => {
          attempts++;
          if (attempts < 3) {
            throw new Error('Transient error');
          }
          return Promise.resolve({
            ok: true,
            json: async () => ({ status: 'healthy' })
          } as Response);
        })
        .mockImplementationOnce(() => {
          return Promise.resolve({
            ok: true,
            json: async () => ({ status: 'healthy' })
          } as Response);
        });
      
      const result = await service.checkHealth();
      
      expect(attempts).toBe(3); // Should retry 3 times
      expect(result.status).toBe('healthy');
    });
  });

  describe('Session Management', () => {
    it('creates session successfully', async () => {
      const request: CreateSessionRequest = {
        title: 'Test Session',
        agent: 'build'
      };
      
      const mockResponse = {
        sessionId: 'session-123',
        status: 'created'
      };
      
      global.fetch = vi.fn().mockResolvedValueOnce({
        json: async () => mockResponse
      } as Response);
      
      const result = await service.createSession(request);
      
      expect(result.sessionId).toBe('session-123');
      expect(result.status).toBe('created');
    });

    it('handles session creation errors', async () => {
      const request: CreateSessionRequest = {
        title: 'Test Session',
        agent: 'build'
      };
      
      global.fetch = vi.fn().mockRejectedValueOnce({
        json: async () => ({ error: 'Invalid request' })
      } as Response);
      
      await expect(service.createSession(request)).rejects.toThrow();
    });
  });

  describe('Message Sending', () => {
    it('sends message to agent successfully', async () => {
      const mockResponse = {
        messageId: 'msg-123',
        status: 'queued'
      };
      
      global.fetch = vi.fn().mockResolvedValueOnce({
        json: async () => mockResponse
      } as Response);
      
      const result = await service.sendMessage({
        sessionID: 'session-123',
        agent: 'build',
        parts: [{ type: 'text', text: 'Hello agent' }]
      });
      
      expect(result.messageId).toBe('msg-123');
      expect(result.status).toBe('queued');
    });
  });
});
```

### Running Unit Tests

```bash
# Run all unit tests
npm test

# Run tests in watch mode (for development)
npm test -- --watch

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test ConnectionStatus.test.ts

# Run tests matching pattern
npm test -- --grep "Component"

# Show coverage in HTML format
npm run test:coverage
```

---

## E2E Testing Guide (Playwright)

### E2E Testing Philosophy

E2E tests simulate real user interactions and verify the application works as expected in a browser. They should:
- **Cover User Journeys:** Test complete workflows from start to finish
- **Cross-Browser:** Test in Chromium, Firefox, and WebKit/Safari
- **Mobile-Responsive:** Test on different screen sizes
- **Visual Regression:** Ensure UI doesn't unexpectedly change
- **Performance:** Verify load times and interaction speeds

### Test File Structure

**File Naming:** `src/e2e/[FeatureName].spec.ts`

**Template:**

```typescript
import { test, expect } from '@playwright/test';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to application before each test
    await page.goto('http://localhost:5173');
    
    // Wait for app to be ready
    await page.waitForLoadState('networkidle');
  });

  test.afterEach(async ({ page }) => {
    // Clean up state between tests
    await page.evaluate(() => {
      localStorage.clear();
    });
  });

  test('complete user workflow', async ({ page }) => {
    // Step 1: Create task
    await page.click('[data-testid="create-task-button"]');
    await page.waitForSelector('[role="dialog"]');
    
    // Step 2: Fill in form
    await page.fill('[data-testid="task-title"]', 'New Task');
    await page.fill('[data-testid="task-description"]', 'Task description');
    await page.selectOption('[data-testid="task-type"]', 'feature');
    await page.selectOption('[data-testid="task-priority"]', 'medium');
    
    // Step 3: Submit form
    await page.click('[data-testid="submit-task"]');
    
    // Step 4: Verify task appears
    await expect(page.locator('text=New Task')).toBeVisible();
    
    // Step 5: Move task to TODO
    const task = page.locator('text=New Task').first();
    await task.dragTo(page.locator('[data-testid="stage-TODO"]'));
    
    // Step 6: Verify task moved
    await expect(page.locator('[data-testid="stage-TODO"]').toContainText('New Task'));
    await expect(page.locator('[data-testid="stage-DRAFT"]')).not.toContainText('New Task');
  });

  test('handles errors gracefully', async ({ page }) => {
    // Try to create task with invalid data
    await page.click('[data-testid="create-task-button"]');
    await page.fill('[data-testid="task-title"]', ''); // Empty title
    
    // Submit form
    await page.click('[data-testid="submit-task"]');
    
    // Verify error message appears
    await expect(page.getByText(/must be at least/i)).toBeVisible();
    await expect(page.getByRole('alert')).toBeVisible();
  });

  test('is keyboard accessible', async ({ page }) => {
    // Navigate through interface using keyboard only
    await page.keyboard.press('Tab'); // Move to create button
    await page.keyboard.press('Enter'); // Click button
    
    // Fill form
    await page.keyboard.type('New Task');
    await page.keyboard.press('Tab');
    await page.keyboard.type('Task description');
    await page.keyboard.press('Tab');
    await page.keyboard.type('feature');
    
    // Submit
    await page.keyboard.press('Enter');
    
    // Verify task created
    await expect(page.locator('text=New Task')).toBeVisible();
  });

  test('responsive design - mobile', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('http://localhost:5173');
    
    // Verify stages stack vertically
    const stages = page.locator('[data-testid^="stage-"]');
    const stageCount = await stages.count();
    expect(stageCount).toBe(7);
    
    // Verify first stage is at top
    const firstStage = stages.first();
    const boundingBox = await firstStage.boundingBox();
    expect(boundingBox.y).toBeLessThan(100); // Near top
  });

  test('responsive design - tablet', async ({ page }) => {
    // Set tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('http://localhost:5173');
    
    // Verify stages are in grid layout
    const stages = page.locator('[data-testid^="stage-"]');
    const firstStage = stages.first();
    const secondStage = stages.nth(1);
    
    const box1 = await firstStage.boundingBox();
    const box2 = await secondStage.boundingBox();
    
    expect(box1.x).toBeLessThan(box2.x); // Horizontal layout
    expect(box1.y).toBe(box2.y); // Same row
  });

  test('visual regression', async ({ page }) => {
    // Take initial screenshot
    await page.screenshot({ path: 'screenshots/initial.png' });
    
    // Navigate to Kanban board
    await page.goto('http://localhost:5173');
    
    // Take screenshot after navigation
    await page.screenshot({ path: 'screenshots/kanban-board.png', fullPage: true });
    
    // Verify key elements are present
    await expect(page.getByRole('heading', { name: 'Kanban Board' })).toBeVisible();
    await expect(page.getByRole('complementary', { name: 'Create Task' })).toBeVisible();
  });

  test('performance - page load time', async ({ page }) => {
    const startTime = Date.now();
    
    await page.goto('http://localhost:5173');
    
    // Wait for page to be fully loaded
    await page.waitForLoadState('networkidle');
    
    const endTime = Date.now();
    const loadTime = endTime - startTime;
    
    // Page should load in less than 2 seconds
    expect(loadTime).toBeLessThan(2000);
  });

  test('accessibility - screen reader support', async ({ page }) => {
    await page.goto('http://localhost:5173');
    
    // Verify ARIA labels are present
    const createButton = page.getByRole('button', { name: 'Create Task' });
    await expect(createButton).toHaveAccessibleName();
    
    const stageHeaders = page.getByRole('columnheader');
    const stageHeader = stageHeaders.first();
    await expect(stageHeader).toHaveAttribute('aria-label');
    
    // Verify live regions are announced
    const dialog = page.getByRole('dialog');
    await expect(dialog).toHaveAttribute('aria-live');
  });
});
```

### Running E2E Tests

```bash
# Run all E2E tests (headless)
npm run test:e2e

# Run E2E tests with UI (headed mode)
npm run test:e2e:ui

# Run E2E tests in debug mode
npm run test:e2e:debug

# Run specific E2E test file
npm run test:e2e -- kanban-workflow.spec.ts

# Run E2E tests matching pattern
npm run test:e2e -- --grep "create task"

# Show test report
npm run test:e2e:report
```

---

## Component Testing Patterns

### Testing Components

#### Pattern 1: Prop Testing

**When to Use:** Testing how components behave with different prop values

**Best Practices:**
- Test all prop variations
- Test edge cases (empty, null, max values)
- Test prop defaults
- Test prop validation

**Example:**

```typescript
describe('TaskCard - Props', () => {
  it('renders with minimal props', () => {
    render(TaskCard, {
      task: {
        id: 'task-1',
        title: 'Test Task',
        description: 'Test',
        type: 'feature',
        stage: 'TODO',
        spec: 'auth',
        priority: 'medium',
        assignee: null,
        progress: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      onDragStart: () => {},
      onClick: () => {}
    });
    
    expect(screen.getByText('Test Task')).toBeInTheDocument();
    expect(screen.getByText('Test')).toBeVisible();
  });

  it('renders with all props populated', () => {
    render(TaskCard, {
      task: {
        id: 'task-2',
        title: 'Complete Task',
        description: 'Complete task description',
        type: 'bug',
        stage: 'IN_PROGRESS',
        spec: 'checkout',
        priority: 'high',
        assignee: 'dev-1',
        progress: 45,
        createdAt: new Date('2026-01-08'),
        updatedAt: new Date('2026-01-09'),
        tags: ['urgent', 'frontend']
      },
      onDragStart: () => {},
      onClick: () => {}
    });
    
    expect(screen.getByText('Complete Task')).toBeInTheDocument();
    expect(screen.getByText('Complete task description')).toBeInTheDocument();
    expect(screen.getByText('45%')).toBeInTheDocument();
    expect(screen.getByText('dev-1')).toBeInTheDocument();
    expect(screen.getByText(/urgent/)).toBeInTheDocument();
  });
});
```

#### Pattern 2: User Interaction Testing

**When to Use:** Testing click, input, drag-and-drop, and keyboard events

**Best Practices:**
- Use Testing Library's userEvent for complex interactions
- Test event propagation (stopPropagation)
- Test event handlers are called correctly
- Test keyboard accessibility

**Example:**

```typescript
describe('TaskCard - User Interactions', () => {
  it('triggers click handler when clicked', () => {
    const onClick = vi.fn();
    render(TaskCard, {
      task: mockTask,
      onClick
    });
    
    const card = screen.getByTestId('task-card-task-1');
    fireEvent.click(card);
    
    expect(onClick).toHaveBeenCalledWith(mockTask);
  });

  it('triggers drag start handler when dragged', () => {
    const onDragStart = vi.fn();
    render(TaskCard, {
      task: mockTask,
      onDragStart
    });
    
    const card = screen.getByTestId('task-card-task-1');
    fireEvent.dragStart(card);
    
    expect(onDragStart).toHaveBeenCalledWith(mockTask.id);
  });

  it('triggers drag start with dataTransfer', () => {
    const onDragStart = vi.fn();
    render(TaskCard, {
      task: mockTask,
      onDragStart
    });
    
    const card = screen.getByTestId('task-card-task-1');
    
    // Simulate drag start
    fireEvent(card, new DragEvent('dragstart', {
      bubbles: true,
      cancelable: true,
      dataTransfer: new DataTransfer()
    }));
    
    expect(onDragStart).toHaveBeenCalled();
  });

  it('is accessible via keyboard', () => {
    const onClick = vi.fn();
    render(TaskCard, {
      task: mockTask,
      onClick
    });
    
    const card = screen.getByTestId('task-card-task-1');
    card.focus();
    
    fireEvent.keyDown(card, { key: 'Enter' });
    
    expect(onClick).toHaveBeenCalledWith(mockTask);
  });
});
```

#### Pattern 3: Conditional Rendering

**When to Use:** Testing that components show/hide content based on state

**Best Practices:**
- Test all possible states
- Test state transitions
- Test empty states
- Test loading states

**Example:**

```typescript
describe('TaskCard - Conditional Rendering', () => {
  it('shows progress bar when task is in progress', () => {
    render(TaskCard, {
      task: {
        ...mockTask,
        stage: 'IN_PROGRESS',
        progress: 45
      },
      onDragStart: () => {},
      onClick: () => {}
    });
    
    expect(screen.getByRole('progressbar')).toBeInTheDocument();
    expect(screen.getByText('45%')).toBeInTheDocument();
  });

  it('shows complete checkmark when task is done', () => {
    render(TaskCard, {
      task: {
        ...mockTask,
        stage: 'DONE',
        progress: 100
      },
      onDragStart: () => {},
      onClick: () => {}
    });
    
    expect(screen.getByText('✓')).toBeInTheDocument();
  });

  it('hides action button when task is in non-action stage', () => {
    render(TaskCard, {
      task: {
        ...mockTask,
        stage: 'DRAFT'
      },
      onDragStart: () => {},
      onClick: () => {}
    });
    
    const actionButton = screen.queryByRole('button');
    expect(actionButton).not.toBeInTheDocument();
  });
});
```

#### Pattern 4: Error State Testing

**When to Use:** Testing how components display and handle errors

**Best Practices:**
- Test error message display
- Test error state styling
- Test error recovery actions
- Test error boundary handling

**Example:**

```typescript
describe('CreateCardModal - Error Handling', () => {
  it('displays error message when validation fails', async () => {
    render(CreateCardModal, {
      isOpen: true,
      initialStage: 'TODO',
      onclose: () => {}
    });
    
    // Try to submit empty form
    const submitButton = screen.getByRole('button', { name: 'Create Task' });
    await userEvent.click(submitButton);
    
    // Verify error message
    await expect(screen.getByText('Title must be at least 3 characters')).toBeVisible();
    
    // Verify submit button is disabled
    await expect(submitButton).toBeDisabled();
  });

  it('shows loading spinner during submission', async () => {
    const { rerender } = render(CreateCardModal);
    
    rerender({ isOpen: true });
    
    // Simulate async submission
    const submitButton = screen.getByRole('button', { name: 'Create Task' });
    await userEvent.click(submitButton);
    
    // Verify loading spinner
    await expect(screen.getByTestId('spinner')).toBeInTheDocument();
  });
});
```

---

## Store Testing Patterns

### Testing Approach

Stores should be tested for:
- **State initialization** - Correct default values
- **Actions** - Store methods update state correctly
- **Derived stores** - Computed values are accurate
- **Subscriptions** - Listeners receive updates
- **Concurrent updates** - Race conditions handled correctly

### Unit Tests for Stores

```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { get, subscribe } from 'svelte/store';
import { tasks } from '$lib/stores/tasks';
import { mockTasks } from '$lib/utils/mock-data';

describe('Tasks Store - State Management', () => {
  beforeEach(() => {
    // Reset store to initial state before each test
    tasks.setTasks([...mockTasks]);
  });

  it('initializes with mock tasks', () => {
    const state = get(tasks);
    expect(state.tasks).toHaveLength(10);
  });

  it('can add a new task', () => {
    const initialCount = get(tasks).tasks.length;
    
    const newTask = {
      id: 'new-task-1',
      title: 'New Task',
      description: 'New description',
      type: 'feature',
      stage: 'DRAFT',
      spec: 'auth',
      priority: 'medium',
      assignee: null,
      progress: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    tasks.addTask(newTask);
    
    const state = get(tasks);
    expect(state.tasks).toHaveLength(initialCount + 1);
    expect(state.tasks.find(t => t.id === 'new-task-1')).toEqual(newTask);
  });

  it('can update an existing task', () => {
    const taskId = mockTasks[0].id;
    const updates = {
      title: 'Updated Title'
    };
    
    tasks.updateTask(taskId, updates);
    
    const state = get(tasks);
    const updatedTask = state.tasks.find(t => t.id === taskId);
    
    expect(updatedTask?.title).toBe('Updated Title');
  });

  it('can delete a task', () => {
    const taskId = mockTasks[0].id;
    const initialCount = get(tasks).tasks.length;
    
    tasks.deleteTask(taskId);
    
    const state = get(tasks);
    expect(state.tasks).toHaveLength(initialCount - 1);
    expect(state.tasks.find(t => t.id === taskId)).toBeUndefined();
  });

  it('can move a task between stages', () => {
    const taskId = mockTasks[0].id;
    const newStage = 'IN_PROGRESS';
    
    tasks.moveTask(taskId, newStage);
    
    const state = get(tasks);
    const movedTask = state.tasks.find(t => t.id === taskId);
    
    expect(movedTask?.stage).toBe(newStage);
  });

  it('notifies subscribers of state changes', () => {
    const updates: any[] = [];
    
    const unsubscribe = tasks.subscribe((state) => {
      updates.push(state);
    });
    
    tasks.addTask({
      id: 'new-task',
      title: 'New',
      description: 'New',
      type: 'feature',
      stage: 'DRAFT',
      spec: 'auth',
      priority: 'medium',
      assignee: null,
      progress: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    
    // Wait for update
    await new Promise(resolve => setTimeout(resolve, 10));
    
    unsubscribe();
    
    expect(updates.length).toBeGreaterThan(1); // Initial + Add
  });
});
```

### Derived Store Testing

```typescript
import { describe, it, expect } from 'vitest';
import { get } from 'svelte/store';
import { tasks, filteredTasks, tasksByStage, taskCounts } from '$lib/stores/tasks';

describe('Tasks Store - Derived Stores', () => {
  beforeEach(() => {
    tasks.setFilters({
      type: null,
      status: null,
      spec: null,
      priority: null,
      search: ''
    });
  });

  it('filteredTasks returns all tasks when no filters applied', () => {
    const result = get(filteredTasks);
    expect(result).toHaveLength(10);
  });

  it('filteredTasks filters by task type', () => {
    tasks.setFilters({ type: 'bug' as any });
    
    const result = get(filteredTasks);
    
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(task => task.type === 'bug')).toBe(true);
  });

  it('filteredTasks filters by stage', () => {
    tasks.setFilters({ status: 'TODO' as any });
    
    const result = get(filteredTasks);
    
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(task => task.stage === 'TODO')).toBe(true);
  });

  it('filteredTasks combines multiple filters', () => {
    tasks.setFilters({
      type: 'feature' as any,
      status: 'TODO' as any,
      priority: 'high' as any
    });
    
    const result = get(filteredTasks);
    
    expect(result.every(task => {
      return task.type === 'feature' &&
             task.stage === 'TODO' &&
             task.priority === 'high';
    })).toBe(true);
  });

  it('tasksByStage groups tasks correctly by stage', () => {
    const result = get(tasksByStage);
    
    const stages = ['DRAFT', 'TODO', 'IN_PROGRESS', 'TESTING', 'REVIEW', 'DONE', 'CLOSED'];
    
    stages.forEach(stage => {
      expect(result[stage]).toBeDefined();
      expect(Array.isArray(result[stage])).toBe(true);
    });
  });

  it('taskCounts returns correct counts per stage', () => {
    const result = get(taskCounts);
    
    // Count tasks in each stage
    const stages = ['DRAFT', 'TODO', 'IN_PROGRESS', 'TESTING', 'REVIEW', 'DONE', 'CLOSED'];
    
    stages.forEach(stage => {
      expect(result[stage]).toBeGreaterThanOrEqual(0);
    });
  });

  it('derived stores update when base store changes', () => {
    const initialTODOCount = get(taskCounts).TODO;
    
    // Add a TODO task
    tasks.addTask({
      id: 'new-task',
      title: 'New Task',
      description: 'New',
      type: 'feature',
      stage: 'TODO',
      spec: 'auth',
      priority: 'medium',
      assignee: null,
      progress: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    });
    
    const newTODOCount = get(taskCounts).TODO;
    
    expect(newTODOCount).toBe(initialTODOCount + 1);
  });
});
```

---

## Service Testing Patterns

### Testing Approach

Services should be tested for:
- **API Integration** - Correct HTTP requests to external services
- **Error Handling** - Proper error propagation and recovery
- **Data Transformation** - Correct parsing and formatting of responses
- **Configuration** - Proper initialization with custom URLs

### Unit Tests for Services

```typescript
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { OpenCodeService } from '$lib/services/opencode';
import type { HealthCheckResponse } from '$lib/types/opencode';

describe('OpenCodeService', () => {
  let service: OpenCodeService;
  
  beforeEach(() => {
    // Mock fetch API
    global.fetch = vi.fn();
    service = new OpenCodeService('http://localhost:11434');
  });

  afterEach(() => {
    vi.restoreAll();
  });

  describe('Health Check', () => {
    it('returns healthy status when server is up', async () => {
      const mockResponse: HealthCheckResponse = {
        status: 'healthy',
        version: '1.0.0',
        uptime: 1000,
        agents: ['build', 'test', 'interview']
      };
      
      global.fetch = vi.fn().mockResolvedValueOnce({
        json: async () => mockResponse
      } as Response);
      
      const result = await service.checkHealth();
      
      expect(result).toEqual(mockResponse);
    });
  });

  describe('Session Management', () => {
    it('creates session with correct parameters', async () => {
      global.fetch = vi.fn().mockResolvedValueOnce({
        json: async () => ({
          sessionId: 'session-123',
          status: 'created'
        })
      } as Response);
      
      const result = await service.createSession({
        title: 'Test Session',
        agent: 'build'
      });
      
      expect(result.sessionId).toBe('session-123');
      expect(global.fetch).toHaveBeenCalledWith(
        'http://localhost:11434/api/sessions',
        expect.objectContaining({
          method: 'POST',
          headers: expect.objectContaining({
            'Content-Type': 'application/json'
          })
        })
      );
    });
  });
});
```

### Integration Tests for Services

```typescript
import { describe, test, expect } from '@playwright/test';
import { OpenCodeService } from '$lib/services/opencode';

test.describe('OpenCodeService Integration', () => {
  test.beforeEach(async ({ page }) => {
    // Initialize service
    const service = new OpenCodeService('http://localhost:11434');
    
    // Mock OpenCode server responses
    await page.route('http://localhost:11434/api/health', async route => {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          status: 'healthy',
          version: '1.0.0',
          uptime: 1000,
          agents: ['build', 'test', 'interview']
        })
      });
    });
    
    await page.goto('http://localhost:5173');
  });

  test('application displays healthy status when OpenCode is up', async ({ page }) => {
    // Wait for health check to complete
    await page.waitForTimeout(1000);
    
    // Verify connection status shows as connected
    const statusIndicator = page.getByTestId('connection-status-indicator');
    await expect(statusIndicator).toHaveClass(/bg-green-500/);
  });

  test('application displays unhealthy status when OpenCode is down', async ({ page }) => {
    // Mock server error
    await page.route('http://localhost:11434/api/health', async route => {
      return route.fulfill({
        status: 500
      });
    });
    
    await page.reload();
    
    // Verify connection status shows as error
    const statusIndicator = page.getByTestId('connection-status-indicator');
    await expect(statusIndicator).toHaveClass(/bg-red-500/);
  });
});
```

---

## Integration Testing Patterns

### Testing Approach

Integration tests verify that multiple components and services work together correctly. They should test:
- **Complete Workflows** - Full user journeys across multiple components
- **Data Flow** - Data flows correctly through stores and services
- **State Synchronization** - UI stays in sync with backend state
- **Error Recovery** - Application handles errors gracefully

### E2E Integration Tests

```typescript
import { test, expect } from '@playwright/test';

test.describe('Kanban Board Workflow', () => {
  test('complete task creation and movement workflow', async ({ page }) => {
    // Navigate to application
    await page.goto('http://localhost:5173');
    
    // Step 1: Create new task
    await page.click('[data-testid="create-task-button"]');
    await page.waitForSelector('[role="dialog"]');
    
    // Fill in form
    await page.fill('[data-testid="task-title"]', 'Integration Test Task');
    await page.fill('[data-testid="task-description"]', 'Test creating integration task');
    await page.selectOption('[data-testid="task-type"]', 'feature');
    await page.selectOption('[data-testid="task-priority"]', 'medium');
    await page.selectOption('[data-testid="task-spec"]', 'auth');
    
    // Submit form
    await page.click('[data-testid="submit-task"]');
    
    // Wait for task creation
    await expect(page.locator('text=Integration Test Task')).toBeVisible();
    
    // Step 2: Move task to TODO stage
    const task = page.locator('text=Integration Test Task').first();
    await task.dragTo(page.locator('[data-testid="stage-TODO"]'));
    
    // Verify task moved
    await expect(page.locator('[data-testid="stage-TODO"]')).toContainText('Integration Test Task');
  });

  test('complete build agent workflow', async ({ page }) => {
    // Mock OpenCode server
    await page.route('http://localhost:11434/api/sessions', async route => {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          sessionId: 'session-123',
          status: 'created'
        })
      });
    });
    
    await page.route('http://localhost:11434/api/sessions/session-123/messages', async route => {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({
          messageId: 'msg-123',
          status: 'queued'
        })
      });
    });
    
    // Mock SSE progress updates
    await page.route('http://localhost:11434/api/sessions/session-123/events', async route => {
      return route.fulfill({
        status: 200,
        contentType: 'text/event-stream',
        body: 'event: progress\ndata: {"percentage": 25}\nevent: progress\ndata: {"percentage": 50}\nevent: progress\ndata: {"percentage": 75}\nevent: progress\ndata: {"percentage": 100}\n'
      });
    });
    
    // Navigate and start build
    await page.goto('http://localhost:5173');
    
    // Click start on TODO task
    const taskCard = page.locator('[data-testid="task-card-build-task"]').first();
    await taskCard.click();
    
    // Wait for session creation
    await page.waitForTimeout(500);
    
    // Click Start button
    await page.click('[data-testid="start-build-button"]');
    
    // Wait for progress updates
    await page.waitForSelector('[data-testid="progress-75"]');
    
    // Verify progress is displayed
    const progressBar = page.getByTestId('progress-bar');
    await expect(progressBar).toHaveStyle('width: 75%');
    
    // Verify task moved to IN_PROGRESS
    await expect(page.locator('[data-testid="stage-IN_PROGRESS"]')).toContainText('Build Task');
  });
});
```

---

## E2E Test Scenarios & Workflows

### Core Workflows to Test

#### Workflow 1: Task Creation
- Create task in DRAFT stage
- Fill in all required fields
- Validate form submission
- Verify task appears in DRAFT stage
- Verify error messages for invalid inputs

#### Workflow 2: Task Movement
- Move task between stages
- Verify task appears in new stage
- Verify task disappears from old stage
- Test drag-and-drop between all stages
- Test action buttons (Start, Complete, Submit, Approve)
- Verify stage counts update

#### Workflow 3: Task Editing
- Open task details drawer
- Click edit button
- Modify task information
- Save changes
- Verify updates are reflected in UI

#### Workflow 4: Task Deletion
- Open task details drawer
- Click delete button
- Confirm deletion
- Verify task is removed
- Verify task disappears from all views

#### Workflow 5: Filtering
- Apply type filter
- Apply priority filter
- Apply spec filter
- Apply search filter
- Combine multiple filters
- Verify only matching tasks are displayed
- Reset filters and verify all tasks return

#### Workflow 6: Build Agent Integration (PRD 2)
- Create task in TODO stage
- Click "Start" to hand off to build agent
- Verify session is created with OpenCode
- Monitor progress updates via SSE
- Verify progress bar updates
- Verify task moves to IN PROGRESS
- Verify task moves to TESTING on completion
- Handle build errors gracefully

#### Workflow 7: Code Review
- Move task to REVIEW stage
- Open code review section
- Review files changed
- Approve or reject changes
- Verify task moves to DONE or TESTING
- Verify merge button appears

#### Workflow 8: OpenCode Connection
- Load application with OpenCode server running
- Verify connection status shows as connected
- Verify agent availability is displayed
- Reload application with server down
- Verify connection status shows as error
- Verify error message appears
- Test reconnection on server recovery

### E2E Test Templates

```typescript
import { test, expect } from '@playwright/test';

test.describe('Task Management Workflow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
    // Reset application state
    await page.evaluate(() => {
      localStorage.clear();
    });
  });

  test('should create and manage tasks', async ({ page }) => {
    // Create task
    await page.click('[data-testid="create-task-button"]');
    await page.fill('[data-testid="task-title"]', 'Test Task');
    await page.fill('[data-testid="task-description"]', 'Test description');
    await page.selectOption('[data-testid="task-type"]', 'feature');
    await page.selectOption('[data-testid="task-priority"]', 'medium');
    await page.click('[data-testid="submit-task"]');
    
    // Verify task created
    await expect(page.locator('text=Test Task')).toBeVisible();
    
    // Move task
    const task = page.locator('text=Test Task').first();
    await task.dragTo(page.locator('[data-testid="stage-TODO"]'));
    
    // Edit task
    await task.click();
    await page.click('[data-testid="edit-task-button"]');
    await page.fill('[data-testid="task-title-input"]', 'Updated Task');
    await page.click('[data-testid="save-task-button"]');
    
    // Verify task updated
    await expect(page.locator('text=Updated Task')).toBeVisible();
    
    // Delete task
    await page.click('[data-testid="delete-task-button"]');
    await page.click('[data-testid="confirm-delete-button"]');
    
    // Verify task deleted
    await expect(page.locator('text=Updated Task')).not.toBeVisible();
  });
});
```

---

## Continuous Testing & CI/CD

### GitHub Actions Configuration

Create `.github/workflows/test.yml`:

```yaml
name: Tests

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  unit-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
      - run: npm ci
      - run: npm test
      - name: Upload coverage reports
        uses: codecov/codecov-action@v4
        with:
          files: ./coverage/
          flags: upload-flags

  e2e-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '18'
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm run test:e2e
      - name: Upload test results
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 30

  coverage:
    permissions:
      pull-requests: write
    runs-on: ubuntu-latest
    needs: unit-tests
    steps:
      - name: Upload coverage to Codecov
        uses: codecov/codecov-action@v4
        with:
          files: ./coverage/
          flags: upload-flags
          token: ${{ secrets.CODECOV_TOKEN }}
```

### Local Pre-Commit Hook

Create `.husky/pre-commit`:

```bash
#!/bin/sh
# Run unit tests before commit
npm run test

# Check if tests passed
if [ $? -ne 0 ]; then
  echo "Tests failed. Please fix before committing."
  exit 1
fi

# Run type checking
npm run check

# Check if type checking passed
if [ $? -ne 0 ]; then
  echo "Type checking failed. Please fix before committing."
  exit 1
fi

# Run build
npm run build

# Check if build succeeded
if [ $? -ne 0 ]; then
  echo "Build failed. Please fix before committing."
  exit 1
fi
```

---

## Test Data Management

### Mock Data Strategy

**Philosophy:**
- Use realistic data that mirrors production scenarios
- Cover edge cases and boundary conditions
- Make data reusable across tests
- Keep data maintainable and organized

### Mock Data Examples

```typescript
// src/test/mocks/taskMocks.ts

import type { TaskCard } from '$lib/types/task';

export const mockTasks: TaskCard[] = [
  {
    id: 'task-1',
    title: 'Add Remember Me Checkbox',
    description: 'Implement a "Remember Me" checkbox on login form to extend user session duration.',
    type: 'feature',
    stage: 'TODO',
    spec: 'auth',
    priority: 'medium',
    assignee: 'dev-1',
    progress: 0,
    createdAt: new Date('2026-01-08T09:00:00Z'),
    updatedAt: new Date('2026-01-09T10:30:00Z'),
    tags: ['security', 'ux', 'frontend']
  },
  {
    id: 'task-2',
    title: 'Fix Bug #123: Checkout Validation',
    description: 'Users can proceed to payment without validating required fields.',
    type: 'bug',
    stage: 'IN_PROGRESS',
    spec: 'checkout',
    priority: 'high',
    assignee: 'dev-2',
    progress: 45,
    status: 'implementing validation',
    createdAt: new Date('2026-01-07T14:00:00Z'),
    updatedAt: new Date('2026-01-09T11:15:00Z'),
    tags: ['bug', 'validation', 'urgent']
  },
  {
    id: 'task-3',
    title: 'Implement Two-Factor Authentication',
    description: 'Add 2FA support using TOTP for enhanced security.',
    type: 'feature',
    stage: 'TESTING',
    spec: 'auth',
    priority: 'critical',
    assignee: 'dev-3',
    progress: 80,
    createdAt: new Date('2026-01-05T10:00:00Z'),
    updatedAt: new Date('2026-01-09T12:00:00Z'),
    tags: ['security', 'feature', '2fa']
  },
];

export const createMockTask = (overrides?: Partial<TaskCard>): TaskCard => ({
  id: `task-${Math.random().toString(36).substr(2, 9)}`,
  title: 'Test Task',
  description: 'Test task description',
  type: 'feature',
  stage: 'TODO',
  spec: 'auth',
  priority: 'medium',
  assignee: null,
  progress: 0,
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides
});

export const getTasksByStage = (stage: string): TaskCard[] => {
  return mockTasks.filter(task => task.stage === stage);
};

export const getTasksByType = (type: string): TaskCard[] => {
  return mockTasks.filter(task => task.type === type);
};

export const getTasksByPriority = (priority: string): TaskCard[] => {
  return mockTasks.filter(task => task.priority === priority);
};

export const getTaskById = (id: string): TaskCard | undefined => {
  return mockTasks.find(task => task.id === id);
};
```

---

## Common Testing Challenges & Solutions

### Challenge 1: Flaky Tests

**Problem:** Tests pass sometimes but fail randomly due to timing issues, race conditions, or asynchronous operations.

**Solutions:**
- Use proper `async/await` patterns
- Add explicit waits using `waitFor` or `waitForTimeout`
- Use retry logic for transient failures
- Avoid time-based assertions

**Example:**

```typescript
// Bad: Time-based assertion
it('loads data correctly', async () => {
  loadTasks();
  await new Promise(resolve => setTimeout(resolve, 100));
  expect(screen.getByText('Task 1')).toBeInTheDocument();
});

// Good: Explicit wait
it('loads data correctly', async () => {
  loadTasks();
  await waitFor(() => screen.getByText('Task 1'), { timeout: 5000 });
  expect(screen.getByText('Task 1')).toBeInTheDocument();
});
```

### Challenge 2: Test Isolation

**Problem:** Tests interfere with each other when they share state or DOM elements.

**Solutions:**
- Clean up state between tests in `beforeEach`
- Use unique test IDs and data-testid attributes
- Mock external services independently
- Use fresh render for each test

**Example:**

```typescript
describe('Component', () => {
  let container: HTMLElement;

  beforeEach(() => {
    // Create fresh container for each test
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    // Clean up DOM after each test
    document.body.removeChild(container);
  });
});
```

### Challenge 3: Asynchronous Testing

**Problem:** Testing code with promises, timeouts, or async operations can be tricky.

**Solutions:**
- Use `async/await` throughout
- Return promises from async functions
- Use `waitFor` for dynamic content
- Test both success and error paths

**Example:**

```typescript
it('handles async operations correctly', async () => {
  // Good: Async/await pattern
  await component.loadAsyncData();
  expect(component.isLoading).toBe(false);
  expect(component.data).toEqual(expectedData);
});

it('handles async errors', async () => {
  // Good: Test rejection
  await expect(component.loadData()).rejects.toThrow('Error message');
});
```

### Challenge 4: Testing Svelte Reactivity

**Problem:** Svelte 5 runes ($state, $derived, $effect) work differently than Svelte stores.

**Solutions:**
- Use `$state` for primitive values
- Use `$derived` for computed values
- Use `$effect` for side effects
- Test that reactivity updates UI correctly

**Example:**

```typescript
describe('Component Reactivity', () => {
  it('updates UI when state changes', async () => {
    const { getByTestId } = render(Component);
    
    // Get initial value
    const initialText = getByTestId('value').textContent;
    
    // Trigger state change
    const button = getByTestId('update-button');
    await button.click();
    
    // Wait for update
    await waitFor(() => getByTestId('value').textContent !== initialText);
    
    const updatedText = getByTestId('value').textContent;
    expect(updatedText).toBe('Updated Value');
  });
});
```

### Challenge 5: Testing Drag-and-Drop

**Problem:** Drag-and-drop interactions involve native browser APIs that can be tricky to simulate.

**Solutions:**
- Use `userEvent.click()` and `userEvent.upload()` for drag operations
- Test drop zones explicitly
- Verify drag effects and classes
- Test accessibility of drag operations

**Example:**

```typescript
describe('Drag and Drop', () => {
  it('moves task to correct stage', async ({ page }) => {
    const task = page.locator('[data-testid="task-card-task-1"]');
    const targetStage = page.locator('[data-testid="stage-TODO"]');
    
    // Simulate drag and drop
    await task.dragTo(targetStage);
    
    // Verify task moved
    await expect(targetStage).toContainText('Task 1');
  });

  it('provides visual feedback during drag', async ({ page }) => {
    const task = page.locator('[data-testid="task-card-task-1"]');
    
    // Start drag
    await task.dragTo(page.locator('[data-testid="stage-IN_PROGRESS"]'));
    
    // Verify drag class is applied
    await expect(task).toHaveClass(/cursor-grabbing/);
  });
});
```

### Challenge 6: Mocking External Services

**Problem:** Tests shouldn't depend on real external services like OpenCode, OpenSpec, or Git.

**Solutions:**
- Mock fetch API globally
- Mock SSE connections
- Mock WebSocket for real-time features
- Use vi.fn() for spies
- Provide realistic mock responses

**Example:**

```typescript
beforeEach(() => {
  // Mock fetch globally
  global.fetch = vi.fn();
});

afterEach(() => {
  // Restore original fetch
  vi.restoreAll();
});

it('makes API call to external service', async () => {
  // Mock successful response
  global.fetch = vi.fn().mockResolvedValueOnce({
    json: async () => ({ status: 'healthy' })
  } as Response);
  
  const result = await service.checkHealth();
  
  expect(result.status).toBe('healthy');
  expect(global.fetch).toHaveBeenCalled();
});
```

---

## Testing Metrics & Reporting

### Coverage Targets

**Minimum Requirements:**
- **Overall Coverage:** > 60%
- **Critical Paths Coverage:** > 80%
- **File Coverage:** No file below 40%

**Ideal Targets:**
- **Overall Coverage:** > 80%
- **Critical Paths Coverage:** > 95%
- **File Coverage:** No file below 70%

### Test Metrics to Track

```typescript
// src/lib/utils/test-metrics.ts

export interface TestMetrics {
  totalTests: number;
  passedTests: number;
  failedTests: number;
  coverage: {
    statements: number;
    branches: number;
    functions: number;
    lines: number;
  };
  flakinessRate: number;
}

export const collectTestMetrics = (testResults: any): TestMetrics => {
  const results = testResults as any;
  
  return {
    totalTests: results.numTotalTests,
    passedTests: results.numPassedTests,
    failedTests: results.numFailedTests,
    coverage: results.coverage,
    flakinessRate: calculateFlakinessRate(results)
  };
};

function calculateFlakinessRate(results: any): number {
  // Implement flakiness calculation
  return 0;
}
```

### Generating Coverage Reports

```bash
# Generate HTML coverage report
npm run test:coverage

# Generate JSON coverage report
npm run test:coverage -- --reporter=json

# Generate coverage badge for README
npm run test:coverage -- --reporter=text-lcov
```

---

## Best Practices & Anti-Patterns

### Best Practices

1. **Test Isolation**
   - Each test should be independent
   - Use beforeEach and afterEach to clean up
   - Don't rely on test execution order
   - Use unique test IDs

2. **Descriptive Test Names**
   - Use clear, specific test names
   - Include what is being tested
   - Include expected behavior
   - Example: "should render task card with all props"

3. **Arrange-Act-Assert Pattern**
   - Arrange: Set up test data and render component
   - Act: Trigger user action
   - Assert: Verify expected outcome

4. **AAA Testing Pattern**
   - Arrange: Prepare test environment
   - Act: Perform actions on system under test
   - Assert: Verify expected outcomes
   - Clean: Reset system state

5. **Testing User Interactions**
   - Use Testing Library's userEvent for complex interactions
   - Test accessibility (keyboard, screen reader)
   - Test visual states (hover, focus, disabled)
   - Test edge cases (empty, null, max values)

6. **Mock External Dependencies**
   - Mock fetch API calls
   - Mock SSE connections
   - Mock WebSocket for real-time features
   - Restore mocks in afterEach

7. **Use Testing Selectors**
   - Prefer `data-testid` over CSS selectors
   - Use `getByRole` and `getByLabelText` for accessibility
   - Use `getByPlaceholderText` for form inputs

8. **Write Maintainable Tests**
   - Follow consistent code style
   - Add comments explaining complex logic
   - Keep tests simple and focused
   - Extract helper functions for common operations

### Anti-Patterns

1. **Don't Test Implementation Details**
   - Don't test how a function works internally
   - Test what the function does from user's perspective
   - Focus on input/output, not implementation

2. **Don't Test Third-Party Code**
   - Assume external libraries work correctly
   - Mock external dependencies
   - Focus on integration, not library internals

3. **Don't Use Fragile Locators**
   - Avoid CSS selectors like `.class-name`
   - Prefer `data-testid` attributes
   - Use role-based locators

4. **Don't Test Multiple Things**
   - Each test should verify one specific behavior
   - Split complex tests into multiple smaller tests
   - Give tests descriptive names

5. **Don't Ignore Warnings**
   - Treat TypeScript warnings as errors
   - Fix all linting issues
- Don't use `// @ts-ignore` unless absolutely necessary

6. **Don't Rely on Sleep**
   - Use explicit waits instead of setTimeout
   - Use waitFor for dynamic content
   - Avoid arbitrary time delays

7. **Don't Test Production Environment**
   - Use mock data instead of real APIs
   - Don't hit real services in tests
- Don't modify production database

---

## PRD-Specific Testing Checklists

### PRD 1: Complete UI Implementation

**Component Testing:**
- [ ] ConnectionStatus component tests
  - [ ] Renders connected state correctly
  - [ ] Renders disconnected state correctly
  - [ ] Renders error state correctly
  - [ ] Shows/hides tooltip on hover/blur
  - [ ] Displays server URL and last check time
  - [ ] Keyboard accessible

- [ ] CreateCardModal component tests
  - [ ] Renders with default props
  - [ ] Validates title field
  - [ ] Validates description field
  - [ ] Validates spec selection
  - [ ] Validates type selection
  - [ ] Validates priority selection
  - [ ] Shows error messages
  - [ ] Disables submit during loading
  - [ ] Creates new task on submit
  - [ ] Edits existing task on submit
  - [ ] Closes on cancel

- [ ] DetailsDrawer component tests
  - [ ] Renders with task data
  - [ ] Shows task type icon
  - [ ] Shows task title
  - [ ] Shows task description
  - [ ] Shows priority badge
  - [ ] Shows spec
  - [ ] Shows assignee
  - [ ] Shows creation/updated dates
  - [ ] Shows progress bar for in-progress tasks
  - [ ] Shows build output if available
  - [ ] Shows code review section
  - [ ] Shows task history
  - [ ] Edit button works correctly
  - [ ] Archive button works correctly
  - [ ] Delete button works correctly
  - [ ] Closes on overlay click
  - [ ] Closes on Escape key

- [ ] ErrorPopup component tests
  - ] Renders multiple errors
  - [ ] Auto-dismisses after timeout
  - ] Shows retry button for recoverable errors
  - ] Dismisses on click
  - ] Shows error type icon
  - [ ] Shows error message
  - [ ] Shows timestamp
  - [ ] Progress bar animates correctly
  - [ ] Hides after dismiss

- [ ] TaskCard component tests
  - [ ] Renders task type icon correctly
  - [ ] Renders task title
  - [ ] Renders task description
  - [ ] Shows priority badge with correct color
  - ] Shows spec name
  - ] Shows progress bar
  - [ ] Shows complete checkmark for 100% progress
  - ] Triggers drag start on drag start
  - ] Triggers click handler on click
  - ] Keyboard accessible (Tab, Enter, Space)
  - ] Hover effects work correctly

- [ ] KanbanBoard component tests (main page)
  - [ ] Renders all 7 stages
  - [ ] Displays task counts per stage
  - [ ] Filters work correctly
  - [ ] Search functionality works
  - ] Type filter works
  - [ ] Priority filter works
  - [ ] Spec filter works
  - ] Combined filters work
  - [ ] Reset filters works
  - [ ] Create task button works
  - [ ] Tasks appear in correct stages
  - [ ] Empty states display correctly

**Store Testing:**
- [ ] Tasks store initialization
  - [ ] addTask() method
- [ ] updateTask() method
- [ ] deleteTask() method
- [ ] moveTask() method
- [ ] setFilters() method
- [ ] resetFilters() method
- [ ] loadTasks() method
- [ ] Derived stores work correctly
- [ ] filteredTasks updates on filter changes
- [ ] tasksByStage updates on task changes
- [ ] taskCounts updates on task changes
- [ ] uniqueSpecs updates on task changes
- [ ] availableFilters updates on task changes

**E2E Testing:**
- [ ] Complete task creation workflow
  - [ ] Task movement workflow between all stages
- [ ] Task editing workflow
  - ] Task deletion workflow
- [ ] Filtering workflow
- [ ] Search workflow
- [ ] Responsive design (desktop, tablet, mobile)
- [ ] Keyboard navigation throughout application
- [ ] Page load performance (< 2s)

### PRD 2: OpenCode Build Agent Integration

**Integration Testing:**
- [ ] TODO → IN PROGRESS handoff works
- [ ] Build agent receives task context
- [ ] Build agent creates session with OpenCode
- [ ] Progress updates stream via SSE
- [ ] Progress bar updates correctly
- [ ] Build output displays in task details
- [ ] Error messages display for build failures
- [ ] Session cleanup on completion
- [ ] Task moves to TESTING on build success
- [ ] Task moves back to TODO on build failure

**Store Testing:**
- [ ] Build session store initialization
- [ ] Session creation in store
- [ ] Session progress tracking
- [ ] Error state updates

**E2E Testing:**
- [ ] Build agent workflow E2E tests
- [ ] Session creation E2E tests
- [ ] Progress monitoring E2E tests
- [ ] Error handling E2E tests
- [ ] Task transitions E2E tests

### PRD 3: OpenSpec Integration

**Component Testing:**
- [ ] Proposal creation component (if built)
- [ ] Change validation component (if built)
- [ ] Spec viewer component (if built)

**Service Testing:**
- [ ] OpenSpec service tests
- [ ] Proposal creation tests
- [ ] Change validation tests
- [ ] Change application tests
- [ ] Archive management tests
- [ ] Spec synchronization tests

**E2E Testing:**
- [ ] Proposal creation workflow
- [ ] Change validation workflow
- [ ] Spec update workflow
- [ ] Archive workflow

### PRD 4: Interview Agent Integration

**E2E Testing:**
- [ ] Interview agent workflow tests
- [ ] Question generation tests
- [ ] Answer processing tests
- [ ] PRD creation tests
- [ ] Proposal generation tests

### PRD 5: Test Agent Integration

**E2E Testing:**
- [ ] Test agent workflow tests
- [ ] Test execution tests
- [ ] Result reporting tests
- [ ] Validation tests

### PRD 6: Refactor Agent Integration

**E2E Testing:**
- [ ] Refactor agent workflow tests
- [ ] Code analysis tests
- [ ] Optimization tests

### PRD 7: Git Integration

**Component Testing:**
- [ ] PR button component (if built)
- [ ] Branch selector (if built)

**Service Testing:**
- [ ] Git service tests
- [ ] Branch creation tests
- [ ] PR creation tests
- [ ] Merge workflow tests

**E2E Testing:**
- [ ] Branch creation workflow
- [ ] PR creation workflow
- [ ] Merge workflow
- [ ] Diff viewing workflow

### PRD 8: Real-time Updates & Monitoring

**Service Testing:**
- [ ] Real-time updates service tests
- [ ] Notification service tests (if built)
- [ ] Connection monitoring enhancement tests

**E2E Testing:**
- [ ] Real-time update E2E tests
- [ ] Connection monitoring E2E tests
- [ ] Multi-user awareness E2E tests (if applicable)

### PRD 9: Error Handling & Recovery

**Component Testing:**
- [ ] Error boundary component (if built)
- [ ] Enhanced error popup tests

**Service Testing:**
- [ ] Error handling service tests
- [ ] Retry mechanism tests
- [ ] Recovery workflow tests

**E2E Testing:**
- [ ] Error handling workflow E2E tests
- [ ] Retry mechanism E2E tests
- [ ] Recovery workflow E2E tests

### PRD 10: Production Features

**Component Testing:**
- [ ] Authentication component (if built)
- [ ] User profile component (if enhanced)
- [ ] Settings component (if built)

**E2E Testing:**
- [ ] Authentication workflow E2E tests
- [ ] User management E2E tests
- [ ] Settings management E2E tests

---

## Testing Templates & Examples

### Unit Test Template

```typescript
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/svelte';
import { userEvent } from '@testing-library/user-event';
import Component from '$lib/components/Component.svelte';
import type { ComponentProps } from '$lib/types/component';
import { createMockTask } from '$lib/test/mocks/taskMocks';

describe('Component', () => {
  let mockProps: ComponentProps;

  beforeEach(() => {
    // Set up default props
    mockProps = {
      // Define default props
    };
  });

  afterEach(() => {
    // Cleanup
    cleanup();
  });

  describe('Rendering', () => {
    it('renders correctly', () => {
      render(Component, mockProps);
      // Assertions
      expect(screen.getByRole('button')).toBeInTheDocument();
    });
  });

  describe('User Interactions', () => {
    it('handles user input correctly', async () => {
      const handleClick = vi.fn();
      render(Component, {
        ...mockProps,
        onclick: handleClick
      });
      
      const button = screen.getByRole('button');
      await userEvent.click(button);
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    it('is accessible via keyboard', () => {
      render(Component, mockProps);
      
      const button = screen.getByRole('button');
      button.focus();
      
      // Tab through interface
      await userEvent.keyboard('Tab');
      expect(button).toHaveFocus();
      
      // Press Enter to activate
      await userEvent.keyboard('Enter');
      expect(handleClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('Edge Cases', () => {
    it('handles empty data gracefully', () => {
      render(Component, {
        ...mockProps,
        data: null
      });
      
      expect(screen.getByText(/no data available/i)).toBeInTheDocument();
    });

    it('handles loading state', async () => {
      render(Component, {
        ...mockProps,
        isLoading: true
      });
      
      expect(screen.getByTestId('spinner')).toBeInTheDocument();
    });
    });

  describe('Integration', () => {
    it('integrates with store correctly', () => {
      const mockUpdate = vi.fn();
      
      render(Component, {
        ...mockProps,
        onupdate: mockUpdate
      });
      
      fireEvent.click(screen.getByRole('button'));
      
      await waitFor(() => {
        expect(mockUpdate).toHaveBeenCalled();
      });
    });
  });
});
```

### E2E Test Template

```typescript
import { test, expect, beforeAll, afterAll } from '@playwright/test';

test.describe('Feature Workflow', () => {
  test.beforeAll(async ({ page }) => {
    // Navigate to application
    await page.goto('http://localhost:5173');
    // Reset application state
    await page.evaluate(() => {
      localStorage.clear();
    });
  });

  test.afterAll(async ({ page }) => {
    // Clean up after all tests
    await page.evaluate(() => {
      localStorage.clear();
    });
  });

  test('complete workflow', async ({ page }) => {
    // Step 1: Create task
    await page.click('[data-testid="create-task-button"]');
    await page.waitForSelector('[role="dialog"]');
    
    await page.fill('[data-testid="task-title"]', 'Integration Test Task');
    await page.fill('[data-testid="task-description"]', 'Test creating integration task');
    await page.selectOption('[data-testid="task-type"]', 'feature');
    await page.selectOption('[data-testid="task-priority"]', 'medium');
    await page.selectOption('[data-testid="task-spec"]', 'auth');
    await page.click('[data-testid="submit-task"]');
    
    // Verify task created
    await expect(page.locator('text=Integration Test Task')).toBeVisible();
    
    // Step 2: Move task to TODO stage
    const task = page.locator('text=Integration Test Task').first();
    await task.dragTo(page.locator('[data-testid="stage-TODO"]'));
    
    // Verify task moved
    await expect(page.locator('[data-testid="stage-TODO"]')).toContainText('Integration Test Task');
    
    // Step 3: Click start to initiate build
    await task.click();
    await page.click('[data-testid="start-build-button"]');
    
    // Verify progress updates
    await page.waitForSelector('[data-testid="progress-25"]');
    await expect(page.getByTestId('progress-bar')).toHaveStyle('width: 25%');
    
    // Verify task moves to IN_PROGRESS
    await expect(page.locator('[data-testid="stage-IN_PROGRESS"]')).toContainText('Integration Test Task');
    
    // Verify completion
    await page.waitForSelector('[data-testid="progress-100"]');
    await page.click('[data-testid="submit-test-button"]');
    
    // Verify task moves to TESTING
    await expect(page.locator('[data-testid="stage-TESTING"]')).toContainText('Integration Test Task');
    
    // Step 4: Approve and move to DONE
    await page.click('[data-testid="approve-review-button"]');
    
    // Verify task moves to DONE
    await expect(page.locator('[data-testid="stage-DONE"]')).toContainText('Integration Test Task');
    
    // Step 5: Deploy and move to CLOSED
    await page.click('[data-testid="deploy-button"]');
    
    // Verify task moves to CLOSED
    await expect(page.locator('[data-testid="stage-CLOSED"]')).toContainText('Integration Test Task');
    
    // Verify task removed from DONE
    await expect(page.locator('[data-testid="stage-DONE"]')).not.toContainText('Integration Test Task');
  });
});
```

---

## Resources & References

### Documentation

- [Vitest Documentation](https://vitest.dev/)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Testing Library Documentation](https://testing-library.com/)
- [Svelte Testing Guide](https://svelte.dev/docs)
- [SvelteKit Testing Guide](https://kit.svelte.dev/docs/testing)
- [Web Content Accessibility Guidelines (WCAG)](https://www.w3.org/WAI/WCAG21/quickref/)

### Tools

- [Vitest CLI](https://vitest.dev/guide/)
- [Playwright CLI](https://playwright.dev/docs/cli)
- [Testing Library](https://testing-library.com/docs/svelte-testing-library)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)

### Articles

- [Unit Testing Best Practices](https://kentcdod.com/blog/unit-testing-best-practices)
- [Integration Testing Strategies](https://martinfowler.com/articles/integration-testing-strategies/)
- [E2E Testing Best Practices](https://martinfowler.com/articles/e2e-testing-best-practices/)
- [Accessibility Testing Guide](https://web.dev/test)

### Internal Resources

- [Design Document](../specs/design-document.md)
- [PRD 1: UI Implementation](./01-ui-implementation/README.md)
- [PRD 2: OpenCode Build Agent Integration](./02-opencode-build-integration/README.md)
- [Component Documentation](../prds/01-ui-implementation/src/lib/components/)

---

**End of Testing Strategy Guide**

*Last Updated: January 9, 2026*

This guide serves as a comprehensive reference for testing SpecFlow Manager across all PRDs. Use it as a starting point for writing tests and ensuring quality throughout the development lifecycle.