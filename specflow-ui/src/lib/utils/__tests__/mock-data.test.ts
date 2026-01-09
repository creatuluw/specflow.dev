/**
 * Mock Data Utility Tests
 * Following PRD 1: Complete UI Implementation
 * Test Data Management from Testing Strategy Guide
 */

import { describe, it, expect } from "vitest";
import {
  mockTasks,
  getTasksByStage,
  getTasksByType,
  getTasksByPriority,
  getTaskById,
  getTasksBySpec,
  stages,
  taskTypes,
  priorities,
  availableSpecs,
  mockUsers,
  mockErrors,
} from "../mock-data";
import type { TaskCard, Stage, TaskType, Priority } from "$lib/types/task";

describe("Mock Data - Initial Data", () => {
  it("has valid mock tasks array", () => {
    expect(Array.isArray(mockTasks)).toBe(true);
    expect(mockTasks.length).toBeGreaterThan(0);
  });

  it("each mock task has required properties", () => {
    mockTasks.forEach((task) => {
      expect(task).toHaveProperty("id");
      expect(task).toHaveProperty("title");
      expect(task).toHaveProperty("description");
      expect(task).toHaveProperty("type");
      expect(task).toHaveProperty("stage");
      expect(task).toHaveProperty("spec");
      expect(task).toHaveProperty("priority");
      expect(task).toHaveProperty("assignee");
      expect(task).toHaveProperty("progress");
      expect(task).toHaveProperty("createdAt");
      expect(task).toHaveProperty("updatedAt");
      expect(task).toHaveProperty("tags");
      expect(task).toHaveProperty("status");
    });
  });

  it("each task has valid ID format", () => {
    mockTasks.forEach((task) => {
      expect(typeof task.id).toBe("string");
      expect(task.id.length).toBeGreaterThan(0);
    });
  });

  it("each task has valid stage value", () => {
    const validStages: Stage[] = [
      "DRAFT",
      "TODO",
      "IN_PROGRESS",
      "TESTING",
      "REVIEW",
      "DONE",
      "CLOSED",
    ];

    mockTasks.forEach((task) => {
      expect(validStages).toContain(task.stage);
    });
  });

  it("each task has valid type value", () => {
    const validTypes: TaskType[] = ["feature", "bug", "refactor"];

    mockTasks.forEach((task) => {
      expect(validTypes).toContain(task.type);
    });
  });

  it("each task has valid priority value", () => {
    const validPriorities: Priority[] = ["critical", "high", "medium", "low"];

    mockTasks.forEach((task) => {
      expect(validPriorities).toContain(task.priority);
    });
  });

  it("each task has progress between 0 and 100", () => {
    mockTasks.forEach((task) => {
      expect(task.progress).toBeGreaterThanOrEqual(0);
      expect(task.progress).toBeLessThanOrEqual(100);
    });
  });

  it("each task has valid dates", () => {
    mockTasks.forEach((task) => {
      expect(task.createdAt).toBeInstanceOf(Date);
      expect(task.updatedAt).toBeInstanceOf(Date);
      expect(task.createdAt.getTime()).toBeLessThanOrEqual(
        task.updatedAt.getTime(),
      );
    });
  });

  it("tags array is properly formatted", () => {
    mockTasks.forEach((task) => {
      expect(Array.isArray(task.tags)).toBe(true);
      task.tags.forEach((tag) => {
        expect(typeof tag).toBe("string");
      });
    });
  });

  it("tasks have unique IDs", () => {
    const ids = mockTasks.map((task) => task.id);
    const uniqueIds = new Set(ids);
    expect(uniqueIds.size).toBe(ids.length);
  });
});

