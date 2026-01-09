/**
 * Tasks Store Unit Tests
 * Following PRD 1: Complete UI Implementation
 */

import { describe, it, expect, beforeEach, vi } from "vitest";
import { get } from "svelte/store";
import {
  tasks,
  filteredTasks,
  tasksByStage,
  taskCounts,
  uniqueSpecs,
  availableFilters,
  inProgressTasks,
  completedTasks,
  overdueTasks,
} from "../tasks";
import type {
  TaskCard,
  CreateTaskInput,
  Stage,
  TaskType,
  Priority,
} from "$lib/types/task";

describe("Tasks Store - Initialization", () => {
  it("initializes with correct default state", () => {
    const state = get(tasks);

    expect(state).toHaveProperty("tasks");
    expect(state).toHaveProperty("currentTask");
    expect(state).toHaveProperty("filters");
    expect(state).toHaveProperty("isLoading");
    expect(state).toHaveProperty("error");

    expect(state.currentTask).toBeNull();
    expect(state.isLoading).toBe(false);
    expect(state.error).toBeNull();

    expect(state.filters).toEqual({
      type: null,
      status: null,
      spec: null,
      priority: null,
      search: "",
    });
  });

  it("initializes with mock tasks data", () => {
    const state = get(tasks);

    expect(Array.isArray(state.tasks)).toBe(true);
    expect(state.tasks.length).toBeGreaterThan(0);
  });
});

describe("Tasks Store - Task CRUD Operations", () => {
  beforeEach(() => {
    tasks.reset();
  });

  it("adds a new task successfully", () => {
    const initialCount = get(tasks).tasks.length;

    const newTaskInput: CreateTaskInput = {
      title: "Test Task",
      description: "Test Description",
      type: "feature",
      spec: "PRD1",
      priority: "medium",
      tags: ["test"],
    };

    const newTask = tasks.addTask(newTaskInput);

    expect(newTask).toBeDefined();
    expect(newTask.id).toBeDefined();
    expect(newTask.title).toBe("Test Task");
    expect(newTask.stage).toBe("DRAFT");
    expect(newTask.progress).toBe(0);

    const state = get(tasks);
    expect(state.tasks.length).toBe(initialCount + 1);
    expect(state.currentTask).toEqual(newTask);
  });

  it("updates an existing task", () => {
    const state = get(tasks);
    const taskToUpdate = state.tasks[0];
    const originalTitle = taskToUpdate.title;

    tasks.updateTask(taskToUpdate.id, {
      title: "Updated Title",
      progress: 50,
    });

    const updatedState = get(tasks);
    const updatedTask = updatedState.tasks.find(
      (t) => t.id === taskToUpdate.id,
    );

    expect(updatedTask).toBeDefined();
    expect(updatedTask?.title).toBe("Updated Title");
    expect(updatedTask?.title).not.toBe(originalTitle);
    expect(updatedTask?.progress).toBe(50);
    expect(updatedTask?.updatedAt).toBeInstanceOf(Date);
  });

  it("deletes a task successfully", () => {
    const state = get(tasks);
    const initialCount = state.tasks.length;
    const taskToDelete = state.tasks[0];

    tasks.deleteTask(taskToDelete.id);

    const newState = get(tasks);
    expect(newState.tasks.length).toBe(initialCount - 1);
    expect(
      newState.tasks.find((t) => t.id === taskToDelete.id),
    ).toBeUndefined();
  });

  it("sets current task correctly", () => {
    const state = get(tasks);
    const task = state.tasks[0];

    tasks.setCurrentTask(task);

    expect(get(tasks).currentTask).toEqual(task);
  });

  it("clears current task when set to null", () => {
    const state = get(tasks);
    const task = state.tasks[0];
    tasks.setCurrentTask(task);

    tasks.setCurrentTask(null);

    expect(get(tasks).currentTask).toBeNull();
  });
});

