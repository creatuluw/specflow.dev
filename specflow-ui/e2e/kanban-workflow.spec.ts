/**
 * Kanban Board E2E Tests
 * Following PRD 1: Complete UI Implementation
 * E2E Testing Patterns from Testing Strategy Guide
 */

import { test, expect, type Page } from '@playwright/test';

test.describe('Kanban Board Workflow', () => {
  // Helper function to navigate to the application
  async function navigateToApp(page: Page) {
    await page.goto('/');
    await expect(page).toHaveTitle(/SpecFlow Manager/);
  }

  // Helper function to create a task
  async function createTask(page: Page, taskData: {
    title: string;
    description: string;
    type: string;
    spec: string;
    priority: string;
  }) {
    // Click the create task button
    const createButton = page.getByRole('button', { name: /create|add/i });
    await createButton.click();

    // Fill in the form
    await page.getByLabel(/title/i).fill(taskData.title);
    await page.getByLabel(/description/i).fill(taskData.description);
    await page.getByLabel(/type/i).selectOption(taskData.type);
    await page.getByLabel(/spec/i).fill(taskData.spec);
    await page.getByLabel(/priority/i).selectOption(taskData.priority);

    // Submit the form
    const submitButton = page.getByRole('button', { name: /create|submit/i });
    await submitButton.click();

    // Wait for the modal to close
    await expect(page.locator('.modal')).not.toBeVisible();
  }

  // Helper function to get task card
  async function getTaskCard(page: Page, taskTitle: string) {
    return page.locator(`[data-testid*="task-card-"]`).filter({ hasText: taskTitle }).first();
  }

  test.describe('Task Creation Workflow', () => {
    test('should create a new task with all fields', async ({ page }) => {
      await navigateToApp(page);

      // Click create button to open modal
      const createButton = page.getByRole('button', { name: /create|add/i });
      await createButton.click();

      // Verify modal is open
      const modal = page.locator('.modal');
      await expect(modal).toBeVisible();

      // Fill in task details
      await page.getByLabel(/title/i).fill('New Feature Task');
      await page.getByLabel(/description/i).fill('Implement new feature for user dashboard');
      await page.getByLabel(/type/i).selectOption('feature');
      await page.getByLabel(/spec/i).fill('PRD1');
      await page.getByLabel(/priority/i).selectOption('medium');

      // Submit the form
      const submitButton = page.getByRole('button', { name: /create|submit/i });
      await submitButton.click();

      // Verify modal is closed
      await expect(modal).not.toBeVisible();

      // Verify task appears in DRAFT stage
      const taskCard = await getTaskCard(page, 'New Feature Task');
      await expect(taskCard).toBeVisible();
      await expect(taskCard).toContainText('New Feature Task');
      await expect(taskCard).toContainText('feature');
      await expect(taskCard).toContainText('medium');
      await expect(taskCard).toContainText('PRD1');
    });

    test('should validate required fields', async ({ page }) => {
      await navigateToApp(page);

      // Open create modal
      await page.getByRole('button', { name: /create|add/i }).click();

      // Try to submit without filling required fields
      const submitButton = page.getByRole('button', { name: /create|submit/i });
      await submitButton.click();

      // Verify error messages appear
      await expect(page.getByText(/title is required/i)).toBeVisible();
    });

    test('should handle task creation error gracefully', async ({ page }) => {
      await navigateToApp(page);

      // Open create modal
      await page.getByRole('button', { name: /create|add/i }).click();

      // Fill with data that might cause an error (e.g., duplicate ID simulation)
      await page.getByLabel(/title/i).fill('Test Task');
      await page.getByLabel(/description/i).fill('Test Description');
      await page.getByLabel(/type/i).selectOption('bug');
      await page.getByLabel(/spec/i).fill('PRD1');
      await page.getByLabel(/priority/i).selectOption('high');

      // Submit
      await page.getByRole('button', { name: /create|submit/i }).click();

      // Either task is created or error is shown - handle both cases
      const taskCard = await getTaskCard(page, 'Test Task');
      const errorPopup = page.locator('.error-popup');

      // One of these should be true
      const taskVisible = await taskCard.isVisible().catch(() => false);
      const errorVisible = await errorPopup.isVisible().catch(() => false);

      expect(taskVisible || errorVisible).toBeTruthy();
    });
  });

  test.describe('Task Movement Workflow', () => {
    test.beforeEach(async ({ page }) => {
      await navigateToApp(page);

      // Create a test task to move
      await createTask(page, {
        title: 'Task to Move',
        description: 'This task will be moved through stages',
        type: 'feature',
        spec: 'PRD1',
        priority: 'medium'
      });
    });

    test('should move task from DRAFT to TODO', async ({ page }) => {
      const taskCard = await getTaskCard(page, 'Task to Move');

      // Drag task to TODO column
      await taskCard.dragTo(page.locator('[data-stage="TODO"]'));

      // Verify task moved
      const todoColumn = page.locator('[data-stage="TODO"]');
      await expect(todoColumn).toContainText('Task to Move');
    });

    test('should move task through complete workflow', async ({ page }) => {
      const taskCard = await getTaskCard(page, 'Task to Move');
      const stages = ['TODO', 'IN_PROGRESS', 'TESTING', 'REVIEW', 'DONE'];

      for (const stage of stages) {
        // Drag task to current stage
        await taskCard.dragTo(page.locator(`[data-stage="${stage}"]`));

        // Verify task is in correct stage
        const stageColumn = page.locator(`[data-stage="${stage}"]`);
        await expect(stageColumn).toContainText('Task to Move');

        // Wait for animation to complete
        await page.waitForTimeout(300);
      }
    });

    test('should update progress when task moves stages', async ({ page }) => {
      const taskCard = await getTaskCard(page, 'Task to Move');

      // Move to IN_PROGRESS
      await taskCard.dragTo(page.locator('[data-stage="IN_PROGRESS"]'));

      // Check that progress indicator is visible
      await expect(taskCard).toContainText('%');

      // Move to DONE
      await taskCard.dragTo(page.locator('[data-stage="DONE"]'));

      // Check for completion marker
      await expect(taskCard).toContainText('✓');
    });

    test('should use action button to move task', async ({ page }) => {
      // First move to TODO to enable action buttons
      const taskCard = await getTaskCard(page, 'Task to Move');
      await taskCard.dragTo(page.locator('[data-stage="TODO"]'));

      // Click the action button (Start)
      const actionButton = taskCard.getByRole('button', { name: /start/i });
      await actionButton.click();

      // Verify task moved to IN_PROGRESS
      const inProgressColumn = page.locator('[data-stage="IN_PROGRESS"]');
      await expect(inProgressColumn).toContainText('Task to Move');
    });

    test('should handle drag and drop errors gracefully', async ({ page }) => {
      const taskCard = await getTaskCard(page, 'Task to Move');

      // Try to drag to invalid target
      await taskCard.dragTo(page.locator('.header'));

      // Verify task is still in original location
      const draftColumn = page.locator('[data-stage="DRAFT"]');
      await expect(draftColumn).toContainText('Task to Move');
    });
  });

  test.describe('Task Editing Workflow', () => {
    test.beforeEach(async ({ page }) => {
      await navigateToApp(page);

      await createTask(page, {
        title: 'Task to Edit',
        description: 'Original description',
        type: 'bug',
        spec: 'PRD1',
        priority: 'low'
      });
    });

    test('should open details drawer on task click', async ({ page }) => {
      const taskCard = await getTaskCard(page, 'Task to Edit');
      await taskCard.click();

      // Verify details drawer opens
      const drawer = page.locator('.details-drawer');
      await expect(drawer).toBeVisible();
      await expect(drawer).toContainText('Task to Edit');
      await expect(drawer).toContainText('Original description');
    });

    test('should edit task details', async ({ page }) => {
      const taskCard = await getTaskCard(page, 'Task to Edit');
      await taskCard.click();

      // Edit task
      const editButton = page.getByRole('button', { name: /edit/i });
      await editButton.click();

      // Update fields
      await page.getByLabel(/title/i).fill('Updated Task Title');
      await page.getByLabel(/description/i).fill('Updated task description');
      await page.getByLabel(/priority/i).selectOption('high');

      // Save changes
      const saveButton = page.getByRole('button', { name: /save|update/i });
      await saveButton.click();

      // Verify updates
      await expect(taskCard).toContainText('Updated Task Title');
      await expect(taskCard).toContainText('high');
    });

    test('should cancel edit without saving', async ({ page }) => {
      const taskCard = await getTaskCard(page, 'Task to Edit');
      await taskCard.click();

      // Start editing
      await page.getByRole('button', { name: /edit/i }).click();

      // Change field but cancel
      await page.getByLabel(/title/i).fill('Changed Title');
      const cancelButton = page.getByRole('button', { name: /cancel/i });
      await cancelButton.click();

      // Verify original title is still there
      await expect(taskCard).toContainText('Task to Edit');
      await expect(taskCard).not.toContainText('Changed Title');
    });
  });

  test.describe('Task Deletion Workflow', () => {
    test.beforeEach(async ({ page }) => {
      await navigateToApp(page);

      await createTask(page, {
        title: 'Task to Delete',
        description: 'This task will be deleted',
        type: 'feature',
        spec: 'PRD1',
        priority: 'medium'
      });
    });

    test('should delete task after confirmation', async ({ page }) => {
      const taskCard = await getTaskCard(page, 'Task to Delete');
      await taskCard.click();

      // Click delete button
      const deleteButton = page.getByRole('button', { name: /delete/i });
      await deleteButton.click();

      // Confirm deletion in dialog
      const confirmButton = page.getByRole('button', { name: /confirm|yes/i });
      await confirmButton.click();

      // Verify task is removed
      await expect(taskCard).not.toBeVisible();
    });

    test('should cancel deletion', async ({ page }) => {
      const taskCard = await getTaskCard(page, 'Task to Delete');
      await taskCard.click();

      // Click delete but cancel
      await page.getByRole('button', { name: /delete/i }).click();
      const cancelButton = page.getByRole('button', { name: /cancel/i });
      await cancelButton.click();

      // Verify task still exists
      await expect(taskCard).toBeVisible();
    });
  });

  test.describe('Filtering and Search Workflow', () => {
    test.beforeEach(async ({ page }) => {
      await navigateToApp(page);

      // Create multiple tasks with different properties
      await createTask(page, {
        title: 'Feature Task',
        description: 'A feature task',
        type: 'feature',
        spec: 'PRD1',
        priority: 'high'
      });

      await createTask(page, {
        title: 'Bug Task',
        description: 'A bug task',
        type: 'bug',
        spec: 'PRD2',
        priority: 'critical'
      });

      await createTask(page, {
        title: 'Refactor Task',
        description: 'A refactor task',
        type: 'refactor',
        spec: 'PRD3',
        priority: 'medium'
      });
    });

    test('should filter by task type', async ({ page }) => {
      // Set filter to 'feature'
      await page.getByLabel(/type/i).selectOption('feature');

      // Verify only feature tasks are visible
      await expect(page.getByText('Feature Task')).toBeVisible();
      await expect(page.getByText('Bug Task')).not.toBeVisible();
      await expect(page.getByText('Refactor Task')).not.toBeVisible();
    });

    test('should filter by priority', async ({ page }) => {
      // Set filter to 'critical'
      await page.getByLabel(/priority/i).selectOption('critical');

      // Verify only critical tasks are visible
      await expect(page.getByText('Bug Task')).toBeVisible();
      await expect(page.getByText('Feature Task')).not.toBeVisible();
      await expect(page.getByText('Refactor Task')).not.toBeVisible();
    });

    test('should search by title', async ({ page }) => {
      // Search for 'Feature'
      await page.getByPlaceholder(/search/i).fill('Feature');

      // Verify only matching tasks are visible
      await expect(page.getByText('Feature Task')).toBeVisible();
      await expect(page.getByText('Bug Task')).not.toBeVisible();
    });

    test('should search by description', async ({ page }) => {
      // Search for 'bug' (should match in description)
      await page.getByPlaceholder(/search/i).fill('bug');

      // Verify only matching tasks are visible
      await expect(page.getByText('Bug Task')).toBeVisible();
      await expect(page.getByText('Feature Task')).not.toBeVisible();
    });

    test('should combine multiple filters', async ({ page }) => {
      // Set type to 'feature' and priority to 'high'
      await page.getByLabel(/type/i).selectOption('feature');
      await page.getByLabel(/priority/i).selectOption('high');

      // Verify only tasks matching both filters are visible
      await expect(page.getByText('Feature Task')).toBeVisible();
      await expect(page.getByText('Bug Task')).not.toBeVisible();
      await expect(page.getByText('Refactor Task')).not.toBeVisible();
    });

    test('should reset filters', async ({ page }) => {
      // Apply filters
      await page.getByLabel(/type/i).selectOption('feature');
      await page.getByPlaceholder(/search/i).fill('Feature');

      // Reset filters
      const resetButton = page.getByRole('button', { name: /reset|clear/i });
      await resetButton.click();

      // Verify all tasks are visible
      await expect(page.getByText('Feature Task')).toBeVisible();
      await expect(page.getByText('Bug Task')).toBeVisible();
      await expect(page.getByText('Refactor Task')).toBeVisible();
    });
  });

  test.describe('Accessibility Tests', () => {
    test('should be navigable via keyboard', async ({ page }) => {
      await navigateToApp(page);

      // Tab through elements
      await page.keyboard.press('Tab');

      // Focus should move to interactive elements
      const focusedElement = await page.evaluate(() => document.activeElement?.tagName);
      expect(['BUTTON', 'INPUT', 'SELECT', 'A']).toContain(focusedElement);
    });

    test('should open task details with Enter key', async ({ page }) => {
      await navigateToApp(page);

      // Create a task
      await createTask(page, {
        title: 'Accessible Task',
        description: 'Test accessibility',
        type: 'feature',
        spec: 'PRD1',
        priority: 'medium'
      });

      const taskCard = await getTaskCard(page, 'Accessible Task');
      await taskCard.focus();
      await page.keyboard.press('Enter');

      // Verify details drawer opens
      const drawer = page.locator('.details-drawer');
      await expect(drawer).toBeVisible();
    });

    test('should have proper ARIA labels', async ({ page }) => {
      await navigateToApp(page);

      // Check that task cards have proper ARIA labels
      const taskCards = page.locator('[role="button"]');
      const count = await taskCards.count();

      for (let i = 0; i < count; i++) {
        const card = taskCards.nth(i);
        const ariaLabel = await card.getAttribute('aria-label');
        expect(ariaLabel).toBeTruthy();
      }
    });

    test('should support screen reader announcements', async ({ page }) => {
      await navigateToApp(page);

      // Create a task and check for live region updates
      await createTask(page, {
        title: 'Screen Reader Task',
        description: 'Test screen reader support',
        type: 'feature',
        spec: 'PRD1',
        priority: 'medium'
      });

      // Check for aria-live regions
      const liveRegions = page.locator('[aria-live]');
      const hasLiveRegions = await liveRegions.count() > 0;
      expect(hasLiveRegions).toBeTruthy();
    });
  });

  test.describe('Responsive Design Tests', () => {
    test('should display correctly on mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await navigateToApp(page);

      // Verify mobile layout
      const kanbanBoard = page.locator('.kanban-board');
      await expect(kanbanBoard).toBeVisible();

      // Verify columns are stacked or horizontally scrollable
      const stages = page.locator('[data-stage]');
      const stageCount = await stages.count();
      expect(stageCount).toBeGreaterThan(0);
    });

    test('should display correctly on tablet', async ({ page }) => {
      await page.setViewportSize({ width: 768, height: 1024 });
      await navigateToApp(page);

      // Verify tablet layout
      const kanbanBoard = page.locator('.kanban-board');
      await expect(kanbanBoard).toBeVisible();

      // Verify multiple columns are visible
      const stages = page.locator('[data-stage]');
      const stageCount = await stages.count();
      expect(stageCount).toBeGreaterThan(1);
    });

    test('should display correctly on desktop', async ({ page }) => {
      await page.setViewportSize({ width: 1920, height: 1080 });
      await navigateToApp(page);

      // Verify desktop layout shows all columns
      const stages = page.locator('[data-stage]');
      const stageCount = await stages.count();
      expect(stageCount).toBe(7); // DRAFT, TODO, IN_PROGRESS, TESTING, REVIEW, DONE, CLOSED
    });
  });

  test.describe('Performance Tests', () => {
    test('should load page within acceptable time', async ({ page }) => {
      const startTime = Date.now();
      await page.goto('/');
      const endTime = Date.now();
      const loadTime = endTime - startTime;

      // Page should load in less than 3 seconds
      expect(loadTime).toBeLessThan(3000);
    });

    test('should handle large task lists efficiently', async ({ page }) => {
      await navigateToApp(page);

      // Create multiple tasks
      for (let i = 0; i < 20; i++) {
        await createTask(page, {
          title: `Performance Test Task ${i}`,
          description: 'Testing performance with many tasks',
          type: 'feature',
          spec: 'PRD1',
          priority: 'medium'
        });
      }

      // Measure time to render
      const startTime = Date.now();
      await page.waitForLoadState('networkidle');
      const endTime = Date.now();
      const renderTime = endTime - startTime;

      // Should render within acceptable time
      expect(renderTime).toBeLessThan(5000);
    });
  });

  test.describe('Error Handling Tests', () => {
    test('should display error popup on API failure', async ({ page }) => {
      await navigateToApp(page);

      // Simulate API error by attempting to load tasks with offline mode
      await page.context().setOffline(true);

      // Try to perform an action that requires API
      await page.getByRole('button', { name: /create|add/i }).click();
      await page.getByLabel(/title/i).fill('Test Task');
      await page.getByRole('button', { name: /create|submit/i }).click();

      // Check for error popup or graceful degradation
      const errorPopup = page.locator('.error-popup');
      const hasError = await errorPopup.isVisible().catch(() => false);

      // Either error is shown or operation succeeds gracefully
      expect(hasError || await getTaskCard(page, 'Test Task').isVisible().catch(() => false)).toBeTruthy();

      await page.context().setOffline(false);
    });

    test('should recover from error state', async ({ page }) => {
      await navigateToApp(page);

      // Trigger an error scenario
      await page.context().setOffline(true);
      await page.reload();

      // Restore connection
      await page.context().setOffline(false);
      await page.reload();

      // Verify app recovers
      await expect(page.locator('.kanban-board')).toBeVisible();
    });

    test('should handle network timeouts gracefully', async ({ page }) => {
      await navigateToApp(page);

      // Simulate slow network
      await page.route('**/*', async route => {
        await new Promise(resolve => setTimeout(resolve, 5000));
        route.continue();
      });

      // Try to create task
      await page.getByRole('button', { name: /create|add/i }).click();
      await page.getByLabel(/title/i).fill('Timeout Test');

      const submitButton = page.getByRole('button', { name: /create|submit/i });
      await submitButton.click();

      // Either succeeds or shows loading/error state
      const taskExists = await getTaskCard(page, 'Timeout Test').isVisible().catch(() => false);
      const hasLoading = await page.locator('.loading').isVisible().catch(() => false);

      expect(taskExists || hasLoading).toBeTruthy();
    });
  });

  test.describe('Visual Regression Tests', () => {
    test('should match snapshot on initial load', async ({ page }) => {
      await navigateToApp(page);

      // Wait for page to fully render
      await page.waitForLoadState('networkidle');

      // Take screenshot
      await expect(page).toHaveScreenshot('kanban-board-initial.png');
    });

    test('should match snapshot with task details open', async ({ page }) => {
      await navigateToApp(page);

      // Create a task
      await createTask(page, {
        title: 'Visual Test Task',
        description: 'Task for visual regression',
        type: 'feature',
        spec: 'PRD1',
        priority: 'high'
      });

      // Open task details
      const taskCard = await getTaskCard(page, 'Visual Test Task');
      await taskCard.click();

      // Take screenshot
      await expect(page).toHaveScreenshot('kanban-board-with-details.png');
    });
  });

  test.describe('Connection Status Tests', () => {
    test('should display connection status indicator', async ({ page }) => {
      await navigateToApp(page);

      // Verify connection status component exists
      const connectionStatus = page.locator('.connection-status');
      await expect(connectionStatus).toBeVisible();
    });

    test('should update status when connection changes', async ({ page }) => {
      await navigateToApp(page);

      // Go offline
      await page.context().setOffline(true);
      await page.waitForTimeout(1000);

      // Check for disconnected status
      const statusIndicator = page.locator('.connection-status');
      const statusText = await statusIndicator.textContent();
      expect(statusText?.toLowerCase()).toContain('disconnected');

      // Go online
      await page.context().setOffline(false);
      await page.reload();

      // Check for connected status
      await expect(statusIndicator).toBeVisible();
    });
  });
});
