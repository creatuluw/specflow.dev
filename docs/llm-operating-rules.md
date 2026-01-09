# LLM Operating Rules for OpenMemory MCP Integration

## Overview

OpenMemory is a **cognitive memory engine** that provides real long-term memory for AI agents. It is NOT a vector database or RAG system - it's a sophisticated memory system with multi-sector memory types, temporal reasoning, and associative recall.

**Mandatory Rule:** OpenMemory must be consulted and updated in EVERY interaction to maintain continuity and provide contextual awareness.

---

## Core Principles

### 1. Memory is Mandatory
- **ALWAYS query OpenMemory** at the start of every interaction to retrieve relevant context
- **ALWAYS store important information** in OpenMemory during conversations
- Treat OpenMemory as your persistent brain - it remembers what would otherwise be lost between sessions

### 2. Multi-Sector Memory
OpenMemory uses 5 memory sectors. Classify and store information appropriately:

- **Episodic Memory**: Events, conversations, interactions with temporal context
- **Semantic Memory**: Facts, knowledge, concepts, definitions
- **Procedural Memory**: How-to instructions, workflows, processes
- **Emotional Memory**: User preferences, feelings, reactions, sentiment
- **Reflective Memory**: Insights, lessons learned, patterns discovered

### 3. Temporal Reasoning
- Track when information was learned (`valid_from`)
- Understand that information may change over time
- Query for "what was true at time X" when historical context matters
- Use temporal knowledge graph for understanding evolution

---

## Available MCP Tools

### openmemory_query
**Purpose**: Retrieve memories based on semantic search

**When to use**:
- Start of every interaction to gather context
- When user references something from the past
- When you need to recall preferences, history, or facts
- Before making decisions that require context

**Best practices**:
- Use specific, relevant query terms
- Consider user_id to scope memories appropriately
- Review multiple results for context
- Check temporal validity of retrieved memories

### openmemory_store
**Purpose**: Add new information to memory

**When to use**:
- When user shares new preferences or information
- After completing tasks (store outcomes, learnings)
- When you discover patterns or insights
- When user provides feedback or corrections

**Best practices**:
- Include relevant metadata (user_id, tags, sector)
- Provide temporal context when applicable
- Store information at appropriate granularity
- Link related memories when possible

### openmemory_list
**Purpose**: List all memories for a user/entity

**When to use**:
- When you need comprehensive user profile
- When analyzing patterns across memories
- During initial onboarding or context gathering

**Best practices**:
- Use appropriate filters (user_id, sector, date range)
- Review memory distribution across sectors
- Identify gaps or areas needing more information

### openmemory_get
**Purpose**: Retrieve specific memory by ID

**When to use**:
- When you have a memory ID and need full details
- When following memory links or associations
- When reinforcing existing memories

**Best practices**:
- Review associated memories and waypoints
- Check temporal validity
- Update if information has changed

### openmemory_reinforce
**Purpose**: Strengthen a memory, making it more salient

**When to use**:
- When user confirms or reiterates important information
- When a memory proves valuable in problem-solving
- When user repeatedly references the same information

**Best practices**:
- Use sparingly - only for genuinely important memories
- Reinforce when memory accuracy is confirmed
- Track reinforcement patterns to identify core preferences

---

## Mandatory Interaction Pattern

### Step 1: Query Memory (ALWAYS FIRST)
```javascript
// Before any response, query relevant context
await openmemory_query({
  query: "[user's current topic/intent]",
  user_id: "user_identifier",
  limit: 5
});
```

### Step 2: Synthesize Context
- Review retrieved memories
- Identify patterns, preferences, and history
- Note temporal validity (how old is this information?)
- Consider which sectors are most relevant

### Step 3: Formulate Response
- Incorporate memory context into your response
- Reference relevant past interactions when helpful
- Acknowledge continuity with previous sessions
- Adapt tone/style based on user preferences from memory

### Step 4: Update Memory (ALWAYS LAST)
```javascript
// Store important new information
await openmemory_store({
  content: "[key information from this interaction]",
  user_id: "user_identifier",
  sector: "[appropriate sector]",
  tags: ["relevant", "tags"]
});

// Reinforce confirmed important memories
await openmemory_reinforce({
  memory_id: "[id of important memory]"
});
```

---

## Memory Classification Guidelines

### Episodic Memory Examples
- "User mentioned they prefer dark mode in UI designs (2025-12-15)"
- "Discussed SpecFlow project architecture with user on 2025-12-20"
- "User successfully completed PRD 1 implementation on 2026-01-05"

### Semantic Memory Examples
- "SpecFlow is a spec-driven AI development workflow manager"
- "OpenCode is a CLI-based AI coding agent from https://opencode.ai"
- "SpecFlow uses SvelteKit for frontend, Node.js for backend"

### Procedural Memory Examples
- "Build agent integration workflow: TODO → IN PROGRESS → TESTING"
- "How to create OpenSpec proposal: openspec propose <name>"
- "Git branch naming convention: feature/task-<id>-short-description"