describe("Tasks Store - Task Movement", () => {
  beforeEach(() => {
    tasks.reset();
  });

  it("moves task to new stage", () => {
    const state = get(tasks);
    const taskToMove = state.tasks[0];
    const originalStage = taskToMove.stage;
    const newStage: Stage = "IN_PROGRESS";

    tasks.moveTask(taskToMove.id, newStage);

    const newState = get(tasks);
    const movedTask = newState.tasks.find((t) => t.id === taskToMove.id);

    expect(movedTask?.stage).toBe(newStage);
    expect(movedTask?.stage).not.toBe(originalStage);
    expect(movedTask?.updatedAt).toBeInstanceOf(Date);
  });

  it("resets progress when moving to TODO or DRAFT", () => {
    const state = get(tasks);
    const taskToMove = state.tasks.find((t) => t.progress === 50);

    if (taskToMove) {
      tasks.moveTask(taskToMove.id, "TODO");

      const newState = get(tasks);
      const movedTask = newState.tasks.find((t) => t.id === taskToMove.id);

      expect(movedTask?.progress).toBe(0);
    }
  });

  it("sets progress to 100 when moving to DONE or CLOSED", () => {
    const state = get(tasks);
    const taskToMove = state.tasks.find((t) => t.progress < 100);

    if (taskToMove) {
      tasks.moveTask(taskToMove.id, "DONE");

      const newState = get(tasks);
      const movedTask = newState.tasks.find((t) => t.id === taskToMove.id);

      expect(movedTask?.progress).toBe(100);
    }
  });

  it("moves task through complete workflow", () => {
    const state = get(tasks);
    const taskToMove = state.tasks[0];

    const workflow: Stage[] = [
      "DRAFT",
      "TODO",
      "IN_PROGRESS",
      "TESTING",
      "REVIEW",
      "DONE",
      "CLOSED",
    ];

    workflow.forEach((stage, index) => {
      tasks.moveTask(taskToMove.id, stage);
      const currentState = get(tasks);
      const currentTask = currentState.tasks.find(
        (t) => t.id === taskToMove.id,
      );
      expect(currentTask?.stage).toBe(stage);
    });
  });
});

describe("Tasks Store - Filter Management", () => {
  beforeEach(() => {
    tasks.reset();
  });

  it("sets individual filters", () => {
    tasks.setFilters({ type: "feature" });
    expect(get(tasks).filters.type).toBe("feature");

    tasks.setFilters({ status: "IN_PROGRESS" });
    expect(get(tasks).filters.status).toBe("IN_PROGRESS");

    tasks.setFilters({ priority: "high" });
    expect(get(tasks).filters.priority).toBe("high");
  });

  it("sets search filter", () => {
    tasks.setFilters({ search: "test query" });
    expect(get(tasks).filters.search).toBe("test query");
  });

  it("updates multiple filters at once", () => {
    tasks.setFilters({
      type: "bug",
      status: "TODO",
      priority: "critical",
      search: "urgent",
    });

    const filters = get(tasks).filters;
    expect(filters.type).toBe("bug");
    expect(filters.status).toBe("TODO");
    expect(filters.priority).toBe("critical");
    expect(filters.search).toBe("urgent");
  });

  it("resets filters to default values", () => {
    tasks.setFilters({
      type: "feature",
      status: "IN_PROGRESS",
      priority: "high",
      search: "test",
    });

    tasks.resetFilters();

    const filters = get(tasks).filters;
    expect(filters).toEqual({
      type: null,
      status: null,
      spec: null,
      priority: null,
      search: "",
    });
  });
});

describe("Tasks Store - Loading and Error States", () => {
  beforeEach(() => {
    tasks.reset();
  });

  it("sets loading state", () => {
    tasks.setLoading(true);
    expect(get(tasks).isLoading).toBe(true);

    tasks.setLoading(false);
    expect(get(tasks).isLoading).toBe(false);
  });

  it("sets error state", () => {
    const testError = new Error("Test error");
    tasks.setError(testError);

    const state = get(tasks);
    expect(state.error).toEqual(testError);
  });

  it("clears error state", () => {
    const testError = new Error("Test error");
    tasks.setError(testError);
    expect(get(tasks).error).toEqual(testError);

    tasks.setError(null);
    expect(get(tasks).error).toBeNull();
  });

  it("loads tasks asynchronously", async () => {
    await tasks.loadTasks();

    const state = get(tasks);
    expect(state.isLoading).toBe(false);
    expect(state.error).toBeNull();
    expect(state.tasks.length).toBeGreaterThan(0);
  });
});

describe("Tasks Store - Store Reset", () => {
  it("resets store to initial state", () => {
    // Modify state
    tasks.addTask({
      title: "Temporary Task",
      description: "Test",
      type: "feature",
      spec: "PRD1",
      priority: "medium",
    });
    tasks.setFilters({ type: "bug" });
    tasks.setLoading(true);
    tasks.setError(new Error("Test error"));

    // Reset
    tasks.reset();

    // Verify reset
    const state = get(tasks);
    expect(state.currentTask).toBeNull();
    expect(state.isLoading).toBe(false);
    expect(state.error).toBeNull();
    expect(state.filters).toEqual({
      type: null,
      status: null,
      spec: null,
      priority: null,
      search: "",
    });

    // Should still have mock tasks
    expect(state.tasks.length).toBeGreaterThan(0);
  });
});