describe("Mock Data - Stages Configuration", () => {
  it("has valid stages array", () => {
    expect(Array.isArray(stages)).toBe(true);
    expect(stages.length).toBeGreaterThan(0);
  });

  it("each stage has required properties", () => {
    stages.forEach((stage) => {
      expect(stage).toHaveProperty("id");
      expect(stage).toHaveProperty("name");
      expect(stage).toHaveProperty("description");
      expect(stage).toHaveProperty("color");
      expect(stage).toHaveProperty("agent");
    });
  });

  it("stage IDs are unique", () => {
    const stageIds = stages.map((s) => s.id);
    const uniqueIds = new Set(stageIds);
    expect(uniqueIds.size).toBe(stageIds.length);
  });

  it("stage colors are valid CSS class names", () => {
    stages.forEach((stage) => {
      expect(stage.color).toMatch(/^stages-/);
    });
  });

  it("stages are in logical order", () => {
    const expectedOrder = [
      "DRAFT",
      "TODO",
      "IN_PROGRESS",
      "TESTING",
      "REVIEW",
      "DONE",
      "CLOSED",
    ];
    const actualOrder = stages.map((s) => s.id);
    expect(actualOrder).toEqual(expectedOrder);
  });

  it("each stage has a name", () => {
    stages.forEach((stage) => {
      expect(typeof stage.name).toBe("string");
      expect(stage.name.length).toBeGreaterThan(0);
    });
  });

  it("each stage has a description", () => {
    stages.forEach((stage) => {
      expect(typeof stage.description).toBe("string");
      expect(stage.description.length).toBeGreaterThan(0);
    });
  });
});

describe("Mock Data - Task Types Configuration", () => {
  it("has valid task types array", () => {
    expect(Array.isArray(taskTypes)).toBe(true);
    expect(taskTypes.length).toBeGreaterThan(0);
  });

  it("each task type has required properties", () => {
    taskTypes.forEach((taskType) => {
      expect(taskType).toHaveProperty("id");
      expect(taskType).toHaveProperty("name");
      expect(taskType).toHaveProperty("icon");
      expect(taskType).toHaveProperty("color");
      expect(taskType).toHaveProperty("description");
    });
  });

  it("task type IDs are valid", () => {
    const validTypes: TaskType[] = ["feature", "bug", "refactor"];

    taskTypes.forEach((taskType) => {
      expect(validTypes).toContain(taskType.id);
    });
  });

  it("each task type has an icon", () => {
    taskTypes.forEach((taskType) => {
      expect(typeof taskType.icon).toBe("string");
      expect(taskType.icon.length).toBeGreaterThan(0);
    });
  });
});

describe("Mock Data - Priorities Configuration", () => {
  it("has valid priorities array", () => {
    expect(Array.isArray(priorities)).toBe(true);
    expect(priorities.length).toBeGreaterThan(0);
  });

  it("each priority has required properties", () => {
    priorities.forEach((priority) => {
      expect(priority).toHaveProperty("id");
      expect(priority).toHaveProperty("name");
      expect(priority).toHaveProperty("icon");
      expect(priority).toHaveProperty("color");
      expect(priority).toHaveProperty("description");
    });
  });

  it("priorities are in correct order (lowest to highest)", () => {
    const expectedOrder = ["low", "medium", "high", "critical"];
    const actualOrder = priorities.map((p) => p.id);
    expect(actualOrder).toEqual(expectedOrder);
  });

  it("each priority has an icon", () => {
    priorities.forEach((priority) => {
      expect(typeof priority.icon).toBe("string");
      expect(priority.icon.length).toBeGreaterThan(0);
    });
  });
});

describe("Mock Data - Available Specs", () => {
  it("has valid specs array", () => {
    expect(Array.isArray(availableSpecs)).toBe(true);
    expect(availableSpecs.length).toBeGreaterThan(0);
  });

  it("each spec is a non-empty string", () => {
    availableSpecs.forEach((spec) => {
      expect(typeof spec).toBe("string");
      expect(spec.length).toBeGreaterThan(0);
    });
  });

  it("specs are unique", () => {
    const uniqueSpecs = new Set(availableSpecs);
    expect(uniqueSpecs.size).toBe(availableSpecs.length);
  });
});

describe("Mock Data - Mock Users", () => {
  it("has valid mock users array", () => {
    expect(Array.isArray(mockUsers)).toBe(true);
    expect(mockUsers.length).toBeGreaterThan(0);
  });

  it("each user has required properties", () => {
    mockUsers.forEach((user) => {
      expect(user).toHaveProperty("id");
      expect(user).toHaveProperty("name");
      expect(user).toHaveProperty("avatar");
    });
  });

  it("users have unique IDs", () => {
    const userIds = mockUsers.map((u) => u.id);
    const uniqueIds = new Set(userIds);
    expect(uniqueIds.size).toBe(userIds.length);
  });
});

