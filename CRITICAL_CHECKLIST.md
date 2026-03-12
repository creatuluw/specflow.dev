# CRITICAL CHECKLIST - MANDATORY RULES

> **ALWAYS CHECK THIS FILE BEFORE STARTING AND BEFORE COMPLETING ANY TASK**

## 🔴 BEFORE Starting ANY Task - VERIFY THESE:

### 1. TDD IS MANDATORY
- [ ] Will use Test Driven Development for ALL logic/code/features
- [ ] Reference: `.opencode\skills\tdd-workflow\SKILL.md`
- [ ] Write test first → make it pass → refactor
- [ ] Always run tests via npm test before considering the task complete.

### 2. OPENMEMORY IS MANDATORY
- [ ] User ID is: `specflow.dev`
- [ ] Initialize session variables first
- [ ] **CRITICAL**: Knowledge graph is MANDATORY
- [ ] Workflow: Query → Analyze → Incorporate → Store → Maintain knowledge graph
- [ ] Reference: `openmemory.md`

### 3. TECH STACK (Use These)
- [ ] **SvelteKit / Svelte 5**: `.opencode\skills\svelte5-best-practices\SKILL.md`
- [ ] **TypeScript**: `.opencode\skills\mastering-typescript\SKILL.md`
- [ ] **Tailwind CSS**: `.opencode\skills\sveltekit-svelte5-tailwind-skill\SKILL.md`
- [ ] **Frontend**: `.opencode\skills\modern-frontend-design\SKILL.md`

---

## 🔴 DEVELOPMENT BEHAVIOR PRINCIPLES (4 CORE RULES)

### Principle 1: THINK BEFORE CODING
**❌ DON'T:** Silently make assumptions about scope, format, fields, volume

**✅ DO:**
- [ ] Surface assumptions explicitly before implementing
- [ ] Ask clarifying questions about requirements
- [ ] Define what "faster", "better", "fix" actually means
- [ ] Clarify scope: all users or subset? File or API? Which fields?

**Examples:**
- "Add export" → Ask: format? scope? fields? pagination? privacy?
- "Make search faster" → Ask: response time? throughput? perceived speed?

---

### Principle 2: SIMPLICITY FIRST
**❌ DON'T:** Over-engineer, add speculative features, use strategy patterns for single use cases

**✅ DO:**
- [ ] Start with the simplest solution that works
- [ ] One function until complexity is actually needed
- [ ] Don't add caching until performance matters
- [ ] Don't add validation until bad data appears
- [ ] Don't add abstraction until you have multiple implementations

**Key Insight:** Good code solves today's problem simply, not tomorrow's problem prematurely.

---

### Principle 3: SURGICAL CHANGES
**❌ DON'T:** Do drive-by refactoring, reformat quotes, add type hints, change unrelated code

**✅ DO:**
- [ ] Only change lines that fix the reported issue
- [ ] Match existing code style exactly (quotes, spacing, patterns)
- [ ] No "improvements" beyond the bug fix
- [ ] Keep boolean logic consistent with existing code
- [ ] Don't change comments or add docstrings unless required

**Examples:**
- Fix empty email → only change email validation lines
- Add logging → use existing quote style, don't add type hints

---

### Principle 4: GOAL-DRIVEN EXECUTION
**❌ DON'T:** Say "I'll review and improve" without clear success criteria

**✅ DO:**
- [ ] Define verifiable success criteria before starting
- [ ] Use incremental steps with verification at each step
- [ ] Test-first: Write test that reproduces bug → fix → verify
- [ ] Each step independently verifiable and deployable

**Verification Steps:**
1. Write test that reproduces issue → verify it fails
2. Implement fix → verify test passes
3. Check edge cases → verify additional tests pass
4. Verify no regression → full test suite green

---

## 🔴 BEFORE Completing - VERIFY:

### Technical Compliance
- [ ] Did I use TDD for ALL logic/code/features?
- [ ] Did I use OpenMemory with knowledge graph?
- [ ] Did I use the correct tech stack (SvelteKit/TypeScript/Tailwind)?

### Behavioral Compliance
- [ ] Did I surface assumptions and ask clarifying questions? (Think Before Coding)
- [ ] Did I keep it simple and avoid over-engineering? (Simplicity First)
- [ ] Did I only change what was needed and match existing style? (Surgical Changes)
- [ ] Did I define verifiable goals and use test-first approach? (Goal-Driven Execution)

### User Preferences
- [ ] Did I NOT start the dev server?
- [ ] Did I account for Windows 11 Pro environment?
- [ ] Did I ask for clarification when unsure?

---

## 🚫 ANTI-PATTERNS CHECKLIST

| Principle | Anti-Pattern | Status |
|-----------|-------------|--------|
| Think Before Coding | Assumed file format/fields/scope without asking | ☐ Checked |
| Simplicity First | Strategy pattern for single calculation | ☐ Checked |
| Surgical Changes | Reformatted quotes while fixing bug | ☐ Checked |
| Goal-Driven | Said "I'll improve code" without success criteria | ☐ Checked |

---

## 📚 Quick Reference Links

- **Full rules with examples**: `AGENTS.md`
- **TDD workflow**: `.opencode\skills\tdd-workflow\SKILL.md`
- **OpenMemory**: `openmemory.md`
- **Svelte 5 best practices**: `.opencode\skills\svelte5-best-practices\SKILL.md`
- **TypeScript**: `.opencode\skills\mastering-typescript\SKILL.md`
- **Tailwind**: `.opencode\skills\sveltekit-svelte5-tailwind-skill\SKILL.md`
- **Frontend design**: `.opencode\skills\modern-frontend-design\SKILL.md`
- **Codebase analysis**: `.opencode\skills\codebase-context\SKILL.md`

---

## 💡 KEY INSIGHT

> **"Good code is code that solves today's problem simply, not tomorrow's problem prematurely."**

The simple versions are:
- Easier to understand
- Faster to implement
- Easier to test
- Can be refactored later when complexity is actually needed