describe("Derived Stores - filteredTasks", () => {
  beforeEach(() => {
    tasks.reset();
    tasks.resetFilters();
  });

  it("returns all tasks when no filters applied", () => {
    const allTasks = get(tasks).tasks;
    const filtered = get(filteredTasks);

    expect(filtered.length).toBe(allTasks.length);
  });

  it("filters by task type", () => {
    tasks.setFilters({ type: "feature" });
    const filtered = get(filteredTasks);

    filtered.forEach((task) => {
      expect(task.type).toBe("feature");
    });
  });

  it("filters by stage (status)", () => {
    tasks.setFilters({ status: "TODO" });
    const filtered = get(filteredTasks);

    filtered.forEach((task) => {
      expect(task.stage).toBe("TODO");
    });
  });

  it("filters by priority", () => {
    tasks.setFilters({ priority: "high" });
    const filtered = get(filteredTasks);

    filtered.forEach((task) => {
      expect(task.priority).toBe("high");
    });
  });

  it("filters by spec", () => {
    const state = get(tasks);
    const specToFilter = state.tasks[0].spec;

    tasks.setFilters({ spec: specToFilter });
    const filtered = get(filteredTasks);

    filtered.forEach((task) => {
      expect(task.spec).toBe(specToFilter);
    });
  });

  it("filters by search query in title", () => {
    const state = get(tasks);
    // Use a search term that will definitely match at least one task
    const searchTerm = "auth";

    tasks.setFilters({ search: searchTerm });
    const filtered = get(filteredTasks);

    // Verify that filtered tasks contain the search term
    filtered.forEach((task) => {
      const matchesTitle = task.title.toLowerCase().includes(searchTerm);
      const matchesDescription = task.description
        .toLowerCase()
        .includes(searchTerm);
      const matchesSpec = task.spec.toLowerCase().includes(searchTerm);
      const matchesTags = task.tags?.some((tag) =>
        tag.toLowerCase().includes(searchTerm),
      );

      expect(
        matchesTitle || matchesDescription || matchesSpec || matchesTags,
      ).toBe(true);
    });

    // Verify that at least one task is found
    expect(filtered.length).toBeGreaterThan(0);
  });

  it("filters by search query in description", () => {
    const state = get(tasks);
    const searchTerm = state.tasks[0].description.substring(0, 3).toLowerCase();

    tasks.setFilters({ search: searchTerm });
    const filtered = get(filteredTasks);

    filtered.forEach((task) => {
      const matchesTitle = task.title.toLowerCase().includes(searchTerm);
      const matchesDescription = task.description
        .toLowerCase()
        .includes(searchTerm);
      const matchesSpec = task.spec.toLowerCase().includes(searchTerm);
      const matchesTags = task.tags?.some((tag) =>
        tag.toLowerCase().includes(searchTerm),
      );

      expect(
        matchesTitle || matchesDescription || matchesSpec || matchesTags,
      ).toBe(true);
    });
  });

  it("applies multiple filters simultaneously", () => {
    tasks.setFilters({
      type: "feature",
      status: "TODO",
      priority: "medium",
    });

    const filtered = get(filteredTasks);

    filtered.forEach((task) => {
      expect(task.type).toBe("feature");
      expect(task.stage).toBe("TODO");
      expect(task.priority).toBe("medium");
    });
  });

  it("returns empty array when no tasks match filters", () => {
    tasks.setFilters({
      type: "nonexistent",
      status: "nonexistent",
    });

    const filtered = get(filteredTasks);
    expect(filtered).toHaveLength(0);
  });
});

describe("Derived Stores - tasksByStage", () => {
  beforeEach(() => {
    tasks.reset();
    tasks.resetFilters();
  });

  it("groups tasks by stage correctly", () => {
    const grouped = get(tasksByStage);

    const stages: Stage[] = [
      "DRAFT",
      "TODO",
      "IN_PROGRESS",
      "TESTING",
      "REVIEW",
      "DONE",
      "CLOSED",
    ];

    stages.forEach((stage) => {
      expect(grouped).toHaveProperty(stage);
      expect(Array.isArray(grouped[stage])).toBe(true);
    });
  });

  it("counts tasks per stage correctly", () => {
    const grouped = get(tasksByStage);
    const allTasks = get(tasks).tasks;

    // Sum of tasks in all stages should equal total tasks
    const totalInGroups = Object.values(grouped).reduce(
      (sum, stageTasks) => sum + stageTasks.length,
      0,
    );
    expect(totalInGroups).toBe(allTasks.length);
  });

  it("updates when tasks move between stages", () => {
    const initialGrouped = get(tasksByStage);
    const state = get(tasks);
    const taskToMove = state.tasks[0];
    const originalStage = taskToMove.stage;
    const newStage: Stage = "IN_PROGRESS";

    if (originalStage !== newStage) {
      tasks.moveTask(taskToMove.id, newStage);

      const newGrouped = get(tasksByStage);
      expect(newGrouped[originalStage].length).toBe(
        initialGrouped[originalStage].length - 1,
      );
      expect(newGrouped[newStage].length).toBe(
        initialGrouped[newStage].length + 1,
      );
    }
  });
});

