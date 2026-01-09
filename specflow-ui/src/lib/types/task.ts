/**
 * Task type definitions for SpecFlow Manager
 */

export type Stage = 'DRAFT' | 'TODO' | 'IN_PROGRESS' | 'TESTING' | 'REVIEW' | 'DONE' | 'CLOSED';

export type TaskType = 'feature' | 'bug' | 'refactor';

export type Priority = 'low' | 'medium' | 'high' | 'critical';

export interface ProgressInfo {
  stage: string;
  percentage: number;
  message: string;
  output?: string;
}

export interface ErrorInfo {
  id: string;
  type: 'network' | 'validation' | 'system' | 'build' | 'openspec' | 'connection';
  title: string;
  message: string;
  timestamp: Date;
  retryable: boolean;
  stack?: string;
}

export interface TaskCard {
  id: string;
  title: string;
  description: string;
  type: TaskType;
  stage: Stage;
  spec: string;
  priority: Priority;
  assignee: string | null;
  progress: number;
  status?: string;
  sessionId?: string;
  createdAt: Date;
  updatedAt: Date;
  output?: string;
  tags?: string[];
}

export interface CreateTaskInput {
  title: string;
  description: string;
  type: TaskType;
  priority: Priority;
  spec: string;
  tags?: string[];
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  type?: TaskType;
  stage?: Stage;
  priority?: Priority;
  spec?: string;
  assignee?: string | null;
  progress?: number;
  status?: string;
  sessionId?: string;
  tags?: string[];
}

export interface StageConfig {
  id: Stage;
  name: string;
  description: string;
  color: string;
  agent?: string;
  allowedTransitions: Stage[];
}

export interface TaskFilters {
  type: TaskType | null;
  status: Stage | null;
  spec: string | null;
  priority: Priority | null;
  search: string;
}

export interface TaskHistory {
  id: string;
  taskId: string;
  action: string;
  fromStage?: Stage;
  toStage?: Stage;
  timestamp: Date;
  userId?: string;
  notes?: string;
}

export interface Subtask {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
  completedAt?: Date;
}
