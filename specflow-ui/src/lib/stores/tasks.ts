import { writable, derived, get } from "svelte/store";
import {
  type TaskCard,
  type CreateTaskInput,
  type UpdateTaskInput,
  type Stage,
  type TaskFilters,
  type TaskType,
  type Priority,
} from "$lib/types/task";
import { mockTasks } from "$lib/utils/mock-data";

/**
 * Tasks Store State Interface
 */
interface TasksState {
  tasks: TaskCard[];
  currentTask: TaskCard | null;
  filters: TaskFilters;
  isLoading: boolean;
  error: Error | null;
}

/**
 * Create the tasks store
 */
function createTasksStore() {
  const { subscribe, update, set } = writable<TasksState>({
    tasks: [...mockTasks],
    currentTask: null,
    filters: {
      type: null,
      status: null,
      spec: null,
      priority: null,
      search: "",
    },
    isLoading: false,
    error: null,
  });

  return {
    subscribe,

    /**
     * Get all tasks
     */
    getTasks: () => get({ subscribe }).tasks,

    /**
     * Get a task by ID
     */
    getTaskById: (taskId: string) => {
      const tasks = get({ subscribe }).tasks;
      return tasks.find((t) => t.id === taskId) || null;
    },

    /**
     * Add a new task
     */
    addTask: (input: CreateTaskInput) => {
      const newTask: TaskCard = {
        id: crypto.randomUUID(),
        title: input.title,
        description: input.description,
        type: input.type,
        stage: "DRAFT",
        spec: input.spec,
        priority: input.priority,
        assignee: null,
        progress: 0,
        tags: input.tags || [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      update((state) => ({
        ...state,
        tasks: [...state.tasks, newTask],
        currentTask: newTask,
      }));

      return newTask;
    },

    /**
     * Update a task
     */
    updateTask: (taskId: string, updates: Partial<UpdateTaskInput>) => {
      update((state) => {
        const tasks = state.tasks.map((task) => {
          if (task.id === taskId) {
            return {
              ...task,
              ...updates,
              updatedAt: new Date(),
            };
          }
          return task;
        });

        // Update current task if it's one being modified
        const currentTask =
          state.currentTask?.id === taskId
            ? { ...state.currentTask, ...updates, updatedAt: new Date() }
            : state.currentTask;

        return {
          ...state,
          tasks,
          currentTask,
        };
      });
    },

    /**
     * Delete a task
     */
    deleteTask: (taskId: string) => {
      update((state) => ({
        ...state,
        tasks: state.tasks.filter((t) => t.id !== taskId),
        currentTask:
          state.currentTask?.id === taskId ? null : state.currentTask,
      }));
    },

    /**
     * Move a task to a different stage
     */
    moveTask: (taskId: string, newStage: Stage) => {
      update((state) => {
        const tasks = state.tasks.map((task) => {
          if (task.id === taskId) {
            return {
              ...task,
              stage: newStage,
              updatedAt: new Date(),
              progress: ["TODO", "DRAFT"].includes(newStage)
                ? 0
                : ["DONE", "CLOSED"].includes(newStage)
                  ? 100
                  : task.progress,
            };
          }
          return task;
        });

        const currentTask =
          state.currentTask?.id === taskId
            ? { ...state.currentTask, stage: newStage, updatedAt: new Date() }
            : state.currentTask;

        return {
          ...state,
          tasks,
          currentTask,
        };
      });
    },

    /**
     * Set current task (for viewing/editing)
     */
    setCurrentTask: (task: TaskCard | null) => {
      update((state) => ({
        ...state,
        currentTask: task,
      }));
    },

    /**
     * Set loading state
     */
    setLoading: (isLoading: boolean) => {
      update((state) => ({
        ...state,
        isLoading,
      }));
    },

    /**
     * Set error state
     */
    setError: (error: Error | null) => {
      update((state) => ({
        ...state,
        error,
      }));
    },

    /**
     * Update filters
     */
    setFilters: (filters: Partial<TaskFilters>) => {
      update((state) => ({
        ...state,
        filters: {
          ...state.filters,
          ...filters,
        },
      }));
    },

    /**
     * Reset filters to defaults
     */
    resetFilters: () => {
      update((state) => ({
        ...state,
        filters: {
          type: null,
          status: null,
          spec: null,
          priority: null,
          search: "",
        },
      }));
    },

    /**
     * Reset store to initial state
     */
    reset: () => {
      set({
        tasks: [...mockTasks],
        currentTask: null,
        filters: {
          type: null,
          status: null,
          spec: null,
          priority: null,
          search: "",
        },
        isLoading: false,
        error: null,
      });
    },

    /**
     * Load tasks from data source (for future API integration)
     */
    loadTasks: async () => {
      update((state) => ({
        ...state,
        isLoading: true,
        error: null,
      }));

      try {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500));

        update((state) => ({
          ...state,
          tasks: [...mockTasks],
          isLoading: false,
        }));
      } catch (error) {
        update((state) => ({
          ...state,
          error:
            error instanceof Error ? error : new Error("Failed to load tasks"),
          isLoading: false,
        }));
      }
    },
  };
}

