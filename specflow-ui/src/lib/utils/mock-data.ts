/**
 * Mock data for SpecFlow Manager UI testing
 * This file provides sample tasks to demonstrate all stages and workflows
 */

import { type TaskCard } from '$lib/types/task';

/**
 * Sample tasks covering all stages and use cases
 */
export const mockTasks: TaskCard[] = [
  {
    id: 'task-1',
    title: 'Add Remember Me Checkbox',
    description: 'Implement a "Remember Me" checkbox on the login form to extend user session duration using secure tokens.',
    type: 'feature',
    stage: 'TODO',
    spec: 'auth',
    priority: 'medium',
    assignee: 'dev-1',
    progress: 0,
    status: 'ready',
    createdAt: new Date('2026-01-08T09:00:00Z'),
    updatedAt: new Date('2026-01-09T10:30:00Z'),
    tags: ['security', 'ux', 'frontend']
  },
  {
    id: 'task-2',
    title: 'Fix Bug #123: Checkout Validation',
    description: 'Users can proceed to payment without validating required fields. Need to implement proper validation on checkout form.',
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
    title: 'Refactor Auth Service',
    description: 'Refactor authentication service to use more efficient token management and improve performance by reducing database queries.',
    type: 'refactor',
    stage: 'DRAFT',
    spec: 'auth',
    priority: 'low',
    assignee: null,
    progress: 0,
    status: 'gathering requirements',
    createdAt: new Date('2026-01-09T08:00:00Z'),
    updatedAt: new Date('2026-01-09T08:00:00Z'),
    tags: ['refactor', 'performance', 'auth']
  },
  {
    id: 'task-4',
    title: 'Implement Two-Factor Authentication',
    description: 'Add 2FA support using TOTP (Time-based One-Time Password) for enhanced security. Users should be able to enable 2FA in their profile settings.',
    type: 'feature',
    stage: 'TESTING',
    spec: 'auth',
    priority: 'critical',
    assignee: 'dev-3',
    progress: 80,
    status: 'testing 2fa flows',
    createdAt: new Date('2026-01-05T10:00:00Z'),
    updatedAt: new Date('2026-01-09T12:00:00Z'),
    tags: ['security', 'feature', '2fa']
  },
  {
    id: 'task-5',
    title: 'Optimize Image Loading',
    description: 'Implement lazy loading for images and optimize image sizes to improve page load performance. Should support WebP format with fallbacks.',
    type: 'refactor',
    stage: 'REVIEW',
    spec: 'frontend',
    priority: 'medium',
    assignee: 'dev-1',
    progress: 100,
    status: 'awaiting code review',
    createdAt: new Date('2026-01-06T11:00:00Z'),
    updatedAt: new Date('2026-01-09T13:30:00Z'),
    tags: ['performance', 'frontend', 'images']
  },
  {
    id: 'task-6',
    title: 'Add User Profile Page',
    description: 'Create user profile page where users can update their information, change password, and manage preferences. Should include avatar upload.',
    type: 'feature',
    stage: 'DONE',
    spec: 'profile',
    priority: 'medium',
    assignee: 'dev-4',
    progress: 100,
    status: 'ready for deployment',
    createdAt: new Date('2026-01-04T09:00:00Z'),
    updatedAt: new Date('2026-01-08T16:00:00Z'),
    tags: ['feature', 'profile', 'ux']
  },
  {
    id: 'task-7',
    title: 'Migrate to TypeScript',
    description: 'Convert all JavaScript files to TypeScript and add proper type definitions. This improves code quality and catches errors early.',
    type: 'refactor',
    stage: 'CLOSED',
    spec: 'frontend',
    priority: 'low',
    assignee: 'dev-2',
    progress: 100,
    status: 'deployed',
    createdAt: new Date('2026-01-01T08:00:00Z'),
    updatedAt: new Date('2026-01-07T10:00:00Z'),
    tags: ['typescript', 'refactor', 'quality']
  },
  {
    id: 'task-8',
    title: 'Add Payment Method Management',
    description: 'Allow users to add, edit, and remove payment methods in their account settings. Should support credit cards and PayPal.',
    type: 'feature',
    stage: 'TODO',
    spec: 'checkout',
    priority: 'high',
    assignee: null,
    progress: 0,
    status: 'ready',
    createdAt: new Date('2026-01-08T15:00:00Z'),
    updatedAt: new Date('2026-01-08T15:00:00Z'),
    tags: ['feature', 'payments', 'checkout']
  },
  {
    id: 'task-9',
    title: 'Fix Mobile Navigation Issue',
    description: 'Mobile navigation menu does not close when clicking outside. Also fix z-index issue with modal overlay.',
    type: 'bug',
    stage: 'TESTING',
    spec: 'frontend',
    priority: 'medium',
    assignee: 'dev-3',
    progress: 60,
    status: 'testing on various devices',
    createdAt: new Date('2026-01-08T16:30:00Z'),
    updatedAt: new Date('2026-01-09T14:00:00Z'),
    tags: ['bug', 'mobile', 'navigation']
  },
  {
    id: 'task-10',
    title: 'Implement Search Functionality',
    description: 'Add global search that can search across products, orders, and help articles. Should include autocomplete and recent searches.',
    type: 'feature',
    stage: 'DRAFT',
    spec: 'search',
    priority: 'high',
    assignee: null,
    progress: 0,
    status: 'defining requirements',
    createdAt: new Date('2026-01-09T07:00:00Z'),
    updatedAt: new Date('2026-01-09T07:00:00Z'),
    tags: ['feature', 'search', 'ux']
  }
];

