/**
 * Interview Store - Chat Session Management
 * Manages AI interview conversation state and history
 */

import type { ChatMessage } from '$lib/types/spec';

/**
 * Interview state for active specification session
 */
export interface InterviewState {
  /** Whether interview is currently active */
  isActive: boolean;
  /** Chat message history */
  messages: ChatMessage[];
  /** Current question number */
  questionCount: number;
  /** Whether AI is processing/thinking */
  isProcessing: boolean;
  /** Whether interview is complete */
  isComplete: boolean;
  /** User's last response */
  lastResponse: string | null;
  /** Session ID for persistence */
  sessionId: string | null;
}

/**
 * Interview store using Svelte 5 runes
 */
class InterviewStore {
  private state = $state<InterviewState>({
    isActive: false,
    messages: [],
    questionCount: 0,
    isProcessing: false,
    isComplete: false,
    lastResponse: null,
    sessionId: null,
  });

  /**
   * Get current interview state
   */
  get stateValue() {
    return this.state;
  }

  /**
   * Start a new interview session
   */
  startInterview(specId: string, initialContext: { title: string; description: string; criteria: string[] }) {
    this.state.isActive = true;
    this.state.messages = [];
    this.state.questionCount = 0;
    this.state.isProcessing = false;
    this.state.isComplete = false;
    this.state.lastResponse = null;
    this.state.sessionId = `interview-${specId}-${Date.now()}`;

    // Add system message with context
    this.addMessage({
      id: `msg-system-${Date.now()}`,
      content: `Starting interview for: ${initialContext.title}\n\nContext:\n- Description: ${initialContext.description}\n- Acceptance Criteria: ${initialContext.criteria.join(', ')}`,
      role: 'system',
      timestamp: new Date().toISOString(),
    });
  }

  /**
   * Add a message to the chat history
   */
  addMessage(message: ChatMessage) {
    this.state.messages.push(message);

    if (message.role === 'user') {
      this.state.lastResponse = message.content;
    }
  }

  /**
   * Add user message
   */
  addUserMessage(content: string) {
    this.addMessage({
      id: `msg-user-${Date.now()}`,
      content,
      role: 'user',
      timestamp: new Date().toISOString(),
    });
  }

  /**
   * Add AI assistant message
   */
  addAssistantMessage(content: string) {
    this.addMessage({
      id: `msg-assistant-${Date.now()}`,
      content,
      role: 'assistant',
      timestamp: new Date().toISOString(),
    });

    if (this.state.isActive && !this.state.isComplete) {
      this.state.questionCount++;
    }
  }

  /**
   * Set processing state
   */
  setProcessing(isProcessing: boolean) {
    this.state.isProcessing = isProcessing;
  }

  /**
   * Mark interview as complete
   */
  completeInterview() {
    this.state.isComplete = true;
    this.state.isActive = false;
  }

  /**
   * Get all messages
   */
  getMessages(): ChatMessage[] {
    return [...this.state.messages];
  }

  /**
   * Get last user message
   */
  getLastUserMessage(): ChatMessage | null {
    const userMessages = this.state.messages.filter(m => m.role === 'user');
    return userMessages.length > 0 ? userMessages[userMessages.length - 1] : null;
  }

  /**
   * Get last assistant message
   */
  getLastAssistantMessage(): ChatMessage | null {
    const assistantMessages = this.state.messages.filter(m => m.role === 'assistant');
    return assistantMessages.length > 0 ? assistantMessages[assistantMessages.length - 1] : null;
  }

  /**
   * Clear all messages and reset state
   */
  reset() {
    this.state.isActive = false;
    this.state.messages = [];
    this.state.questionCount = 0;
    this.state.isProcessing = false;
    this.state.isComplete = false;
    this.state.lastResponse = null;
    this.state.sessionId = null;
  }

  /**
   * Export chat history for persistence
   */
  exportHistory(): { sessionId: string | null; messages: ChatMessage[]; exportedAt: string } {
    return {
      sessionId: this.state.sessionId,
      messages: [...this.state.messages],
      exportedAt: new Date().toISOString(),
    };
  }

  /**
   * Import chat history from persistence
   */
  importHistory(data: { sessionId: string | null; messages: ChatMessage[] }) {
    this.state.sessionId = data.sessionId;
    this.state.messages = data.messages;
    this.state.isActive = true;
    this.state.isComplete = false;
    this.state.questionCount = data.messages.filter(m => m.role === 'assistant').length;
  }

  /**
   * Get conversation context for LLM prompt
   */
  getConversationContext(): string {
    return this.state.messages
      .filter(m => m.role !== 'system')
      .map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`)
      .join('\n\n');
  }

  /**
   * Get message count by role
   */
  getMessageCountByRole(role: 'user' | 'assistant' | 'system'): number {
    return this.state.messages.filter(m => m.role === role).length;
  }
}

// Export singleton instance
export const interviewStore = new InterviewStore();

// Export state for direct binding in components
export const getInterviewState = () => interviewStore.stateValue;
