# 8. Governance & Contribution

How the Warphead design system is managed, maintained, and how to contribute.

---

## Contribution Workflow

### 1. Propose New Component

**Before creating a new component:**

1. Check if existing components can be composed
2. Search for similar patterns in the codebase
3. Discuss with team in #design-system Slack channel

**Component Proposal Template:**

```markdown
## Component Name

### Use Case
What problem does this solve?

### User Story
As a [user type], I want to [action] so that [benefit].

### API Proposal
\`\`\`typescript
interface Props {
  // Proposed props
}
\`\`\`

### Examples
[Mockups or code examples]

### Similar Patterns
[Links to similar components in other systems]
```

### 2. Implementation

**Branch Naming:**
```
feature/component-name
fix/component-name-issue
docs/component-documentation
```

**File Structure:**
```
src/lib/components/
├── NewComponent.svelte          # Implementation
├── NewComponent.md              # Documentation
```

**Required in PR:**
- [ ] Component implementation
- [ ] TypeScript interfaces
- [ ] Documentation (Component.md)
- [ ] Usage examples
- [ ] Accessibility testing
- [ ] Review by design + engineering lead

### 3. Code Review

**Review Checklist:**

**Functionality:**
- [ ] Works as expected
- [ ] Handles edge cases
- [ ] Error states implemented

**Code Quality:**
- [ ] TypeScript types defined
- [ ] Clean, readable code
- [ ] No console warnings
- [ ] Follows established patterns

**Design:**
- [ ] Matches design specs
- [ ] Consistent with existing components
- [ ] Responsive on all breakpoints

**Accessibility:**
- [ ] Keyboard navigable
- [ ] Screen reader tested
- [ ] Focus indicators visible
- [ ] Color contrast meets WCAG AA

**Documentation:**
- [ ] Props documented
- [ ] Usage examples provided
- [ ] Best practices included
- [ ] Do's and don'ts listed

### 4. Approval & Merge

**Approval Requirements:**
- ✅ Design Lead approval
- ✅ Engineering Lead approval
- ✅ All CI checks passing
- ✅ No merge conflicts

**Merge Process:**
```powershell
# Update from main
git checkout main
git pull

# Merge feature branch
git merge feature/component-name --no-ff

# Push to main
git push origin main
```

---

## Component Review Process

### New Components

1. **Proposal** - Submit proposal in #design-system
2. **Design Review** - Design team reviews mockups
3. **Technical Review** - Engineering team reviews feasibility
4. **Implementation** - Developer implements component
5. **Testing** - QA and accessibility testing
6. **Documentation** - Write usage docs
7. **Review** - Final review by leads
8. **Approval** - Merge and release

**Timeline:** 1-2 weeks for average complexity

### Component Updates

1. **Issue Created** - Bug report or enhancement request
2. **Triage** - Design system team evaluates
3. **Priority** - Assigned priority (P0-P3)
4. **Fix** - Developer implements fix
5. **Review** - Code review
6. **Release** - Merge and deploy

---

## Deprecation Policy

### When to Deprecate

- Component no longer serves its purpose
- Better alternative exists
- Security or accessibility concerns
- Performance issues

### Deprecation Process

**Phase 1: Announcement (1 minor version)**
```typescript
/**
 * @deprecated Use NewComponent instead. Will be removed in v2.0.0
 * @see {@link NewComponent}
 */
export function OldComponent() {
  console.warn('OldComponent is deprecated. Use NewComponent instead.');
  // ...
}
```

**Phase 2: Migration Guide**
```markdown
## Migrating from OldComponent to NewComponent

### Before
\`\`\`html
<OldComponent prop="value" />
\`\`\`

### After
\`\`\`html
<NewComponent newProp="value" />
\`\`\`

### Breaking Changes
- `prop` renamed to `newProp`
- `variant` values changed
```

**Phase 3: Removal (Next major version)**
- Remove component code
- Remove from exports
- Update documentation
- Release notes announcement

---

## Versioning

### Semantic Versioning

**Format:** `MAJOR.MINOR.PATCH`

```
1.2.3
│ │ └─ Patch: Bug fixes, docs
│ └─── Minor: New features, backward compatible
└───── Major: Breaking changes
```

