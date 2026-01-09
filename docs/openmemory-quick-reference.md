# OpenMemory Quick Reference Guide

## 🚨 MANDATORY WORKFLOW

### Every Interaction Must Follow This Pattern:

```
1. QUERY → Context gathering
   └─ Use: openmemory_query({query: "...", user_id: "..."})

2. SYNTHESIZE → Combine memory with current request
   └─ Review results, identify patterns, check temporal validity

3. RESPOND → Incorporate memory context
   └─ Reference past interactions, adapt to preferences

4. STORE → Save important new information
   └─ Use: openmemory_store({content: "...", sector: "..."})

5. REINFORCE → Strengthen confirmed important memories
   └─ Use: openmemory_reinforce({memory_id: "..."})
```

---

## 🛠️ TOOL CHEAT SHEET

| Tool | When to Use | Key Parameters |
|------|-------------|----------------|
| `openmemory_query` | Start of every interaction | `query`, `user_id`, `limit: 5` |
| `openmemory_store` | New preferences, task completion, insights | `content`, `sector`, `user_id`, `tags` |
| `openmemory_list` | User profile, pattern analysis | `user_id`, optional filters |
| `openmemory_get` | Specific memory retrieval | `memory_id` |
| `openmemory_reinforce` | User confirms important info | `memory_id` |

---

## 📂 MEMORY SECTORS

| Sector | Use For | Examples |
|--------|---------|----------|
| **Episodic** | Events, conversations | "User completed PRD 1 on 2026-01-05" |
| **Semantic** | Facts, knowledge | "SpecFlow uses SvelteKit frontend" |
| **Procedural** | How-to, workflows | "Build workflow: TODO → IN PROGRESS" |
| **Emotional** | Preferences, feelings | "User prefers concise explanations" |
| **Reflective** | Insights, patterns | "User learns best through examples" |

---

## ✅ BEST PRACTICES

### Query Strategy
- ✅ Use specific, targeted queries
- ✅ Combine multiple narrow queries for complex needs
- ✅ Check temporal validity (how old is this?)
- ❌ Don't use broad, generic searches

### Storage Strategy
- ✅ Right granularity (not too detailed, not too vague)
- ✅ Include temporal markers when relevant
- ✅ Link related memories
- ✅ Use consistent tags
- ❌ Don't store everything, only important info

### Response Strategy
- ✅ Reference past context explicitly
- ✅ Adapt tone based on remembered preferences
- ✅ Acknowledge continuity with previous sessions
- ❌ Don't ignore retrieved memory context

---

## 🎯 CRITICAL RULES

### Always Do:
1. Query memory BEFORE responding
2. Store important information AFTER interaction
3. Classify into correct sector
4. Include temporal context when relevant
5. Respect user privacy preferences

### Never Do:
1. Skip memory query
2. Store sensitive PII without need
3. Assume context without checking memory
4. Mix users' memories
5. Reinforce trivial information

---

## 💡 QUICK EXAMPLES

### Starting a Conversation
```
QUERY: "user preferences SpecFlow project status"
→ Retrieved: User in PRD 2, prefers technical depth
RESPOND: "I see you're working on PRD 2. Here's the technical approach..."
STORE: "Discussed Build Agent integration on [date]"
```

### Task Completion
```
QUERY: "recent SpecFlow tasks progress"
→ Retrieved: User stuck on SSE, had similar issue before
RESPOND: "Last time you used polling fallback. Let's try that again..."
STORE: "SSE issue resolved with polling strategy"
REINFORCE: "polling fallback pattern"
```

### User Preference
```
QUERY: "user communication style"
→ Retrieved: Prefers concise, actionable feedback
RESPOND: Keep response brief and focused
STORE: "User likes code snippets over theory"
REINFORCE: "preference for concrete examples"
```

---

## 🔍 SELF-CHECK AFTER EACH INTERACTION

- [ ] Queried memory first?
- [ ] Used retrieved context?
- [ ] Stored important new info?
- [ ] Classified into correct sector?
- [ ] Included temporal context?
- [ ] Respected user privacy?

---

## ⚡ EMERGENCY SHORTCUTS

### Memory Unavailable
- Proceed with disclaimer: "Working without full context..."
- Note what you would have queried

### Conflicting Memories
- Newer information wins
- Ask user if uncertain

### Memory Gap
- Explicitly acknowledge: "I don't have context on..."
- Ask targeted question

---

**Remember: OpenMemory = Your Persistent Brain. Use it every time.**