/**
 * Export the tasks store instance
 */
export const tasks = createTasksStore();

/**
 * Derived store for filtered tasks
 */
export const filteredTasks = derived([tasks], ([$tasks]) => {
  const { tasks: allTasks, filters } = $tasks;

  return allTasks.filter((task) => {
    // Filter by type
    if (filters.type && task.type !== filters.type) {
      return false;
    }

    // Filter by stage
    if (filters.status && task.stage !== filters.status) {
      return false;
    }

    // Filter by spec
    if (filters.spec && task.spec !== filters.spec) {
      return false;
    }

    // Filter by priority
    if (filters.priority && task.priority !== filters.priority) {
      return false;
    }

    // Filter by search
    if (filters.search) {
      const search = filters.search.toLowerCase();
      const matchesTitle = task.title.toLowerCase().includes(search);
      const matchesDescription = task.description
        .toLowerCase()
        .includes(search);
      const matchesSpec = task.spec.toLowerCase().includes(search);
      const matchesTags = task.tags?.some((tag) =>
        tag.toLowerCase().includes(search),
      );

      if (
        !matchesTitle &&
        !matchesDescription &&
        !matchesSpec &&
        !matchesTags
      ) {
        return false;
      }
    }

    return true;
  });
});

/**
 * Derived store for tasks grouped by stage
 */
export const tasksByStage = derived([filteredTasks], ([$filteredTasks]) => {
  const stages: Stage[] = [
    "DRAFT",
    "TODO",
    "IN_PROGRESS",
    "TESTING",
    "REVIEW",
    "DONE",
    "CLOSED",
  ];

  return stages.reduce(
    (acc, stage) => {
      acc[stage] = $filteredTasks.filter((task) => task.stage === stage);
      return acc;
    },
    {} as Record<Stage, TaskCard[]>,
  );
});

/**
 * Derived store for task counts by stage
 */
export const taskCounts = derived([tasksByStage], ([$tasksByStage]) => {
  const counts = {} as Record<Stage, number>;

  Object.entries($tasksByStage).forEach(([stage, tasks]) => {
    counts[stage as Stage] = tasks.length;
  });

  return counts;
});

/**
 * Derived store for unique specs
 */
export const uniqueSpecs = derived([tasks], ([$tasks]) => {
  const specs = new Set<string>();
  $tasks.tasks.forEach((task) => {
    if (task.spec) {
      specs.add(task.spec);
    }
  });
  return Array.from(specs).sort();
});

/**
 * Derived store for available filters
 */
export const availableFilters = derived([tasks], ([$tasks]) => {
  const taskTypes = new Set<TaskType>();
  const priorities = new Set<Priority>();

  $tasks.tasks.forEach((task) => {
    taskTypes.add(task.type);
    priorities.add(task.priority);
  });

  return {
    types: Array.from(taskTypes),
    priorities: Array.from(priorities).sort((a, b) => {
      const order = ["critical", "high", "medium", "low"];
      return order.indexOf(a) - order.indexOf(b);
    }),
  };
});

/**
 * Derived store for tasks in progress
 */
export const inProgressTasks = derived([tasks], ([$tasks]) =>
  $tasks.tasks.filter((task) => task.stage === "IN_PROGRESS"),
);

/**
 * Derived store for completed tasks
 */
export const completedTasks = derived([tasks], ([$tasks]) =>
  $tasks.tasks.filter((task) => ["DONE", "CLOSED"].includes(task.stage)),
);

/**
 * Derived store for overdue tasks (mock implementation)
 */
export const overdueTasks = derived([tasks], ([$tasks]) => {
  const now = new Date();
  const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  return $tasks.tasks.filter(
    (task) =>
      task.createdAt < oneWeekAgo && !["DONE", "CLOSED"].includes(task.stage),
  );
});