### Version Examples

**Patch (1.0.0 → 1.0.1)**
- Bug fixes
- Documentation updates
- Typo corrections

**Minor (1.0.0 → 1.1.0)**
- New components
- New component variants
- New props (backward compatible)
- Performance improvements

**Major (1.0.0 → 2.0.0)**
- Removing components
- Changing component APIs
- Removing props
- Changing default behavior

### Release Process

1. **Update Version Numbers**
   - `package.json`
   - `src-tauri/Cargo.toml`
   - `src-tauri/tauri.conf.json`

2. **Update Changelog**
   ```markdown
   ## [1.2.0] - 2025-10-25
   
   ### Added
   - New DatePicker component
   - Button `loading` prop
   
   ### Changed
   - Improved Card hover animation
   
   ### Fixed
   - Tooltip positioning on mobile
   ```

3. **Create Git Tag**
   ```powershell
   git tag -a v1.2.0 -m "Release v1.2.0"
   git push origin v1.2.0
   ```

4. **Release Notes**
   - Post in #announcements
   - Update documentation site
   - Email stakeholders

---

## Documentation Standards

### Component Documentation Template

```markdown
# ComponentName

Brief description of what this component does.

**Location:** `src/lib/components/ComponentName.svelte`  
**Live Demo:** `/style-guide`

---

## Overview

Detailed description and use cases.

---

## Variants

### Variant Name

Description and usage.

\`\`\`html
<ComponentName variant="name" />
\`\`\`

---

## API Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `prop` | `string` | `''` | Prop description |

---

## Usage Examples

### Example 1

\`\`\`html
<ComponentName prop="value" />
\`\`\`

---

## Accessibility

- Keyboard support
- Screen reader support
- ARIA attributes

---

## Best Practices

### Do's ✅
- Good practice

### Don'ts ❌
- Bad practice
```

### Writing Style

- Use **active voice**: "The button triggers..." not "The button is triggered..."
- Be **concise**: Avoid unnecessary words
- Provide **examples**: Show, don't just tell
- Be **specific**: "Use green-600" not "Use a green color"

---

## Component Lifecycle

### States

1. **Proposal** - Under consideration
2. **In Development** - Being built
3. **In Review** - Awaiting approval
4. **Stable** - Production-ready
5. **Deprecated** - Will be removed
6. **Removed** - No longer available

### Tracking

Use GitHub labels:
- `status:proposal`
- `status:in-development`
- `status:in-review`
- `status:stable`
- `status:deprecated`

---

## Design System Team

### Roles

**Design Lead**
- Reviews visual design
- Approves new components
- Maintains design consistency

**Engineering Lead**
- Reviews code quality
- Approves technical decisions
- Ensures performance

**Contributors**
- All team members can contribute
- Follow contribution guidelines
- Participate in reviews

---

## Communication Channels

### Slack Channels

**#design-system**
- Component proposals
- Questions and discussion
- Weekly updates

**#design-system-updates**
- Release announcements
- Breaking changes
- Important updates

### Meetings

**Design System Review**
- Weekly, 30 minutes
- Review pending proposals
- Discuss ongoing work

**Office Hours**
- Bi-weekly, 1 hour
- Open Q&A
- Live help with implementation

---

## Resources

### Templates

- [Component Proposal Template](https://github.com/...)
- [Documentation Template](https://github.com/...)
- [Issue Template](https://github.com/...)

### Guidelines

- [Code Style Guide](../07-technical.md)
- [Accessibility Guidelines](../06-accessibility.md)
- [Content Guidelines](../05-content-tone.md)

---

## Quality Standards

### Definition of Done

A component is "done" when:

- [ ] **Functional** - Works as specified
- [ ] **Tested** - Manual and automated tests pass
- [ ] **Accessible** - WCAG AA compliant
- [ ] **Documented** - Complete documentation
- [ ] **Reviewed** - Approved by leads
- [ ] **Released** - Merged to main branch

### Performance Metrics

- **Bundle Size** - No component > 50KB
- **Render Time** - < 16ms for 60fps
- **Lighthouse Score** - 90+ for accessibility

---

**Next:** [Resources & Examples](../09-resources.md) - Tools, demos, and templates

