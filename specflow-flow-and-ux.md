# SpecFlow Demo Application - Process Steps

This document outlines the complete user workflow through the SpecFlow application, which demonstrates an AI-powered specification management system.

## Process Overview

The application follows a workflow that guides users from idea conception to task breakdown for software development projects.

---

## Step 1: Overview Dashboard

**View:** `overview-view`

**App / Logic:** 
- Reads from the project folders' spec folder (e.g., `./.specflow/specs/`)

**Purpose:** Display existing specifications and provide entry point for creating new specs.

**User Actions:**
- View list of existing specification cards
- Click "Create New Specification" button

---

## Step 2: Create Specification

**View:** `create-view`

**App / Logic:** 
- Keeps input state in memory during spec session

**Purpose:** Capture initial specification details from the user.

**User Actions:**
1. Enter specification title (e.g., "Real-time Notification System")
2. Enter description (e.g., "In-app notifications for user activities and updates")
3. Add acceptance criteria:
   - "Must use WebSockets"
   - "Show unread count badge"
4. Click "Start Interview" button to proceed

---

## Step 3: Requirements Interview

**View:** `interview-view`

**App / Logic:** 
- Uses the llm gateway from /settings for AI-powered interviews
- The app has a settings page where users can configure the llm api and credentials

**Purpose:** AI-powered chat interview to clarify and expand requirements.

**User Actions:**
1. Read AI agent's clarifying questions
2. Type responses to each question
3. Send responses using the send button

**Interview Flow:** (AI generated)
1. **Question 1:** "Who is the primary user for these notifications?"
   - **Response:** "Project managers and developers."
2. **Question 2:** "Should the notifications be persisted in the database for history?"
   - **Response:** "Yes, for 30 days only."
3. **Completion:** AI confirms sufficient context and generates options

---

## Step 4: Solution Options

**View:** `options-view`

**App / Logic:** 
- Uses the llm gateway from /settings for AI-powered suggestions
- The suggestions get rendered as cards to the user to choose from
- Users can add options with a + button as well

**Purpose:** Present implementation approach options for user selection.

**User Actions:**
1. Review presented options (3 cards appear sequentially)
2. Select preferred option by clicking
3. Click "Confirm Option" button to proceed

**Options Presented:** (AI generated)
| Option | Description |
|--------|-------------|
| WebSocket Stream | Direct socket connection for instant updates |
| Polling Fallback | Interval-based checks if sockets fail |
| Database Queued | Notifications stored then pushed on connect |

---

## Step 5: Draft Specification

**View:** `draft-view`

**App / Logic:** 
- Uses the llm gateway from /settings for AI-powered rewrites

**Purpose:** Display AI-generated specification document with revision capabilities.

**User Actions:**
1. Review generated markdown specification
2. Optionally provide feedback for revision (e.g., "Make it more concise")
3. Click "Rewrite" to regenerate with feedback
4. Click "Approve" when satisfied

**Draft Content Structure:**
```
# [Specification Title]
**Status:** Draft

## Overview
[Description based on interview]

## Requirements
- [Selected implementation approach]
- [Persistence requirements]
- [Additional features from criteria]
```

---

## Step 6: Task Breakdown

**View:** `tasks-view`

**App / Logic:** 
- Uses the llm gateway from /settings for AI-powered task generation

**Purpose:** Generate actionable development tasks from approved specification.

**User Actions:**
1. Review generated task list
2. Click "Submit Project" to finalize

---

## Step 7: Project Submission

**View:** `tasks-view` → `overview-view`

**App / Logic:** 
- Stores completed specification in the project folder for specs and tasks in ./.specflow

**Purpose:** Complete the specification workflow and return to dashboard.

**User Actions:**
- Click "Submit Project" button

---

## Step 8: Final Overview

**View:** `overview-view`

**Purpose:** Display completed specification in dashboard with progress tracking.

**User Actions:**
- View newly created specification card
- Observe progress indicator

---

## User Journey Summary

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Overview   │ ──▶ │   Create    │ ──▶ │  Interview  │
│  Dashboard  │     │   Spec      │     │  Chat       │
└─────────────┘     └─────────────┘     └─────────────┘
                                               │
                                               ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Final     │ ◀── │   Submit    │ ◀── │   Tasks     │
│  Overview   │     │   Project   │     │  Breakdown  │
└─────────────┘     └─────────────┘     └─────────────┘
       ▲                                      │
       │                                      ▼
       └─────────────────────────────────────────────
                              │
                              ▼
                        ┌─────────────┐
                        │   Options   │
                        │  Selection  │
                        └─────────────┘
                              │
                              ▼
                        ┌─────────────┐
                        │    Draft    │
                        │   Review    │
                        └─────────────┘
```

---

## File Reference

**Source:** `demo-specflow.html`