describe("Mock Data - Mock Errors", () => {
  it("has valid mock errors array", () => {
    expect(Array.isArray(mockErrors)).toBe(true);
    expect(mockErrors.length).toBeGreaterThan(0);
  });

  it("each error has required properties", () => {
    mockErrors.forEach((error) => {
      expect(error).toHaveProperty("id");
      expect(error).toHaveProperty("type");
      expect(error).toHaveProperty("title");
      expect(error).toHaveProperty("message");
      expect(error).toHaveProperty("timestamp");
      expect(error).toHaveProperty("retryable");
    });
  });

  it("error types are valid", () => {
    const validTypes = ["network", "validation", "system"];
    mockErrors.forEach((error) => {
      expect(validTypes).toContain(error.type);
    });
  });

  it("errors have unique IDs", () => {
    const errorIds = mockErrors.map((e) => e.id);
    const uniqueIds = new Set(errorIds);
    expect(uniqueIds.size).toBe(errorIds.length);
  });
});

describe("Mock Data - Helper Functions", () => {
  describe("getTasksByStage", () => {
    it("returns tasks for specified stage", () => {
      const todoTasks = getTasksByStage("TODO");

      expect(Array.isArray(todoTasks)).toBe(true);
      todoTasks.forEach((task) => {
        expect(task.stage).toBe("TODO");
      });
    });

    it("returns empty array for stage with no tasks", () => {
      const tasks = getTasksByStage("NONEXISTENT");
      expect(Array.isArray(tasks)).toBe(true);
      expect(tasks).toHaveLength(0);
    });

    it("returns tasks for all stages", () => {
      const allStages: Stage[] = [
        "DRAFT",
        "TODO",
        "IN_PROGRESS",
        "TESTING",
        "REVIEW",
        "DONE",
        "CLOSED",
      ];

      allStages.forEach((stage) => {
        const stageTasks = getTasksByStage(stage);
        expect(Array.isArray(stageTasks)).toBe(true);
        stageTasks.forEach((task) => {
          expect(task.stage).toBe(stage);
        });
      });
    });

    it("handles case-sensitive stage names", () => {
      const todoTasks = getTasksByStage("TODO");
      const invalidTasks = getTasksByStage("todo");

      expect(todoTasks.length).toBeGreaterThanOrEqual(0);
      expect(invalidTasks.length).toBe(0);
    });

    it("tasks from all stages equal total task count", () => {
      const allStages: Stage[] = [
        "DRAFT",
        "TODO",
        "IN_PROGRESS",
        "TESTING",
        "REVIEW",
        "DONE",
        "CLOSED",
      ];
      let totalCount = 0;

      allStages.forEach((stage) => {
        totalCount += getTasksByStage(stage).length;
      });

      expect(totalCount).toBe(mockTasks.length);
    });
  });

  describe("getTasksByType", () => {
    it("returns tasks for specified type", () => {
      const featureTasks = getTasksByType("feature");

      expect(Array.isArray(featureTasks)).toBe(true);
      featureTasks.forEach((task) => {
        expect(task.type).toBe("feature");
      });
    });

    it("returns empty array for type with no tasks", () => {
      const tasks = getTasksByType("nonexistent");
      expect(Array.isArray(tasks)).toBe(true);
      expect(tasks).toHaveLength(0);
    });

    it("returns tasks for all valid types", () => {
      const allTypes: TaskType[] = ["feature", "bug", "refactor"];

      allTypes.forEach((type) => {
        const typeTasks = getTasksByType(type);
        expect(Array.isArray(typeTasks)).toBe(true);
        typeTasks.forEach((task) => {
          expect(task.type).toBe(type);
        });
      });
    });

    it("handles case-sensitive type names", () => {
      const featureTasks = getTasksByType("feature");
      const invalidTasks = getTasksByType("FEATURE");

      expect(featureTasks.length).toBeGreaterThanOrEqual(0);
      expect(invalidTasks.length).toBe(0);
    });
  });

  describe("getTasksByPriority", () => {
    it("returns tasks for specified priority", () => {
      const highPriorityTasks = getTasksByPriority("high");

      expect(Array.isArray(highPriorityTasks)).toBe(true);
      highPriorityTasks.forEach((task) => {
        expect(task.priority).toBe("high");
      });
    });

    it("returns empty array for priority with no tasks", () => {
      const tasks = getTasksByPriority("nonexistent");
      expect(Array.isArray(tasks)).toBe(true);
      expect(tasks).toHaveLength(0);
    });

    it("returns tasks for all valid priorities", () => {
      const allPriorities: Priority[] = ["critical", "high", "medium", "low"];

      allPriorities.forEach((priority) => {
        const priorityTasks = getTasksByPriority(priority);
        expect(Array.isArray(priorityTasks)).toBe(true);
        priorityTasks.forEach((task) => {
          expect(task.priority).toBe(priority);
        });
      });
    });

    it("handles case-sensitive priority names", () => {
      const highTasks = getTasksByPriority("high");
      const invalidTasks = getTasksByPriority("HIGH");

      expect(highTasks.length).toBeGreaterThanOrEqual(0);
      expect(invalidTasks.length).toBe(0);
    });
  });

  describe("getTaskById", () => {
    it("returns task with matching ID", () => {
      if (mockTasks.length > 0) {
        const targetTask = mockTasks[0];
        const foundTask = getTaskById(targetTask.id);

        expect(foundTask).toBeDefined();
        expect(foundTask?.id).toBe(targetTask.id);
        expect(foundTask?.title).toBe(targetTask.title);
      }
    });

    it("returns undefined for non-existent ID", () => {
      const foundTask = getTaskById("non-existent-id");
      expect(foundTask).toBeUndefined();
    });

    it("returns undefined for empty ID", () => {
      const foundTask = getTaskById("");
      expect(foundTask).toBeUndefined();
    });

    it("finds all existing tasks by their IDs", () => {
      mockTasks.forEach((task) => {
        const foundTask = getTaskById(task.id);
        expect(foundTask).toBeDefined();
        expect(foundTask?.id).toBe(task.id);
      });
    });

    it("returns reference to the same task object", () => {
      if (mockTasks.length > 0) {
        const targetTask = mockTasks[0];
        const foundTask = getTaskById(targetTask.id);

        expect(foundTask).toBe(targetTask);
      }
    });
  });

  describe("getTasksBySpec", () => {
    it("returns tasks for specified spec", () => {
      const authTasks = getTasksBySpec("auth");

      expect(Array.isArray(authTasks)).toBe(true);
      authTasks.forEach((task) => {
        expect(task.spec).toBe("auth");
      });
    });

    it("returns empty array for spec with no tasks", () => {
      const tasks = getTasksBySpec("nonexistent");
      expect(Array.isArray(tasks)).toBe(true);
      expect(tasks).toHaveLength(0);
    });

    it("returns tasks for all available specs", () => {
      availableSpecs.forEach((spec) => {
        const specTasks = getTasksBySpec(spec);
        expect(Array.isArray(specTasks)).toBe(true);
        specTasks.forEach((task) => {
          expect(task.spec).toBe(spec);
        });
      });
    });
  });
});

