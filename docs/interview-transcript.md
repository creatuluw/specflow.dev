# Interview Transcript: SpecFlow Manager - Spec-Driven Development Webapp

**Date:** January 9, 2026
**Interviewer:** AI Software Engineer
**Interviewee:** User

---

## Question 1: Current Workflow

**Q:** What is your current workflow when starting a new development project? How do you initially create and structure your spec files? What tools or processes do you use to validate these specs? How do you currently track the progress of implementing specs? What happens when specs need to be changed or updated during development?

**A:** I have a multi-agent AI-driven workflow:
1. Take an interview about what I want to build (interview agent - specialized in business architecture, software engineering and interviews)
2. I get a spec per request where a planner AI will break the spec into manageable and sense making stories
3. From there I let the dev AI analyze the spec and break it down into dev patterns, components, services, APIs and all logic it needs to build
4. The specs also contain the acceptance criteria that need to pass after automated testing (testing agent)
5. In a master prd.json file progress on spec level is tracked
6. The original spec stays the same and there will be a refactor prd for its functions to change

---

## Question 2: Agent Coordination

**Q:** How do you currently coordinate between these different AI agents (Interview, Planner, Dev, Testing)? What triggers the handoff from one agent to another? How do you track which agent is currently working on what? Where do you store the outputs from each agent? How do you review and approve the work before it moves to the next stage? What happens when an agent fails or produces unsatisfactory output?

**A:**
- When the specs with criteria are approved a task is set to todo status and can be sent to the opencode dev cli for implementation
- I have a kanban board showing me the works and status per task and a task is assigned to an agent
- The output of the agent -> prd/coding output is merged into the worktree for git and can be merged when ready
- The agents need to update all specs and tasks when progress is made, they do this when status changes
- Work is reviewed by the passing of automated tests which have all criteria, the automated test will always return a working version of the app for what was asked
- When output isn't what we needed we need to provide the prd with feedback and iterate on that prd again

---

## Question 3: Git Workflow

**Q:** Tell me about the Git workflow and how the webapp should handle version control. What does your typical Git branching strategy look like? How do you manage multiple active worktrees for different tasks? When should the webapp trigger Git operations (commit, push, merge)? How do you handle conflicts when merging worktrees? Should the webapp show Git history/diffs, or do you prefer using Git tools directly? What happens to the original spec when a refactor PRD is created - should they be linked somehow?

**A:** 
- I want to do here what is best practice and makes sense for our workflow requirements, each dev output needs to create a pull request which after review will be merged, the reviewer needs to have all the input in a progressive disclosed way to work thru the specs and output in an easy way

---

## Question 4: Reviewer Interface

**Q:** Let's dive into the reviewer interface and progressive disclosure experience. When a reviewer is looking at a pull request, how should the information be organized for them to work through it efficiently? Level 1 - High-level overview? Level 2 - Spec details? Level 3 - Implementation breakdown? Level 4 - Code changes? Level 5 - Test results? What information would be "nice to have" at each level versus "essential" for the review?

**A:** The reviewer will see the output from an end user perspective meaning it will break its features and stories down into the tasks that were finished with the recap of the test results and the working code per logical component that was changed, why and what it does now

---

## Question 5: Progressive Disclosure Design

**Q:** Let's explore this progressive disclosure in more detail. Initial View (The "What")? Drilling Down (The "How")? The Narrative?

**A:** Do what makes most sense here and what delivers the best user experience for the developer

---

## Question 6: Task and Agent Management

**Q:** Now let's understand the task and agent management. Columns? Task cards? Filtering/Sorting? Bulk actions? What's the most important information you need to see at a glance on your Kanban board?

**A:**
- Columns:
  - draft: is prd/tasks from the interview being ready for approval
  - todo: is the tasks that are approved after approval, the card then gets a button to start the opencode cli dev agent
  - in progress: is the phase in which the cli is actively devving the prd
  - testing: the phase in which the dev agent is testing the acceptance criteria
  - review: the user can now review all things that were created and tested and the PR
  - done: is when the review was finished and the user understands what was added/created, the user can click on a merge button after review for the code to be merged into master/main
  - closed: is when the code was merged successfully
  
