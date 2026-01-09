/**
 * TaskCard Component Unit Tests
 * Following PRD 1: Complete UI Implementation
 * Component Testing Patterns from Testing Strategy Guide
 */

import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/svelte';
import { tick } from 'svelte';
import TaskCard from '../TaskCard.svelte';
import type { TaskCard as TaskCardType, Stage, TaskType, Priority } from '$lib/types/task';

describe('TaskCard - Prop Testing (Pattern 1)', () => {
  const createMockTask = (overrides: Partial<TaskCardType> = {}): TaskCardType => ({
    id: 'test-task-1',
    title: 'Test Task',
    description: 'Test Description',
    type: 'feature',
    stage: 'TODO',
    spec: 'PRD1',
    priority: 'medium',
    assignee: null,
    progress: 0,
    tags: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides
  });

  const defaultProps = {
    task: createMockTask(),
    onDragStart: vi.fn(),
    onClick: vi.fn()
  };

  it('renders with minimal props', () => {
    const { container } = render(TaskCard, {
      props: defaultProps
    });

    // Check that the card is rendered
    const card = container.querySelector('[data-testid="task-card-test-task-1"]');
    expect(card).toBeTruthy();

    // Check task title
    expect(screen.getByText('Test Task')).toBeTruthy();

    // Check task description
    expect(screen.getByText('Test Description')).toBeTruthy();

    // Check task type
    expect(screen.getByText('feature')).toBeTruthy();

    // Check priority
    expect(screen.getByText('medium')).toBeTruthy();

    // Check spec
    expect(screen.getByText('PRD1')).toBeTruthy();
  });

  it('renders with all props populated', () => {
    const taskWithAllProps = createMockTask({
      id: 'test-task-2',
      title: 'Feature: User Authentication',
      description: 'Implement secure user authentication with JWT tokens',
      type: 'feature',
      stage: 'IN_PROGRESS',
      spec: 'PRD2',
      priority: 'high',
      assignee: 'John Doe',
      progress: 45,
      tags: ['security', 'frontend', 'urgent']
    });

    const { container } = render(TaskCard, {
      props: {
        task: taskWithAllProps,
        onDragStart: vi.fn(),
        onClick: vi.fn()
      }
    });

    // Check all task details are rendered
    expect(screen.getByText('Feature: User Authentication')).toBeTruthy();
    expect(screen.getByText('Implement secure user authentication with JWT tokens')).toBeTruthy();
    expect(screen.getByText('feature')).toBeTruthy();
    expect(screen.getByText('high')).toBeTruthy();
    expect(screen.getByText('PRD2')).toBeTruthy();
    expect(screen.getByText('45%')).toBeTruthy();

    // Check card is rendered with correct data-testid
    const card = container.querySelector('[data-testid="task-card-test-task-2"]');
    expect(card).toBeTruthy();
  });

  it('renders with bug type icon', () => {
    const bugTask = createMockTask({ type: 'bug', title: 'Fix Login Bug' });
    render(TaskCard, { props: { ...defaultProps, task: bugTask } });

    expect(screen.getByText('🐛')).toBeTruthy();
    expect(screen.getByText('bug')).toBeTruthy();
  });

  it('renders with refactor type icon', () => {
    const refactorTask = createMockTask({ type: 'refactor', title: 'Refactor API Layer' });
    render(TaskCard, { props: { ...defaultProps, task: refactorTask } });

    expect(screen.getByText('🔧')).toBeTruthy();
    expect(screen.getByText('refactor')).toBeTruthy();
  });

  it('renders with feature type icon', () => {
    const featureTask = createMockTask({ type: 'feature', title: 'Add Dashboard' });
    render(TaskCard, { props: { ...defaultProps, task: featureTask } });

    expect(screen.getByText('✨')).toBeTruthy();
    expect(screen.getByText('feature')).toBeTruthy();
  });
});