describe("Mock Data - Integration Tests", () => {
  it("consistency between tasks and helper functions", () => {
    // Verify that getTasksByStage returns subset of mockTasks
    const allStages: Stage[] = [
      "DRAFT",
      "TODO",
      "IN_PROGRESS",
      "TESTING",
      "REVIEW",
      "DONE",
      "CLOSED",
    ];
    let totalCount = 0;

    allStages.forEach((stage) => {
      const stageTasks = getTasksByStage(stage);
      totalCount += stageTasks.length;

      // Verify each task appears in correct stage filter
      stageTasks.forEach((task) => {
        expect(mockTasks.some((t) => t.id === task.id)).toBe(true);
      });
    });

    expect(totalCount).toBe(mockTasks.length);

    // Verify that each task appears in correct type filter
    mockTasks.forEach((task) => {
      const typeTasks = getTasksByType(task.type);
      expect(typeTasks.some((t) => t.id === task.id)).toBe(true);
    });

    // Verify that each task appears in correct priority filter
    mockTasks.forEach((task) => {
      const priorityTasks = getTasksByPriority(task.priority);
      expect(priorityTasks.some((t) => t.id === task.id)).toBe(true);
    });

    // Verify that each task appears in correct spec filter
    mockTasks.forEach((task) => {
      const specTasks = getTasksBySpec(task.spec);
      expect(specTasks.some((t) => t.id === task.id)).toBe(true);
    });
  });

  it("multiple filters work together correctly", () => {
    // Get tasks by stage
    const todoTasks = getTasksByStage("TODO");

    // Filter those by type
    const featureTodos = todoTasks.filter((t) => t.type === "feature");

    // Filter those by priority
    const highPriorityFeatureTodos = featureTodos.filter(
      (t) => t.priority === "high",
    );

    // Verify all conditions
    highPriorityFeatureTodos.forEach((task) => {
      expect(task.stage).toBe("TODO");
      expect(task.type).toBe("feature");
      expect(task.priority).toBe("high");
    });
  });

  it("task progress aligns with stage", () => {
    const doneTasks = getTasksByStage("DONE");
    doneTasks.forEach((task) => {
      expect(task.progress).toBe(100);
    });

    const closedTasks = getTasksByStage("CLOSED");
    closedTasks.forEach((task) => {
      expect(task.progress).toBe(100);
    });

    const todoTasks = getTasksByStage("TODO");
    todoTasks.forEach((task) => {
      expect(task.progress).toBe(0);
    });

    const draftTasks = getTasksByStage("DRAFT");
    draftTasks.forEach((task) => {
      expect(task.progress).toBe(0);
    });
  });
});

