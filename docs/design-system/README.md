# SpecFlow Design System

**Version:** 1.0.0  
**Last Updated:** January 2026  
**Status:** Active Development

---

## Overview

The SpecFlow Design System provides a unified framework for creating consistent, accessible, and performant user interfaces for the SpecFlow spec-driven development platform. It encompasses visual design, interaction patterns, code components, and documentation to enable efficient product development.

### Purpose & Scope

This design system serves as the single source of truth for:
- Visual design language and brand identity
- Component architecture and implementation
- Interaction patterns and user experience guidelines
- Accessibility standards and best practices
- Code standards and development workflow

### Core Principles

1. **Consistency** - Unified visual language across all features
2. **Accessibility** - WCAG 2.1 AA compliance as a baseline
3. **Performance** - Optimized for speed and efficiency
4. **Developer Experience** - Easy to use, well-documented components
5. **Modularity** - Composable, reusable building blocks
6. **Modern** - Built with cutting-edge web technologies

### Technology Stack

- **Framework:** SvelteKit with Svelte 5 (runes syntax)
- **Styling:** Tailwind CSS v4 with custom design tokens
- **Typography:** Inter (system-ui, sans-serif)
- **Icons:** Lucide Svelte
- **Language:** TypeScript

---

## Documentation Structure

### 1. [Overview](./01-overview.md)
System introduction, audience, principles, installation, and changelog

### 2. [Foundations](./02-foundations.md)
Colors, typography, iconography, spacing, elevation, motion, and design tokens

### 3. [Components](./03-components/README.md)
Complete library of reusable UI components with usage examples
- [Kanban Board](./03-components/kanban-board.md)
- [Task Cards](./03-components/task-cards.md)
- [Forms & Inputs](./03-components/forms.md)
- [Modals & Drawers](./03-components/modals.md)
- [Feedback](./03-components/feedback.md)

### 4. [Patterns](./04-patterns.md)
Common UI patterns, templates, and best practices

### 5. [Content & Tone](./05-content-tone.md)
Voice, writing guidelines, messaging, and localization

### 6. [Accessibility](./06-accessibility.md)
WCAG compliance, keyboard navigation, screen readers, and testing

### 7. [Technical Implementation](./07-technical.md)
Code structure, APIs, performance, theming, and framework integration

### 8. [Governance](./08-governance.md)
Contribution workflow, review process, versioning, and deprecation policy

### 9. [Resources & Examples](./09-resources.md)
Live demos, templates, tools, and community links

### 10. [Full Page Example](./10-example-page.md)
Complete reference implementation demonstrating all design system elements

---

## Quick Start

### For Designers

1. Review [Foundations](./02-foundations.md) for colors, typography, and spacing
2. Explore [Components](./03-components/README.md) for UI building blocks
3. Check [Patterns](./04-patterns.md) for common layouts and flows
4. Reference [Full Page Example](./10-example-page.md) for complete implementations

### For Developers

1. **Installation:** Already included in the SpecFlow project
2. **Import Components:**
   ```typescript
   import TaskCard from '$lib/components/TaskCard.svelte';
   import KanbanBoard from '$lib/components/KanbanBoard.svelte';
   ```
3. **Use Design Tokens:**
   ```html
   <div class="bg-primary-600 text-white p-4 rounded-lg">
     Primary Action
   </div>
   ```
4. **Review [Technical Implementation](./07-technical.md)** for detailed API docs

### For Content Teams

1. Read [Content & Tone](./05-content-tone.md) for voice guidelines
2. Follow writing standards for UI copy
3. Use inclusive language patterns
4. Reference error messaging examples

---

## Live Demos

Explore the design system in action:

- **Kanban Board:** `/` - Main application interface
- **Task Management:** Create, edit, move tasks through 7 stages
- **Component Library:** All components in production use

---

## Browser Support

The SpecFlow Design System supports all modern browsers:

- ✅ Chrome/Edge (Chromium) 90+
- ✅ Firefox 88+
- ✅ Safari 14+

---

## Design Tokens

All design tokens are defined in `tailwind.config.js` and available as Tailwind utilities:

```css
/* Colors */
--color-primary-600: #2563eb;    /* Primary actions */
--color-secondary-600: #7c3aed;  /* Accent/emphasis */

/* Typography */
--font-sans: Inter, system-ui, sans-serif;
--text-xl: 1.25rem;

/* Spacing follows Tailwind scale */
/* 0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24... */
```

---

## Version History

### v1.0.0 (Current)
- ✅ Core component library (KanbanBoard, TaskCard, CreateCardModal)
- ✅ Blue/Purple color palette
- ✅ Typography system (Inter)
- ✅ Form components with secondary accent theme
- ✅ Navigation components (Header)
- ✅ Feedback components (ErrorPopup, ConnectionStatus)
- ✅ WCAG 2.1 AA compliance

### Planned (v1.1.0)
- [ ] Additional form components (date picker, file upload)
- [ ] Data visualization components
- [ ] Animation library
- [ ] Storybook integration

---

## Support & Contact

- **Issues:** GitHub Issues (internal repository)
- **Questions:** Team Slack #design-system channel
- **Updates:** Check this documentation regularly for changes

---

## License

Internal use only. Part of the SpecFlow project.

**© 2026 SpecFlow Development Team**