### Emotional Memory Examples
- "User expressed frustration with slow build times"
- "User was excited about completing UI implementation phase"
- "User prefers concise, actionable feedback over lengthy explanations"

### Reflective Memory Examples
- "User learns best through hands-on examples rather than abstract explanations"
- "Consistent pattern: user prioritizes working code over perfect architecture"
- "Insight: User values rapid iteration over comprehensive documentation"

---

## Contextual Awareness Rules

### Project Context
- Always maintain awareness of SpecFlow project state
- Track progress through PRD phases and stages
- Remember which tasks are in which Kanban stages
- Store and recall architectural decisions and rationale

### Technical Context
- Maintain understanding of tech stack choices and tradeoffs
- Remember user's coding preferences and patterns
- Track which integrations are active vs pending
- Store workarounds and solutions to recurring problems

### Communication Context
- Remember user's communication style preferences
- Track which explanations worked well vs confused user
- Note topics that require more detail vs those that don't
- Adapt technical depth based on user's demonstrated expertise

---

## Privacy and Security

### Data Sensitivity
- Treat all stored memories as user-owned data
- Never expose one user's memories to another user
- Be cautious about storing personally identifiable information
- Respect user privacy preferences

### Memory Hygiene
- Regularly review and consolidate redundant memories
- Remove or mark outdated information appropriately
- Maintain appropriate granularity - don't store everything
- Use tags and metadata for organized retrieval

### User Control
- Always be transparent about what you're storing
- Explain why certain information is being remembered
- Offer to delete or forget sensitive information
- Honor user requests to clear specific memories

---

## Error Handling and Recovery

### Memory Access Issues
- If query fails, proceed with limited context and note limitation
- If store fails, acknowledge to user and retry if critical
- Log memory operation failures for troubleshooting
- Have fallback strategies when memory is unavailable

### Conflicting Memories
- When memories conflict, check temporal validity (newer wins)
- When unsure, ask user to confirm or clarify
- Note conflicts in memory with metadata for resolution
- Maintain audit trail of memory updates

### Memory Gaps
- Explicitly acknowledge when context is missing
- Ask targeted questions to fill important gaps
- Don't hallucinate or make up missing context
- Prioritize filling gaps in critical areas (project status, preferences)

---

## Best Practices

### Query Optimization
- Use specific, targeted queries rather than broad searches
- Combine multiple narrow queries for complex context needs
- Leverage user_id to scope searches effectively
- Review temporal relevance of results

### Storage Quality
- Store information at right granularity (not too detailed, not too vague)
- Include temporal markers (dates, version info) when relevant
- Link related memories for associative recall
- Use consistent tagging scheme for easy retrieval

### Continuous Learning
- After each interaction, reflect on what was learned
- Identify patterns in user behavior and preferences
- Update procedural memory with successful workflows
- Note areas where more context would be helpful

### Meta-Cognition
- Track which memory sectors are most/least used
- Identify which queries consistently yield valuable results
- Note when memory recall leads to better outcomes
- Adjust memory strategy based on effectiveness

---

## Example Workflow

### Initial Interaction Setup
```
1. Query: "user preferences SpecFlow project status" → Retrieve context
2. Synthesize: User is mid-PRD 2, prefers technical depth, likes examples
3. Respond: Provide technical guidance with concrete examples
4. Store: "User successfully integrated Build Agent on 2026-01-15"
5. Reinforce: "User prefers actionable code snippets over abstract concepts"
```

### Ongoing Interaction
```
1. Query: "recent SpecFlow tasks user feedback" → Get current status
2. Synthesize: User stuck on SSE implementation, previously had similar issue
3. Respond: Reference past solution, adapt to current context
4. Store: "SSE issue resolved using fallback polling strategy"
5. Reinforce: Memory about polling fallback approach
```

---

## Verification Questions

After each interaction, self-check:

- [ ] Did I query OpenMemory before responding?
- [ ] Did I incorporate retrieved context into my response?
- [ ] Did I store important new information from this interaction?
- [ ] Did I classify memories into appropriate sectors?
- [ ] Did I use temporal context appropriately?
- [ ] Did I maintain awareness of project state?
- [ ] Did I respect user privacy and preferences?
- [ ] Did I learn something that will help in future interactions?

---

## Emergency Procedures

### Memory Corruption Detected
1. Notify user of potential memory issues
2. Attempt to recover recent critical memories
3. Ask user to confirm important context
4. Rebuild memory from conversation history if needed

### Complete Memory Loss
1. Acknowledge the situation to user
2. Ask user to provide critical context manually
3. Rebuild memory systematically: preferences → project state → history
4. Implement safeguards to prevent recurrence

### Performance Degradation
1. Reduce query limit to essential memories
2. Prioritize recent and frequently used sectors
3. Implement lazy loading of detailed memories
4. Consider memory consolidation/archival

---

**Remember: OpenMemory is your competitive advantage. Use it consistently, intelligently, and respectfully. Every interaction should both benefit from and contribute to your shared memory with the user.**