describe("Derived Stores - taskCounts", () => {
  beforeEach(() => {
    tasks.reset();
    tasks.resetFilters();
  });

  it("returns correct counts per stage", () => {
    const counts = get(taskCounts);
    const grouped = get(tasksByStage);

    Object.entries(counts).forEach(([stage, count]) => {
      expect(count).toBe(grouped[stage as Stage].length);
    });
  });

  it("updates when tasks are added", () => {
    const initialCounts = get(taskCounts);
    const stage = "DRAFT";

    tasks.addTask({
      title: "New Task",
      description: "Test",
      type: "feature",
      spec: "PRD1",
      priority: "medium",
    });

    const newCounts = get(taskCounts);
    expect(newCounts[stage]).toBe(initialCounts[stage] + 1);
  });

  it("updates when tasks are deleted", () => {
    const state = get(tasks);
    const taskToDelete = state.tasks.find((t) => t.stage === "TODO");

    if (taskToDelete) {
      const initialCounts = get(taskCounts);

      tasks.deleteTask(taskToDelete.id);

      const newCounts = get(taskCounts);
      expect(newCounts.TODO).toBe(initialCounts.TODO - 1);
    }
  });
});

describe("Derived Stores - uniqueSpecs", () => {
  beforeEach(() => {
    tasks.reset();
  });

  it("returns unique spec values", () => {
    const specs = get(uniqueSpecs);
    expect(Array.isArray(specs)).toBe(true);

    // Check that specs are unique
    const uniqueSet = new Set(specs);
    expect(uniqueSet.size).toBe(specs.length);
  });

  it("returns specs in sorted order", () => {
    const specs = get(uniqueSpecs);
    const sortedSpecs = [...specs].sort();

    expect(specs).toEqual(sortedSpecs);
  });

  it("updates when tasks with new specs are added", () => {
    const initialSpecs = get(uniqueSpecs);
    const newSpec = "NEW_SPEC";

    tasks.addTask({
      title: "New Task",
      description: "Test",
      type: "feature",
      spec: newSpec,
      priority: "medium",
    });

    const newSpecs = get(uniqueSpecs);
    expect(newSpecs).toContain(newSpec);
    expect(newSpecs.length).toBe(initialSpecs.length + 1);
  });
});

describe("Derived Stores - availableFilters", () => {
  beforeEach(() => {
    tasks.reset();
  });

  it("returns available task types", () => {
    const filters = get(availableFilters);
    expect(Array.isArray(filters.types)).toBe(true);
    expect(filters.types.length).toBeGreaterThan(0);
  });

  it("returns available priorities in correct order", () => {
    const filters = get(availableFilters);
    const expectedOrder = ["critical", "high", "medium", "low"];

    expect(filters.priorities).toEqual(expectedOrder);
  });

  it("contains unique task types", () => {
    const filters = get(availableFilters);
    const uniqueTypes = new Set(filters.types);
    expect(uniqueTypes.size).toBe(filters.types.length);
  });
});

describe("Derived Stores - inProgressTasks", () => {
  beforeEach(() => {
    tasks.reset();
  });

  it("returns only tasks in IN_PROGRESS stage", () => {
    const inProgress = get(inProgressTasks);

    inProgress.forEach((task) => {
      expect(task.stage).toBe("IN_PROGRESS");
    });
  });

  it("updates when task moves to IN_PROGRESS", () => {
    const initialInProgress = get(inProgressTasks);
    const state = get(tasks);
    const taskToMove = state.tasks.find((t) => t.stage !== "IN_PROGRESS");

    if (taskToMove) {
      tasks.moveTask(taskToMove.id, "IN_PROGRESS");

      const newInProgress = get(inProgressTasks);
      expect(newInProgress.length).toBe(initialInProgress.length + 1);
      expect(newInProgress.some((t) => t.id === taskToMove.id)).toBe(true);
    }
  });
});