- Task cards: Has title and truncated/short description of its purpose and has a button with details that opens up a drawer with all info that was gathered and created for the prd

- I want to be able to search and filter on all relevant props

- Each phase has its own agent/process that will pickup the card for the next stage

- Most important is to see and understand which card is which and have simple labelling for the route/feature it relates to, its best to just see in which lane each card is and be able to move those according to what is needed

---

## Question 7: Task Properties and Details Drawer

**Q:** Let's understand the task properties and the details drawer. Task Properties (for filtering/searching)? Details Drawer Organization? Should the drawer automatically update and show progressively more content as the task moves through stages?

**A:** All these suggestions seem relevant, but keep it as simple as possible please, the drawer needs to show the same breakdown as the pull request at the end for the content that is available, each step of the process will add info to the prd so that it can be monitored, documented and reported upon

---

## Question 8: Kanban Card Minimal Information

**Q:** To keep cards clean and scannable, what are the essential fields that should be visible on each card in the Kanban board? Drawer content progression?

**A:**
- Keep it simple first

**Kanban Cards (Simple Version):**
- Title
- Short description (1-2 lines, truncated)
- Spec/feature badge (colored tag)

**Drawer (Simple Version):**
- Same progressive breakdown as PR review
- Shows whatever content exists at current stage
- Automatically updates as task progresses

---

## Question 9: OpenCode Integration

**Q:** Now let's cover the agent coordination and CLI integration. When a task card moves from TODO to IN PROGRESS and you click the "Start OpenCode CLI" button: How should the app launch the OpenCode CLI? What context does the app need to pass to OpenCode? How does the app monitor OpenCode's progress? When OpenCode finishes, how does the app know to move the card to TESTING? Can you work on multiple tasks simultaneously? What if OpenCode crashes or times out?

**A:**
- When clicking on the start button on a card in the todo lane it will handoff the task to the opencode cli which starts working on it

**Docs reference:**
- Using the cli to develop the prd: https://opencode.ai/docs/cli/
- Have agents for each stage of the process: https://opencode.ai/docs/agents/
- Rules to manage what is relevant and why at any stage: https://opencode.ai/docs/rules/
- Tools for agents and prds to use during dev or manage of the process: https://opencode.ai/docs/tools/
- Commands for repeatable instructions that need to be used by agents at the right time: https://opencode.ai/docs/commands/
- Skills for agents to know what it is capable of: https://opencode.ai/docs/skills/

- The agent gets all the prd and specs created for it to understand what it needs to build

- The app can monitor progress via https://opencode.ai/docs/server connection

- A card is put into testing phase when the automated testing is started by the agent

- Check the docs to understand how to run multiple tasks and what methods to use from https://opencode.ai/docs/cli/

- If the app crashes it needs to show an error indicator on the card it is from and if the global opencode is crashing unavailable it needs to show a popup with what is wrong or what the user can do next to get the app working

---

## Question 10: OpenCode Integration Approach

**Q:** Let's design the OpenCode integration workflow. Option A: Server-Based (Recommended) vs Option B: CLI-Based. Does the server-based approach work for you? Should the app auto-start the server on launch, or have a manual start button? What happens if the server crashes - should the app auto-restart or show error? How many parallel tasks do you expect to run at once?

**A:**
- Lets use the option A
- The webapp should connect when the client is launched and should indicate if the connection is up
- If the server crashed i'll get a popup with maybe the error that happened and with an option to restart the server
- Max 30

---

## Question 11: Agent Handoff and Task Execution

**Q:** Let's design the agent handoff and task execution flow. When a task moves from TODO → IN PROGRESS and you click "Start OpenCode": Initial Handoff? Agent Selection? Progress Monitoring? Phase Transitions?

**A:**
- When i click start (not start opencode)
- It needs all context and resources it needs to access to be able to finish development
- Each stage has its own agent with commands, skills and tools that are relevant which needs to be created for our process and app
- Development is done by the build agent, that includes its commands, skills and tools as well
- Progress: looks good
- When the development by the build agent is done he hands it over to the test agent which then changes the status, the card is then moved to that phase

---

## Question 12: Agent Definitions

