/**
 * SpecFlow Desktop - App State Store
 * Manages workflow state and navigation using Svelte 5 runes
 */

import type { WorkflowState, SpecFile, ChatMessage, SolutionOption, Task } from '$lib/types/spec';

/**
 * Workflow step enumeration
 */
export const WORKFLOW_STEPS = {
  OVERVIEW: 0,
  CREATE: 1,
  INTERVIEW: 2,
  OPTIONS: 3,
  DRAFT: 4,
  TASKS: 5,
  SUBMITTING: 6,
} as const;

/**
 * View name mapping
 */
export const VIEW_NAMES = {
  overview: 'overview',
  create: 'create',
  interview: 'interview',
  options: 'options',
  draft: 'draft',
  tasks: 'tasks',
  settings: 'settings',
} as const;

/**
 * Application state using Svelte 5 runes
 */
export const appState = $state<WorkflowState>({
  currentView: VIEW_NAMES.overview,
  workflowStep: WORKFLOW_STEPS.OVERVIEW,
  isProcessing: false,
  activeSpecId: null,
  chatHistory: [],
  draftContent: null,
  generatedOptions: [],
  generatedTasks: [],
  lastSavedAt: null,
});

/**
 * Navigation actions
 */
export const navigation = {
  /**
   * Navigate to a specific view
   */
  goTo(view: keyof typeof VIEW_NAMES) {
    appState.currentView = view;

    // Update workflow step based on view
    switch (view) {
      case VIEW_NAMES.overview:
        appState.workflowStep = WORKFLOW_STEPS.OVERVIEW;
        break;
      case VIEW_NAMES.create:
        appState.workflowStep = WORKFLOW_STEPS.CREATE;
        break;
      case VIEW_NAMES.interview:
        appState.workflowStep = WORKFLOW_STEPS.INTERVIEW;
        break;
      case VIEW_NAMES.options:
        appState.workflowStep = WORKFLOW_STEPS.OPTIONS;
        break;
      case VIEW_NAMES.draft:
        appState.workflowStep = WORKFLOW_STEPS.DRAFT;
        break;
      case VIEW_NAMES.tasks:
        appState.workflowStep = WORKFLOW_STEPS.TASKS;
        break;
      case VIEW_NAMES.settings:
        // Settings doesn't affect workflow step
        break;
    }
  },

  /**
   * Move to next workflow step
   */
  nextStep() {
    if (appState.workflowStep < WORKFLOW_STEPS.SUBMITTING) {
      appState.workflowStep++;

      // Update view based on new step
      switch (appState.workflowStep) {
        case WORKFLOW_STEPS.CREATE:
          appState.currentView = VIEW_NAMES.create;
          break;
        case WORKFLOW_STEPS.INTERVIEW:
          appState.currentView = VIEW_NAMES.interview;
          break;
        case WORKFLOW_STEPS.OPTIONS:
          appState.currentView = VIEW_NAMES.options;
          break;
        case WORKFLOW_STEPS.DRAFT:
          appState.currentView = VIEW_NAMES.draft;
          break;
        case WORKFLOW_STEPS.TASKS:
          appState.currentView = VIEW_NAMES.tasks;
          break;
        case WORKFLOW_STEPS.SUBMITTING:
          appState.currentView = VIEW_NAMES.overview;
          break;
      }
    }
  },

  /**
   * Move to previous workflow step
   */
  previousStep() {
    if (appState.workflowStep > WORKFLOW_STEPS.OVERVIEW) {
      appState.workflowStep--;

      // Update view based on new step
      switch (appState.workflowStep) {
        case WORKFLOW_STEPS.OVERVIEW:
          appState.currentView = VIEW_NAMES.overview;
          break;
        case WORKFLOW_STEPS.CREATE:
          appState.currentView = VIEW_NAMES.create;
          break;
        case WORKFLOW_STEPS.INTERVIEW:
          appState.currentView = VIEW_NAMES.interview;
          break;
        case WORKFLOW_STEPS.OPTIONS:
          appState.currentView = VIEW_NAMES.options;
          break;
        case WORKFLOW_STEPS.DRAFT:
          appState.currentView = VIEW_NAMES.draft;
          break;
      }
    }
  },

  /**
   * Reset workflow to overview
   */
  reset() {
    appState.currentView = VIEW_NAMES.overview;
    appState.workflowStep = WORKFLOW_STEPS.OVERVIEW;
    appState.activeSpecId = null;
    appState.isProcessing = false;
  },

  /**
   * Set active specification
   */
  setActiveSpec(specId: string | null) {
    appState.activeSpecId = specId;
  },

  /**
   * Set processing state
   */
  setProcessing(isProcessing: boolean) {
    appState.isProcessing = isProcessing;
  },
};

