# 3. Components Library

This is the main component library containing all reusable UI elements for SpecFlow application. Each component is designed to be:

- **Accessible** - WCAG 2.1 AA compliant
- **Composable** - Works well with other components
- **Customizable** - Flexible props and styling
- **Type-Safe** - Full TypeScript support
- **Documented** - Clear examples and API docs

---

## Component Categories

### [Kanban Board](./kanban-board.md)
Main workflow component for task management

- 7-stage Kanban board (DRAFT, TODO, IN PROGRESS, TESTING, REVIEW, DONE, CLOSED)
- Drag-and-drop task movement
- Stage-specific actions
- Task counts per stage

### [Task Cards](./task-cards.md)
Individual task display and interaction

- Task type icons
- Title and description
- Priority and spec labels
- Progress indicators
- Draggable cards
- Click to view details

### [Modals & Drawers](./modals.md)
Overlays for creating and viewing tasks

- CreateCardModal for task creation/editing
- DetailsDrawer for task details
- Responsive slide-in drawer
- Form validation

### [Forms & Inputs](./forms.md)
Form controls and data input elements

- Text inputs
- Labels
- Select dropdowns
- Toggle switches
- Form validation states

### [Feedback](./feedback.md)
Components for user feedback and system messages

- ErrorPopup with auto-dismiss
- ConnectionStatus indicator
- Tooltips
- Loading states

### [Navigation](./navigation.md)
Components for moving through application

- Header with search
- Connection status
- User profile
- Mobile menu (planned)

---

## Component Usage Patterns

### Import Pattern

```typescript
// Named imports from component library
import KanbanBoard from '$lib/components/KanbanBoard.svelte';
import TaskCard from '$lib/components/TaskCard.svelte';
import CreateCardModal from '$lib/components/CreateCardModal.svelte';
import DetailsDrawer from '$lib/components/DetailsDrawer.svelte';
```

### Composition Example

```html
<KanbanBoard>
  {#each tasks as task}
    <TaskCard
      task={task}
      onDragStart={(id) => handleDragStart(id)}
      onClick={(task) => handleSelectTask(task)}
    />
  {/each}
</KanbanBoard>

{#if showCreateModal}
  <CreateCardModal
    isOpen={showCreateModal}
    initialStage="TODO"
    onclose={() => showCreateModal = false}
  />
{/if}

{#if selectedTask}
  <DetailsDrawer
    task={selectedTask}
    isOpen={showDrawer}
    onclose={() => showDrawer = false}
    onedit={() => {/* edit logic */}}
    ondelete={() => {/* delete logic */}}
  />
{/if}
```

---

## Component Standards

### Props Pattern

All components follow consistent prop patterns:

```typescript
interface ComponentProps {
  // Required props
  task: Task;
  isOpen: boolean;

  // Optional variants
  variant?: 'primary' | 'secondary' | 'tertiary';
  size?: 'sm' | 'md' | 'lg';

  // Common states
  disabled?: boolean;
  loading?: boolean;

  // Styling
  class?: string;

  // Events
  onclick?: () => void;
  onclose?: () => void;

  // Specific props
  // ...
}
```

### State Management

Components use Svelte 5 runes:

```typescript
let isOpen = $state(false);
let selectedItem = $state<Task | null>(null);
let computedValue = $derived(baseValue * 2);

$effect(() => {
  // React to changes
});
```

### Event Handling

Use lowercase event names (Svelte 5 style):

```html
<!-- Good -->
<Button onclick={() => handleClick()}>Click Me</Button>
<TaskCard onDragStart={(id) => handleDragStart(id)} />

<!-- Avoid (old style) -->
<Button on:click={() => handleClick()}>Click Me</Button>
```

---

## Accessibility Standards

All components must:

1. **Keyboard Navigation** - Full keyboard support
2. **Screen Readers** - Proper ARIA labels and roles
3. **Focus Management** - Visible focus indicators
4. **Color Contrast** - WCAG AA minimum (4.5:1 for text)
5. **Error States** - Clear error messaging