/**
 * Stage definitions for Kanban board
 */
export const stages = [
  {
    id: 'DRAFT',
    name: 'Draft',
    description: 'Interview and PRD creation',
    color: 'stages-draft',
    agent: 'Interview Agent'
  },
  {
    id: 'TODO',
    name: 'To Do',
    description: 'Ready for development',
    color: 'stages-todo',
    agent: null
  },
  {
    id: 'IN_PROGRESS',
    name: 'In Progress',
    description: 'Active development',
    color: 'stages-inprogress',
    agent: 'Build Agent'
  },
  {
    id: 'TESTING',
    name: 'Testing',
    description: 'Automated testing',
    color: 'stages-testing',
    agent: 'Test Agent'
  },
  {
    id: 'REVIEW',
    name: 'Review',
    description: 'Human review',
    color: 'stages-review',
    agent: null
  },
  {
    id: 'DONE',
    name: 'Done',
    description: 'Ready for merge',
    color: 'stages-done',
    agent: null
  },
  {
    id: 'CLOSED',
    name: 'Closed',
    description: 'Completed and deployed',
    color: 'stages-closed',
    agent: null
  }
];

/**
 * Task type definitions
 */
export const taskTypes = [
  {
    id: 'feature',
    name: 'Feature',
    description: 'New functionality or enhancement',
    icon: '✨',
    color: 'bg-blue-100 text-blue-800'
  },
  {
    id: 'bug',
    name: 'Bug',
    description: 'Defect or issue to fix',
    icon: '🐛',
    color: 'bg-red-100 text-red-800'
  },
  {
    id: 'refactor',
    name: 'Refactor',
    description: 'Code improvement without functional changes',
    icon: '🔧',
    color: 'bg-purple-100 text-purple-800'
  }
];

/**
 * Priority definitions
 */
export const priorities = [
  {
    id: 'low',
    name: 'Low',
    description: 'Nice to have, can be deferred',
    icon: '🟢',
    color: 'text-green-600'
  },
  {
    id: 'medium',
    name: 'Medium',
    description: 'Standard priority',
    icon: '🟡',
    color: 'text-yellow-600'
  },
  {
    id: 'high',
    name: 'High',
    description: 'Important, should be done soon',
    icon: '🟠',
    color: 'text-orange-600'
  },
  {
    id: 'critical',
    name: 'Critical',
    description: 'Urgent, must be fixed immediately',
    icon: '🔴',
    color: 'text-red-600'
  }
];

/**
 * Available specs for filtering
 */
export const availableSpecs = [
  'auth',
  'checkout',
  'frontend',
  'profile',
  'search',
  'api',
  'database'
];

/**
 * Mock users/assignees
 */
export const mockUsers = [
  { id: 'dev-1', name: 'Alice Developer', avatar: 'AD' },
  { id: 'dev-2', name: 'Bob Engineer', avatar: 'BE' },
  { id: 'dev-3', name: 'Charlie Dev', avatar: 'CD' },
  { id: 'dev-4', name: 'Diana Coder', avatar: 'DC' }
];

/**
 * Mock error data for testing error handling
 */
export const mockErrors = [
  {
    id: 'error-1',
    type: 'network' as const,
    title: 'Connection Failed',
    message: 'Unable to connect to OpenCode server. Please check your connection.',
    timestamp: new Date('2026-01-09T10:00:00Z'),
    retryable: true
  },
  {
    id: 'error-2',
    type: 'validation' as const,
    title: 'Validation Error',
    message: 'Task title is required and must be at least 3 characters.',
    timestamp: new Date('2026-01-09T11:00:00Z'),
    retryable: false
  },
  {
    id: 'error-3',
    type: 'system' as const,
    title: 'System Error',
    message: 'An unexpected error occurred. Please try again.',
    timestamp: new Date('2026-01-09T12:00:00Z'),
    retryable: true
  }
];

/**
 * Helper function to get tasks by stage
 */
export function getTasksByStage(stage: string): TaskCard[] {
  return mockTasks.filter(task => task.stage === stage);
}

/**
 * Helper function to get task by ID
 */
export function getTaskById(id: string): TaskCard | undefined {
  return mockTasks.find(task => task.id === id);
}

/**
 * Helper function to get tasks by type
 */
export function getTasksByType(type: string): TaskCard[] {
  return mockTasks.filter(task => task.type === type);
}

/**
 * Helper function to get tasks by priority
 */
export function getTasksByPriority(priority: string): TaskCard[] {
  return mockTasks.filter(task => task.priority === priority);
}

/**
 * Helper function to get tasks by spec
 */
export function getTasksBySpec(spec: string): TaskCard[] {
  return mockTasks.filter(task => task.spec === spec);
}