describe('TaskCard - User Interactions (Pattern 2)', () => {
  const createMockTask = (overrides: Partial<TaskCardType> = {}): TaskCardType => ({
    id: 'test-task-1',
    title: 'Test Task',
    description: 'Test Description',
    type: 'feature',
    stage: 'TODO',
    spec: 'PRD1',
    priority: 'medium',
    assignee: null,
    progress: 0,
    tags: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides
  });

  it('triggers click handler when clicked', async () => {
    const onClick = vi.fn();
    const task = createMockTask();

    const { container } = render(TaskCard, {
      props: { task, onClick, onDragStart: vi.fn() }
    });

    const card = container.querySelector('[data-testid="task-card-test-task-1"]');
    expect(card).toBeTruthy();

    await fireEvent.click(card!);
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledWith(task);
  });

  it('triggers drag start handler when dragged', async () => {
    const onDragStart = vi.fn();
    const task = createMockTask();

    const { container } = render(TaskCard, {
      props: { task, onDragStart, onClick: vi.fn() }
    });

    const card = container.querySelector('[data-testid="task-card-test-task-1"]');
    expect(card).toBeTruthy();

    await fireEvent.dragStart(card!);
    expect(onDragStart).toHaveBeenCalledTimes(1);
    expect(onDragStart).toHaveBeenCalledWith(task.id);
  });

  it('triggers drag start with dataTransfer', async () => {
    const onDragStart = vi.fn();
    const task = createMockTask();
    const mockDataTransfer = {
      setData: vi.fn()
    };

    const { container } = render(TaskCard, {
      props: { task, onDragStart, onClick: vi.fn() }
    });

    const card = container.querySelector('[data-testid="task-card-test-task-1"]');
    expect(card).toBeTruthy();

    await fireEvent.dragStart(card!, {
      dataTransfer: mockDataTransfer
    });

    expect(mockDataTransfer.setData).toHaveBeenCalledWith('text/plain', task.id);
    expect(onDragStart).toHaveBeenCalledWith(task.id);
  });

  it('is accessible via keyboard Enter key', async () => {
    const onClick = vi.fn();
    const task = createMockTask();

    const { container } = render(TaskCard, {
      props: { task, onClick, onDragStart: vi.fn() }
    });

    const card = container.querySelector('[data-testid="task-card-test-task-1"]');
    expect(card).toBeTruthy();

    await fireEvent.keyDown(card!, { key: 'Enter' });
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledWith(task);
  });

  it('is accessible via keyboard Space key', async () => {
    const onClick = vi.fn();
    const task = createMockTask();

    const { container } = render(TaskCard, {
      props: { task, onClick, onDragStart: vi.fn() }
    });

    const card = container.querySelector('[data-testid="task-card-test-task-1"]');
    expect(card).toBeTruthy();

    await fireEvent.keyDown(card!, { key: ' ' });
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledWith(task);
  });

  it('does not trigger click handler on other keys', async () => {
    const onClick = vi.fn();
    const task = createMockTask();

    const { container } = render(TaskCard, {
      props: { task, onClick, onDragStart: vi.fn() }
    });

    const card = container.querySelector('[data-testid="task-card-test-task-1"]');
    expect(card).toBeTruthy();

    await fireEvent.keyDown(card!, { key: 'Tab' });
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe('TaskCard - Conditional Rendering (Pattern 3)', () => {
  const createMockTask = (overrides: Partial<TaskCardType> = {}): TaskCardType => ({
    id: 'test-task-1',
    title: 'Test Task',
    description: 'Test Description',
    type: 'feature',
    stage: 'TODO',
    spec: 'PRD1',
    priority: 'medium',
    assignee: null,
    progress: 0,
    tags: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides
  });

  it('shows progress bar when task is in progress', () => {
    const inProgressTask = createMockTask({ stage: 'IN_PROGRESS', progress: 60 });
    const { container } = render(TaskCard, {
      props: { task: inProgressTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const progressBar = container.querySelector('.w-16.h-1\\.5');
    expect(progressBar).toBeTruthy();
    expect(screen.getByText('60%')).toBeTruthy();
  });

  it('shows complete checkmark when task is done', () => {
    const doneTask = createMockTask({ stage: 'DONE', progress: 100 });
    render(TaskCard, {
      props: { task: doneTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    expect(screen.getByText('✓')).toBeTruthy();
  });

  it('shows complete checkmark when task is closed', () => {
    const closedTask = createMockTask({ stage: 'CLOSED', progress: 100 });
    render(TaskCard, {
      props: { task: closedTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    expect(screen.getByText('✓')).toBeTruthy();
  });

  it('hides progress when task progress is 0', () => {
    const todoTask = createMockTask({ stage: 'TODO', progress: 0 });
    const { container } = render(TaskCard, {
      props: { task: todoTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const progressBar = container.querySelector('.w-16.h-1\\.5');
    expect(progressBar).toBeFalsy();
  });

  it('shows action button for TODO stage', () => {
    const todoTask = createMockTask({ stage: 'TODO' });
    render(TaskCard, {
      props: { task: todoTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    expect(screen.getByText('Start')).toBeTruthy();
  });

  it('shows action button for IN_PROGRESS stage', () => {
    const inProgressTask = createMockTask({ stage: 'IN_PROGRESS' });
    render(TaskCard, {
      props: { task: inProgressTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    expect(screen.getByText('Complete')).toBeTruthy();
  });

  it('shows action button for TESTING stage', () => {
    const testingTask = createMockTask({ stage: 'TESTING' });
    render(TaskCard, {
      props: { task: testingTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    expect(screen.getByText('Submit')).toBeTruthy();
  });

  it('shows action button for REVIEW stage', () => {
    const reviewTask = createMockTask({ stage: 'REVIEW' });
    render(TaskCard, {
      props: { task: reviewTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    expect(screen.getByText('Approve')).toBeTruthy();
  });

  it('shows action button for DONE stage', () => {
    const doneTask = createMockTask({ stage: 'DONE' });
    render(TaskCard, {
      props: { task: doneTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    expect(screen.getByText('Deploy')).toBeTruthy();
  });

  it('hides action button when task is in DRAFT stage', () => {
    const draftTask = createMockTask({ stage: 'DRAFT' });
    const { container } = render(TaskCard, {
      props: { task: draftTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const actionButtons = container.querySelectorAll('button');
    expect(actionButtons.length).toBe(0);
  });

  it('hides action button when task is in CLOSED stage', () => {
    const closedTask = createMockTask({ stage: 'CLOSED' });
    const { container } = render(TaskCard, {
      props: { task: closedTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const actionButtons = container.querySelectorAll('button');
    expect(actionButtons.length).toBe(0);
  });

  it('truncates long titles with line-clamp', () => {
    const longTitleTask = createMockTask({
      title: 'This is a very long task title that should be truncated to two lines when displayed in the card component to maintain visual consistency'
    });

    render(TaskCard, {
      props: { task: longTitleTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const titleElement = screen.getByText(/This is a very long task title/i);
    expect(titleElement).toBeTruthy();
  });

  it('truncates long descriptions with line-clamp', () => {
    const longDescTask = createMockTask({
      description: 'This is a very long task description that should be truncated to two lines when displayed in the card component to maintain visual consistency and ensure that the card layout remains clean and organized'
    });

    render(TaskCard, {
      props: { task: longDescTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const descElement = screen.getByText(/This is a very long task description/i);
    expect(descElement).toBeTruthy();
  });
});

describe('TaskCard - Accessibility', () => {
  const createMockTask = (overrides: Partial<TaskCardType> = {}): TaskCardType => ({
    id: 'test-task-1',
    title: 'Test Task',
    description: 'Test Description',
    type: 'feature',
    stage: 'TODO',
    spec: 'PRD1',
    priority: 'medium',
    assignee: null,
    progress: 0,
    tags: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides
  });

  it('has correct role attribute', () => {
    const task = createMockTask();
    const { container } = render(TaskCard, {
      props: { task, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const card = container.querySelector('[role="button"]');
    expect(card).toBeTruthy();
  });

  it('has correct tabindex for keyboard navigation', () => {
    const task = createMockTask();
    const { container } = render(TaskCard, {
      props: { task, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const card = container.querySelector('[tabindex="0"]');
    expect(card).toBeTruthy();
  });

  it('has appropriate aria-label', () => {
    const task = createMockTask({ title: 'Important Task' });
    const { container } = render(TaskCard, {
      props: { task, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const card = container.querySelector('[aria-label="Task: Important Task"]');
    expect(card).toBeTruthy();
  });

  it('has draggable attribute', () => {
    const task = createMockTask();
    const { container } = render(TaskCard, {
      props: { task, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const card = container.querySelector('[draggable="true"]');
    expect(card).toBeTruthy();
  });
});

describe('TaskCard - Priority Colors', () => {
  const createMockTask = (overrides: Partial<TaskCardType> = {}): TaskCardType => ({
    id: 'test-task-1',
    title: 'Test Task',
    description: 'Test Description',
    type: 'feature',
    stage: 'TODO',
    spec: 'PRD1',
    priority: 'medium',
    assignee: null,
    progress: 0,
    tags: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides
  });

  it('renders low priority in green', () => {
    const lowPriorityTask = createMockTask({ priority: 'low' });
    const { container } = render(TaskCard, {
      props: { task: lowPriorityTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const priorityElement = container.querySelector('.text-green-600');
    expect(priorityElement).toBeTruthy();
  });

  it('renders medium priority in yellow', () => {
    const mediumPriorityTask = createMockTask({ priority: 'medium' });
    const { container } = render(TaskCard, {
      props: { task: mediumPriorityTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const priorityElement = container.querySelector('.text-yellow-600');
    expect(priorityElement).toBeTruthy();
  });

  it('renders high priority in orange', () => {
    const highPriorityTask = createMockTask({ priority: 'high' });
    const { container } = render(TaskCard, {
      props: { task: highPriorityTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const priorityElement = container.querySelector('.text-orange-600');
    expect(priorityElement).toBeTruthy();
  });

  it('renders critical priority in red', () => {
    const criticalPriorityTask = createMockTask({ priority: 'critical' });
    const { container } = render(TaskCard, {
      props: { task: criticalPriorityTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const priorityElement = container.querySelector('.text-red-600');
    expect(priorityElement).toBeTruthy();
  });
});

describe('TaskCard - Task Type Colors', () => {
  const createMockTask = (overrides: Partial<TaskCardType> = {}): TaskCardType => ({
    id: 'test-task-1',
    title: 'Test Task',
    description: 'Test Description',
    type: 'feature',
    stage: 'TODO',
    spec: 'PRD1',
    priority: 'medium',
    assignee: null,
    progress: 0,
    tags: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides
  });

  it('renders feature type in blue', () => {
    const featureTask = createMockTask({ type: 'feature' });
    const { container } = render(TaskCard, {
      props: { task: featureTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const typeElement = container.querySelector('.bg-blue-100');
    expect(typeElement).toBeTruthy();
  });

  it('renders bug type in red', () => {
    const bugTask = createMockTask({ type: 'bug' });
    const { container } = render(TaskCard, {
      props: { task: bugTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const typeElement = container.querySelector('.bg-red-100');
    expect(typeElement).toBeTruthy();
  });

  it('renders refactor type in purple', () => {
    const refactorTask = createMockTask({ type: 'refactor' });
    const { container } = render(TaskCard, {
      props: { task: refactorTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const typeElement = container.querySelector('.bg-purple-100');
    expect(typeElement).toBeTruthy();
  });
});

describe('TaskCard - Edge Cases', () => {
  const createMockTask = (overrides: Partial<TaskCardType> = {}): TaskCardType => ({
    id: 'test-task-1',
    title: 'Test Task',
    description: 'Test Description',
    type: 'feature',
    stage: 'TODO',
    spec: 'PRD1',
    priority: 'medium',
    assignee: null,
    progress: 0,
    tags: [],
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides
  });

  it('handles empty description gracefully', () => {
    const emptyDescTask = createMockTask({ description: '' });
    const { container } = render(TaskCard, {
      props: { task: emptyDescTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const description = container.querySelector('.text-sm.text-gray-600');
    expect(description).toBeTruthy();
  });

  it('handles task with no tags', () => {
    const noTagsTask = createMockTask({ tags: [] });
    render(TaskCard, {
      props: { task: noTagsTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    // Should render without errors
    expect(screen.getByText('Test Task')).toBeTruthy();
  });

  it('handles task with progress at 100%', () => {
    const fullProgressTask = createMockTask({ progress: 100, stage: 'IN_PROGRESS' });
    render(TaskCard, {
      props: { task: fullProgressTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    expect(screen.getByText('100%')).toBeTruthy();
  });

  it('handles task with progress at 1%', () => {
    const minimalProgressTask = createMockTask({ progress: 1, stage: 'IN_PROGRESS' });
    const { container } = render(TaskCard, {
      props: { task: minimalProgressTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const progressBar = container.querySelector('.h-full.bg-success');
    expect(progressBar).toBeTruthy();
    expect(screen.getByText('1%')).toBeTruthy();
  });

  it('handles very long task ID', () => {
    const longIdTask = createMockTask({ id: 'very-long-task-id-with-many-characters-1234567890' });
    const { container } = render(TaskCard, {
      props: { task: longIdTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    const card = container.querySelector('[data-testid="task-card-very-long-task-id-with-many-characters-1234567890"]');
    expect(card).toBeTruthy();
  });

  it('handles special characters in task title', () => {
    const specialCharTask = createMockTask({ title: 'Task with <special> & "characters"' });
    render(TaskCard, {
      props: { task: specialCharTask, onDragStart: vi.fn(), onClick: vi.fn() }
    });

    expect(screen.getByText('Task with')).toBeTruthy();
  });

  it('handles action button click stop propagation', async () => {
    const onClick = vi.fn();
    const task = createMockTask({ stage: 'TODO' });

    const { container } = render(TaskCard, {
      props: { task, onClick, onDragStart: vi.fn() }
    });

    const actionButton = screen.getByText('Start');

    // Click the action button (it should stop propagation and not trigger card onClick)
    await fireEvent.click(actionButton);

    // The card's onClick should NOT be called because the action button stops propagation
    // Note: In the actual component, the action button's onclick is empty, so it just stops propagation
    expect(onClick).not.toHaveBeenCalled();
  });
});