describe("Mock Data - Edge Cases", () => {
  it("handles empty string in filters", () => {
    const tasks = getTasksBySpec("");
    expect(Array.isArray(tasks)).toBe(true);
    expect(tasks).toHaveLength(0);
  });

  it("handles very long ID lookup", () => {
    const longId = "very-long-id-with-many-characters-1234567890";
    const foundTask = getTaskById(longId);
    expect(foundTask).toBeUndefined();
  });

  it("handles special characters in filters", () => {
    const tasks = getTasksBySpec("spec-with-special-chars@#$%");
    expect(Array.isArray(tasks)).toBe(true);
    expect(tasks).toHaveLength(0);
  });
});

describe("Mock Data - Performance", () => {
  it("filters tasks efficiently", () => {
    const startTime = performance.now();

    for (let i = 0; i < 100; i++) {
      getTasksByStage("TODO");
      getTasksByType("feature");
      getTasksByPriority("high");
      getTasksBySpec("auth");
    }

    const endTime = performance.now();
    const duration = endTime - startTime;

    // Should perform 400 filter operations in less than 100ms
    expect(duration).toBeLessThan(100);
  });

  it("finds task by ID efficiently", () => {
    const testTask = mockTasks[0];

    const startTime = performance.now();

    for (let i = 0; i < 100; i++) {
      getTaskById(testTask.id);
    }

    const endTime = performance.now();
    const duration = endTime - startTime;

    // Should perform 100 lookups in less than 50ms
    expect(duration).toBeLessThan(50);
  });
});

describe("Mock Data - Task Distribution", () => {
  it("has tasks in multiple stages", () => {
    const uniqueStages = new Set(mockTasks.map((t) => t.stage));
    expect(uniqueStages.size).toBeGreaterThan(1);
  });

  it("has tasks of multiple types", () => {
    const uniqueTypes = new Set(mockTasks.map((t) => t.type));
    expect(uniqueTypes.size).toBeGreaterThan(1);
  });

  it("has tasks with multiple priorities", () => {
    const uniquePriorities = new Set(mockTasks.map((t) => t.priority));
    expect(uniquePriorities.size).toBeGreaterThan(1);
  });

  it("has tasks in multiple specs", () => {
    const uniqueSpecs = new Set(mockTasks.map((t) => t.spec));
    expect(uniqueSpecs.size).toBeGreaterThan(1);
  });
});

describe("Mock Data - Realistic Data Quality", () => {
  it("tasks have realistic titles", () => {
    mockTasks.forEach((task) => {
      expect(task.title.length).toBeGreaterThan(5);
      expect(task.title.length).toBeLessThan(200);
    });
  });

  it("tasks have realistic descriptions", () => {
    mockTasks.forEach((task) => {
      expect(task.description.length).toBeGreaterThan(10);
      expect(task.description.length).toBeLessThan(500);
    });
  });

  it("tasks have valid status values", () => {
    const validStatuses = [
      "ready",
      "implementing validation",
      "gathering requirements",
      "testing 2fa flows",
      "awaiting code review",
      "ready for deployment",
      "deployed",
      "testing on various devices",
      "defining requirements",
    ];

    mockTasks.forEach((task) => {
      expect(validStatuses).toContain(task.status);
    });
  });

  it("assigned users exist in mockUsers", () => {
    mockTasks.forEach((task) => {
      if (task.assignee) {
        const userExists = mockUsers.some((u) => u.id === task.assignee);
        expect(userExists).toBe(true);
      }
    });
  });
});