**Q:** Let's define the agents and their configurations. 1. Interview/Planning Agent? 2. Build Agent? 3. Test Agent? 4. Refactor Agent? Agent Configuration?

**A:**
- Configs can be added per project
- I want you to design and implement this whole process based on what we need to work with https://openspec.dev/ under the hood, also check https://github.com/Fission-AI/OpenSpec/ the process does need to start with an interview in the app for new apps or features, bugs can be solved by creating bug cards and providing the error messages and or screenshots, refactors also init the interview agent and question flow in our webapp

For all unanswered questions use best practices extracted from the open specs or opencode processing and capabilities

- OpenCode: https://opencode.ai/docs
- OpenSpecs: https://openspec.dev/ and https://github.com/Fission-AI/OpenSpec/

---

## Question 13: Bug and Refactor Workflows

**Q:** Bug Cards: When creating a bug card, what information do you need to provide? Should bug cards go through the same interview process, or skip directly to PRD creation? Do bugs have acceptance criteria, or just a "fix the issue" requirement? Should bugs update existing specs, or create new ones? Refactor Cards: When you want to refactor existing code, how does the interview start? Should the app identify refactor opportunities, or do you manually trigger it? Does a refactor PRD get created from the existing code/specs? How does the refactor PRD relate to the original spec?

**A:**
- Bug cards need the error messages found/seen
- Bugcards can be started after providing that info
- In the ui you can click a + button and then it will open a popup with the options: new feature / refactor / bug / and other relevant types, based on what a user chooses the app will guide the next step to get to a prd / task that can be handed over to the next stage
- For the rest choose best practices

---

## Question 14: PRD.json and Progress Tracking

**Q:** When you want to refactor existing code, how does the interview start? What should this file contain? Where should this file live? How does the app update this file?

**A:** For the rest choose best practices

---

## Question 15: Testing Agent and Automated Testing

**Q:** When the Build Agent hands off to the Test Agent: What exactly does the Test Agent do? Where are the acceptance criteria defined? How does the Test Agent validate against criteria? What constitutes "passing" vs "failing"? What happens if tests fail? Should the Test Agent generate a test report that gets attached to the PR?

**A:** For the rest choose best practices

---

## Summary of Key Requirements

### Workflow Stages
1. **Create Card** → Click "+" → Choose type (Feature/Refactor/Bug)
2. **Interview** → App guides through questions based on type
3. **Draft PRD** → Creates OpenSpec change in DRAFT lane
4. **Approve** → Move to TODO
5. **Start** → Click "Start" → Handoff to OpenCode Build Agent (IN PROGRESS)
6. **Dev Complete** → Build Agent → Test Agent (TESTING)
7. **Tests Pass** → Move to REVIEW
8. **Approve** → Merge PR → DONE → CLOSED

### Kanban Columns
- **draft**: prd/tasks from interview being ready for approval
- **todo**: tasks approved, ready to start dev
- **in progress**: CLI actively devving the prd
- **testing**: dev agent testing acceptance criteria
- **review**: user reviews all created/tested items and PR
- **done**: review finished, ready to merge
- **closed**: code merged successfully

### Tech Stack
- **Frontend**: SvelteKit with Svelte 5 runes, TypeScript, Tailwind CSS
- **Backend**: Node.js with OpenCode server integration (HTTP API + SSE)
- **Storage**: OpenSpec files (`openspec/`) + `prd.json` for progress tracking
- **OpenCode**: Server-based, auto-connect, error popups, max 30 parallel tasks

### Integration Points
- **OpenCode Server**: HTTP API + SSE for monitoring
- **OpenSpec CLI**: Create/validate/archive changes
- **Git**: Pull request creation and merging
- **Agents**: Custom agents for interview, build, test, refactor phases

### UI Components
- Kanban board with 7 columns
- Task cards with title, description, spec badge
- Details drawer with progressive disclosure
- Pull request reviewer interface
- Connection status indicator
- Error popups
- New card creation modal

### Best Practices to Apply
- Git branching strategy with feature branches and PRs
- Progressive disclosure for code review
- Real-time status monitoring via SSE
- Error handling and recovery
- Concurrent task management (max 30)
- Spec-driven development workflow
- Automated testing with acceptance criteria validation