---

## Component Checklist

When creating new components:

- [ ] TypeScript interfaces defined
- [ ] Props documented with comments
- [ ] All variants implemented
- [ ] Disabled state handled
- [ ] Loading state (if applicable)
- [ ] Dark mode support
- [ ] Keyboard navigation tested
- [ ] Screen reader tested
- [ ] Focus states visible
- [ ] Usage examples provided
- [ ] API documentation written

---

## File Structure

```
src/lib/components/
├── KanbanBoard.svelte       # Main board component
├── TaskCard.svelte          # Individual task card
├── CreateCardModal.svelte    # Task creation modal
├── DetailsDrawer.svelte      # Task details drawer
├── ErrorPopup.svelte        # Error notifications
├── Header.svelte            # Application header
├── ConnectionStatus.svelte   # Connection indicator
└── ReviewerInterface.svelte # Code review interface
```

---

## Testing Components

### Manual Testing

1. **Visual Test** - Check all variants in the main application
2. **Interaction Test** - Test all interactive states
3. **Keyboard Test** - Tab through and use Enter/Space
4. **Screen Reader Test** - Use NVDA/JAWS (Windows) or VoiceOver (Mac)
5. **Responsive Test** - Check mobile, tablet, desktop breakpoints
6. **Drag-and-Drop Test** - Test task movement between stages

### Automated Testing

```typescript
// tests/e2e/kanban.spec.ts
import { test, expect } from '@playwright/test';

test('task card renders and drags', async ({ page }) => {
  await page.goto('/');
  const taskCard = page.locator('[data-testid="task-card"]').first();
  await expect(taskCard).toBeVisible();
  await taskCard.dragTo(page.locator('[data-testid="stage-IN_PROGRESS"]'));
});
```

---

## Performance Guidelines

### Bundle Size

- Keep components small and focused
- Use dynamic imports for heavy components
- Avoid large dependencies

### Rendering

- Use `$derived` for computed values (not functions in templates)
- Minimize reactive dependencies
- Use `key` blocks for list rendering
- Optimize drag-and-drop performance

### Images & Icons

- Use SVG icons (Lucide)
- Optimize images before use
- Lazy load images when appropriate

---

## Component Examples

### TaskCard Example

```html
<script>
  import TaskCard from '$lib/components/TaskCard.svelte';
  import { type Task } from '$lib/types/task';

  const task: Task = {
    id: '1',
    title: 'Implement user authentication',
    description: 'Add login and registration functionality',
    type: 'feature',
    priority: 'high',
    stage: 'TODO',
    spec: 'auth-spec',
    progress: 0
  };

  function handleDragStart(taskId: string) {
    console.log('Dragging task:', taskId);
  }

  function handleClick(task: Task) {
    console.log('Clicked task:', task);
  }
</script>

<TaskCard
  task={task}
  onDragStart={handleDragStart}
  onClick={handleClick}
/>
```

### CreateCardModal Example

```html
<script>
  import CreateCardModal from '$lib/components/CreateCardModal.svelte';

  let showModal = $state(false);
</script>

<button onclick={() => showModal = true}>
  Create Task
</button>

{#if showModal}
  <CreateCardModal
    isOpen={showModal}
    initialStage="TODO"
    onclose={() => showModal = false}
  />
{/if}
```

### ErrorPopup Example

```html
<script>
  import ErrorPopup from '$lib/components/ErrorPopup.svelte';
  import { errors } from '$lib/stores/ui';
</script>

<ErrorPopup
  errors={$errors}
  onDismiss={(id) => {/* dismiss logic */}}
  onRetry={(id) => {/* retry logic */}}
/>
```

---

**Next Sections:**
- [Kanban Board](./kanban-board.md) - Board layout and workflow
- [Task Cards](./task-cards.md) - Task card component documentation
- [Modals & Drawers](./modals.md) - Modal and drawer components
- [Forms & Inputs](./forms.md) - Form controls
- [Feedback](./feedback.md) - User feedback components
- [Navigation](./navigation.md) - Navigation components
