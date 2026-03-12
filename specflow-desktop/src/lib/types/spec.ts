/**
 * SpecFlow Desktop - Type Definitions
 * Core types for specifications and tasks
 */

/**
 * Specification status enumeration
 */
export type SpecStatus = 'draft' | 'approved' | 'completed';

/**
 * Task status enumeration
 */
export type TaskStatus = 'pending' | 'in-progress' | 'completed';

/**
 * Task complexity levels
 */
export type TaskComplexity = 'low' | 'medium' | 'high';

/**
 * LLM Provider types
 */
export type LLMProviderType = 'openai' | 'anthropic' | 'local' | 'custom';

/**
 * Specification metadata stored in YAML frontmatter
 */
export interface SpecMetadata {
  /** Unique identifier for the specification */
  id: string;
  /** Specification title */
  title: string;
  /** Current status of the specification */
  status: SpecStatus;
  /** ISO 8601 timestamp of creation */
  createdAt: string;
  /** ISO 8601 timestamp of last modification */
  updatedAt: string;
  /** LLM provider used for generation */
  provider: string;
  /** Acceptance criteria list */
  acceptanceCriteria: string[];
  /** Selected implementation option */
  selectedOption: string;
  /** Optional description/summary */
  description?: string;
  /** Optional tags for categorization */
  tags?: string[];
  /** Optional project path reference */
  projectPath?: string;
}

/**
 * Complete specification file structure
 * Hybrid format: Markdown content + JSON/YAML metadata
 */
export interface SpecFile {
  /** Metadata from frontmatter */
  metadata: SpecMetadata;
  /** Markdown content body */
  content: string;
  /** Full file path */
  filepath?: string;
  /** Frontmatter format used ('yaml' or 'json') */
  frontmatterFormat: 'yaml' | 'json';
}

/**
 * Development task structure
 */
export interface Task {
  /** Unique task identifier */
  id: string;
  /** Reference to parent specification */
  specId: string;
  /** Task title */
  title: string;
  /** Task description */
  description: string;
  /** Current task status */
  status: TaskStatus;
  /** Estimated complexity level */
  complexity: TaskComplexity;
  /** Order in task sequence */
  order: number;
  /** Optional parent task for subtasks */
  parentTaskId?: string;
  /** Optional tags */
  tags?: string[];
  /** Optional estimated effort in hours */
  estimatedHours?: number;
  /** Optional assignee */
  assignee?: string;
  /** ISO 8601 timestamp of creation */
  createdAt?: string;
  /** ISO 8601 timestamp of last modification */
  updatedAt?: string;
}

/**
 * Chat message for AI interview
 */
export interface ChatMessage {
  /** Unique message ID */
  id: string;
  /** Message content */
  content: string;
  /** Sender type */
  role: 'user' | 'assistant' | 'system';
  /** ISO 8601 timestamp */
  timestamp: string;
  /** Optional metadata */
  metadata?: Record<string, any>;
}

/**
 * Solution option for spec implementation
 */
export interface SolutionOption {
  /** Unique option ID */
  id: string;
  /** Option title */
  title: string;
  /** Option description */
  description: string;
  /** Trade-offs and considerations */
  tradeoffs: string[];
  /** Pros list */
  pros: string[];
  /** Cons list */
  cons: string[];
  /** Recommended use cases */
  recommendedFor: string[];
  /** Whether this option is selected */
  isSelected: boolean;
}

/**
 * LLM Provider configuration
 */
export interface LLMProviderConfig {
  /** Provider name/identifier */
  name: string;
  /** Provider type */
  type: LLMProviderType;
  /** API endpoint URL */
  endpoint: string;
  /** API key (encrypted in storage) */
  apiKey: string;
  /** Model name/identifier */
  model: string;
  /** Whether this provider is active */
  isActive: boolean;
  /** Optional configuration options */
  config?: Record<string, any>;
}

/**
 * Application settings
 */
export interface AppSettings {
  /** Active LLM provider */
  activeProvider: string;
  /** Configured providers */
  providers: LLMProviderConfig[];
  /** Default project folder path */
  projectPath: string;
  /** Auto-save interval in milliseconds */
  autoSaveInterval: number;
  /** Enable/disable auto-save */
  autoSaveEnabled: boolean;
  /** UI theme preference */
  theme: 'dark' | 'light' | 'system';
  /** Language preference */
  language: string;
}

/**
 * Workflow state for specification creation
 */
export interface WorkflowState {
  /** Current view name */
  currentView: string;
  /** Current workflow step number (0-7) */
  workflowStep: number;
  /** Whether processing is in progress */
  isProcessing: boolean;
  /** Active specification ID */
  activeSpecId: string | null;
  /** Chat history for interview */
  chatHistory: ChatMessage[];
  /** Draft content */
  draftContent: string | null;
  /** Generated options */
  generatedOptions: SolutionOption[];
  /** Generated tasks */
  generatedTasks: Task[];
  /** Last save timestamp */
  lastSavedAt: string | null;
}

/**
 * Specification card for dashboard display
 */
export interface SpecCard {
  /** Specification ID */
  id: string;
  /** Specification title */
  title: string;
  /** Current status */
  status: SpecStatus;
  /** Creation date */
  createdAt: string;
  /** Last modified date */
  updatedAt: string;
  /** Short description */
  description: string;
  /** Number of tasks */
  taskCount?: number;
  /** Completed task count */
  completedTaskCount?: number;
  /** Progress percentage (0-100) */
  progress?: number;
  /** Color variant for display */
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'zinc';
  /** Icon identifier */
  icon?: string;
}

/**
 * Acceptance criteria item for specification creation
 */
export interface CriteriaItem {
  id: string;
  text: string;
  createdAt: string;
}

/**
 * File parsing result
 */
export interface ParseResult {
  /** Whether parsing was successful */
  success: boolean;
  /** Parsed specification */
  spec?: SpecFile;
  /** Error message if parsing failed */
  error?: string;
  /** Parsed metadata */
  metadata?: SpecMetadata;
  /** Raw content string */
  rawContent?: string;
}

/**
 * API response structure for LLM calls
 */
export interface LLMResponse {
  /** Generated content */
  content: string;
  /** Model used */
  model: string;
  /** Token usage statistics */
  usage?: {
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
  };
  /** Whether the request was successful */
  success: boolean;
  /** Error message if failed */
  error?: string;
}
