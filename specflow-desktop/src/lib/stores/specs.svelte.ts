/**
 * SpecFlow Desktop - Specs Store
 * Manages specification file state and operations using Svelte 5 runes
 */

import type { SpecFile, SpecMetadata, SpecStatus, SpecCard } from '$lib/types/spec';

/**
 * Reactive state for specifications
 */
export const specsState = $state<{
  /** All loaded specifications */
  items: SpecCard[];
  /** Currently active specification */
  activeSpec: SpecFile | null;
  /** Loading state */
  isLoading: boolean;
  /** Error message if any */
  error: string | null;
  /** Last sync timestamp */
  lastSyncedAt: string | null;
}>({
  items: [],
  activeSpec: null,
  isLoading: false,
  error: null,
  lastSyncedAt: null,
});

/**
 * Specification Store Actions
 */
export const specsStore = {
  /**
   * Load all specifications from file system
   */
  async loadAll(projectPath: string): Promise<void> {
    specsState.isLoading = true;
    specsState.error = null;

    try {
      // TODO: Integrate with file system service in Phase 2
      // For now, simulate loading
      await new Promise(resolve => setTimeout(resolve, 300));

      // Mock data - will be replaced with actual FS calls
      specsState.items = [
        {
          id: 'spec-001',
          title: 'Real-time Notification System',
          status: 'completed',
          createdAt: '2024-01-15T10:30:00Z',
          updatedAt: '2024-01-15T14:22:00Z',
          description: 'In-app notifications for user activities and updates',
          taskCount: 12,
          completedTaskCount: 12,
        },
        {
          id: 'spec-002',
          title: 'User Authentication Module',
          status: 'approved',
          createdAt: '2024-01-14T09:00:00Z',
          updatedAt: '2024-01-14T16:45:00Z',
          description: 'JWT-based authentication with refresh tokens',
          taskCount: 8,
          completedTaskCount: 0,
        },
        {
          id: 'spec-003',
          title: 'API Rate Limiting',
          status: 'draft',
          createdAt: '2024-01-13T11:15:00Z',
          updatedAt: '2024-01-13T11:15:00Z',
          description: 'Rate limiting middleware for API endpoints',
          taskCount: 0,
          completedTaskCount: 0,
        },
      ];

      specsState.lastSyncedAt = new Date().toISOString();
    } catch (err) {
      specsState.error = err instanceof Error ? err.message : 'Failed to load specifications';
    } finally {
      specsState.isLoading = false;
    }
  },

  /**
   * Get a single specification by ID
   */
  getSpecById(id: string): SpecCard | undefined {
    return specsState.items.find(spec => spec.id === id);
  },

  /**
   * Set the active specification for editing/viewing
   */
  setActiveSpec(spec: SpecFile | null): void {
    specsState.activeSpec = spec;
  },

  /**
   * Create a new specification
   */
  async createSpec(metadata: SpecMetadata, content: string): Promise<SpecFile | null> {
    specsState.isLoading = true;
    specsState.error = null;

    try {
      const newSpec: SpecFile = {
        metadata,
        content,
        frontmatterFormat: 'yaml',
      };

      // TODO: Save to file system via SpecStorage service
      // For now, add to local state
      specsState.items.unshift({
        id: metadata.id,
        title: metadata.title,
        status: metadata.status,
        createdAt: metadata.createdAt,
        updatedAt: metadata.updatedAt,
        description: metadata.description || '',
        taskCount: 0,
        completedTaskCount: 0,
      });

      specsState.activeSpec = newSpec;
      specsState.lastSyncedAt = new Date().toISOString();

      return newSpec;
    } catch (err) {
      specsState.error = err instanceof Error ? err.message : 'Failed to create specification';
      return null;
    } finally {
      specsState.isLoading = false;
    }
  },

  /**
   * Update an existing specification
   */
  async updateSpec(id: string, updates: Partial<SpecMetadata>): Promise<void> {
    specsState.isLoading = true;
    specsState.error = null;

    try {
      const specIndex = specsState.items.findIndex(s => s.id === id);
      if (specIndex === -1) {
        throw new Error('Specification not found');
      }

      const spec = specsState.items[specIndex];
      specsState.items[specIndex] = {
        ...spec,
        ...updates,
        updatedAt: new Date().toISOString(),
      };

      // Update active spec if it's the same
      if (specsState.activeSpec?.metadata.id === id) {
        specsState.activeSpec = {
          ...specsState.activeSpec,
          metadata: {
            ...specsState.activeSpec.metadata,
            ...updates,
            updatedAt: new Date().toISOString(),
          },
        };
      }

      specsState.lastSyncedAt = new Date().toISOString();
    } catch (err) {
      specsState.error = err instanceof Error ? err.message : 'Failed to update specification';
    } finally {
      specsState.isLoading = false;
    }
  },

  /**
   * Update specification status
   */
  async updateStatus(id: string, status: SpecStatus): Promise<void> {
    await this.updateSpec(id, { status });
  },

  /**
   * Delete a specification
   */
  async deleteSpec(id: string): Promise<void> {
    specsState.isLoading = true;
    specsState.error = null;

    try {
      const specIndex = specsState.items.findIndex(s => s.id === id);
      if (specIndex === -1) {
        throw new Error('Specification not found');
      }

      specsState.items.splice(specIndex, 1);

      // Clear active spec if it was deleted
      if (specsState.activeSpec?.metadata.id === id) {
        specsState.activeSpec = null;
      }

      // TODO: Delete from file system via SpecStorage service
      specsState.lastSyncedAt = new Date().toISOString();
    } catch (err) {
      specsState.error = err instanceof Error ? err.message : 'Failed to delete specification';
    } finally {
      specsState.isLoading = false;
    }
  },

  /**
   * Get specifications by status
   */
  getByStatus(status: SpecStatus): SpecCard[] {
    return specsState.items.filter(spec => spec.status === status);
  },

  /**
   * Get draft specifications
   */
  getDrafts(): SpecCard[] {
    return this.getByStatus('draft');
  },

  /**
   * Get approved specifications
   */
  getApproved(): SpecCard[] {
    return this.getByStatus('approved');
  },

  /**
   * Get completed specifications
   */
  getCompleted(): SpecCard[] {
    return this.getByStatus('completed');
  },

  /**
   * Get specification count by status
   */
  getCountByStatus(): Record<SpecStatus, number> {
    return {
      draft: specsState.items.filter(s => s.status === 'draft').length,
      approved: specsState.items.filter(s => s.status === 'approved').length,
      completed: specsState.items.filter(s => s.status === 'completed').length,
    };
  },

  /**
   * Clear all specifications (for testing)
   */
  clear(): void {
    specsState.items = [];
    specsState.activeSpec = null;
    specsState.error = null;
    specsState.lastSyncedAt = null;
  },

  /**
   * Clear error state
   */
  clearError(): void {
    specsState.error = null;
  },
};

/**
 * Computed getters for spec statistics
 * Returns a function to get current derived values (required for Svelte 5 module exports)
 */
export function getSpecStats() {
  return {
    total: specsState.items.length,
    draftCount: specsState.items.filter(s => s.status === 'draft').length,
    approvedCount: specsState.items.filter(s => s.status === 'approved').length,
    completedCount: specsState.items.filter(s => s.status === 'completed').length,
    totalTasks: specsState.items.reduce((sum, s) => sum + (s.taskCount || 0), 0),
    completedTasks: specsState.items.reduce((sum, s) => sum + (s.completedTaskCount || 0), 0),
  };
}