/**
 * Workflow actions for managing spec creation flow
 */
export const workflow = {
  /**
   * Start new specification creation
   */
  startNewSpec() {
    navigation.goTo(VIEW_NAMES.create);
    appState.activeSpecId = null;
    appState.chatHistory = [];
    appState.draftContent = null;
    appState.generatedOptions = [];
    appState.generatedTasks = [];
    appState.lastSavedAt = null;
  },

  /**
   * Complete interview and move to options
   */
  completeInterview() {
    navigation.nextStep();
  },

  /**
   * Select option and move to draft
   */
  selectOption(optionId: string) {
    // Option selection handled in options view
    navigation.nextStep();
  },

  /**
   * Approve draft and move to tasks
   */
  approveDraft() {
    navigation.nextStep();
  },

  /**
   * Submit completed spec and return to overview
   */
  submitSpec() {
    appState.workflowStep = WORKFLOW_STEPS.SUBMITTING;
    appState.isProcessing = true;

    // Reset after submission complete
    setTimeout(() => {
      navigation.reset();
      appState.isProcessing = false;
    }, 1000);
  },

  /**
   * Add chat message to history
   */
  addChatMessage(message: ChatMessage) {
    appState.chatHistory = [...appState.chatHistory, message];
  },

  /**
   * Clear chat history
   */
  clearChatHistory() {
    appState.chatHistory = [];
  },

  /**
   * Set generated options
   */
  setGeneratedOptions(options: SolutionOption[]) {
    appState.generatedOptions = options;
  },

  /**
   * Set generated tasks
   */
  setGeneratedTasks(tasks: Task[]) {
    appState.generatedTasks = tasks;
  },

  /**
   * Update draft content
   */
  updateDraftContent(content: string) {
    appState.draftContent = content;
    appState.lastSavedAt = new Date().toISOString();
  },

  /**
   * Get current workflow status
   */
  getStatus() {
    return {
      view: appState.currentView,
      step: appState.workflowStep,
      activeSpecId: appState.activeSpecId,
      hasChatHistory: appState.chatHistory.length > 0,
      hasDraft: appState.draftContent !== null,
      hasOptions: appState.generatedOptions.length > 0,
      hasTasks: appState.generatedTasks.length > 0,
      isProcessing: appState.isProcessing,
      lastSavedAt: appState.lastSavedAt,
    };
  },
};

/**
 * Computed workflow state
 * Returns a function to get current derived values (required for Svelte 5 module exports)
 */
export function getWorkflowState() {
  return {
    currentStepName: Object.keys(WORKFLOW_STEPS)[appState.workflowStep] || 'UNKNOWN',
    canGoBack: appState.workflowStep > WORKFLOW_STEPS.OVERVIEW,
    canGoForward: appState.workflowStep < WORKFLOW_STEPS.SUBMITTING && !appState.isProcessing,
    isAtStart: appState.workflowStep === WORKFLOW_STEPS.OVERVIEW,
    isAtEnd: appState.workflowStep >= WORKFLOW_STEPS.SUBMITTING,
    hasActiveSpec: appState.activeSpecId !== null,
    isDraft: appState.draftContent !== null && appState.lastSavedAt !== null,
  };
}

export { appState as default };