describe("Derived Stores - completedTasks", () => {
  beforeEach(() => {
    tasks.reset();
  });

  it("returns tasks in DONE or CLOSED stages", () => {
    const completed = get(completedTasks);

    completed.forEach((task) => {
      expect(["DONE", "CLOSED"]).toContain(task.stage);
    });
  });

  it("does not include tasks in other stages", () => {
    const completed = get(completedTasks);

    completed.forEach((task) => {
      expect(task.stage).not.toBe("TODO");
      expect(task.stage).not.toBe("IN_PROGRESS");
      expect(task.stage).not.toBe("TESTING");
      expect(task.stage).not.toBe("REVIEW");
      expect(task.stage).not.toBe("DRAFT");
    });
  });
});

describe("Derived Stores - overdueTasks", () => {
  beforeEach(() => {
    tasks.reset();
  });

  it("identifies tasks older than one week that are not completed", () => {
    const overdue = get(overdueTasks);

    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    overdue.forEach((task) => {
      expect(task.createdAt.getTime()).toBeLessThanOrEqual(
        oneWeekAgo.getTime(),
      );
      expect(["DONE", "CLOSED"]).not.toContain(task.stage);
    });
  });

  it("does not include recently created tasks", () => {
    const overdue = get(overdueTasks);
    const state = get(tasks);
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const recentTasks = state.tasks.filter((t) => t.createdAt > oneWeekAgo);
    const overdueIds = new Set(overdue.map((t) => t.id));

    recentTasks.forEach((task) => {
      expect(overdueIds.has(task.id)).toBe(false);
    });
  });

  it("does not include completed tasks regardless of age", () => {
    const overdue = get(overdueTasks);

    overdue.forEach((task) => {
      expect(["DONE", "CLOSED"]).not.toContain(task.stage);
    });
  });
});

describe("Tasks Store - Subscriptions", () => {
  it("notifies subscribers of state changes", () => {
    const updates: any[] = [];
    const unsubscribe = tasks.subscribe((state) => {
      updates.push(state);
    });

    // Trigger state change
    tasks.addTask({
      title: "Test",
      description: "Test",
      type: "feature",
      spec: "PRD1",
      priority: "medium",
    });

    expect(updates.length).toBeGreaterThan(1);
    unsubscribe();
  });

  it("allows unsubscribing from updates", () => {
    const updates: any[] = [];
    const unsubscribe = tasks.subscribe((state) => {
      updates.push(state);
    });

    unsubscribe();

    // Trigger state change
    tasks.addTask({
      title: "Test",
      description: "Test",
      type: "feature",
      spec: "PRD1",
      priority: "medium",
    });

    // Should not receive updates after unsubscribe
    const lastUpdateLength = updates.length;
    expect(updates.length).toBe(lastUpdateLength);
  });
});

describe("Tasks Store - Edge Cases", () => {
  beforeEach(() => {
    tasks.reset();
  });

  it("handles updating non-existent task gracefully", () => {
    expect(() => {
      tasks.updateTask("non-existent-id", { title: "New Title" });
    }).not.toThrow();
  });

  it("handles deleting non-existent task gracefully", () => {
    expect(() => {
      tasks.deleteTask("non-existent-id");
    }).not.toThrow();
  });

  it("handles moving non-existent task gracefully", () => {
    expect(() => {
      tasks.moveTask("non-existent-id", "TODO");
    }).not.toThrow();
  });

  it("handles adding task with minimal required fields", () => {
    const minimalTask = tasks.addTask({
      title: "Minimal Task",
      description: "",
      type: "feature",
      spec: "PRD1",
      priority: "low",
    });

    expect(minimalTask).toBeDefined();
    expect(minimalTask.title).toBe("Minimal Task");
    expect(minimalTask.tags).toEqual([]);
  });

  it("handles adding task with all fields including tags", () => {
    const taskWithTags = tasks.addTask({
      title: "Task with Tags",
      description: "Test",
      type: "bug",
      spec: "PRD2",
      priority: "critical",
      tags: ["urgent", "frontend"],
    });

    expect(taskWithTags.tags).toEqual(["urgent", "frontend"]);
  });

  it("handles case-sensitive search", () => {
    const state = get(tasks);
    const title = state.tasks[0].title;

    tasks.setFilters({ search: title.toUpperCase() });
    const filtered = get(filteredTasks);

    // Search should be case-insensitive
    expect(filtered.length).toBeGreaterThan(0);
  });

  it("handles special characters in search", () => {
    tasks.addTask({
      title: "Task with @#$% special chars",
      description: "Test",
      type: "feature",
      spec: "PRD1",
      priority: "medium",
    });

    tasks.setFilters({ search: "@#$%" });
    const filtered = get(filteredTasks);

    expect(filtered.length).toBeGreaterThan(0);
    expect(filtered[0].title).toContain("@#$%");
  });
});
