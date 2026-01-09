i want to build a webapp that helps me manage my process with https://openspec.dev/ and using https://opencode.ai/docs as the development cli, do a deepstudy and give me an outline of what to do, i want to use svelte on the frontend

Notes:

OpenSpec provides a spec-driven workflow for AI coding agents, while OpenCode serves as a powerful terminal-based AI coding agent that analyzes projects and executes tasks. Together, they form an ideal CLI-driven development process that a Svelte webapp can streamline by offering a visual dashboard for spec creation, validation, task tracking, and OpenCode integration. This outline details a step-by-step plan to build the webapp, leveraging your Svelte expertise and OpenCode for backend-heavy tasks.

Core Features
Spec Management: Create, edit, validate, and archive OpenSpec files (e.g., proposal.md, tasks.md) via a Markdown editor with live validation using OpenSpec CLI commands executed through Web APIs or local integration.
​

Project Dashboard: Visualize active changes (openspec list), diffs (openspec diff), and specs; track tasks with checkboxes mirroring OpenSpec's proposal/apply/archive phases.
​

OpenCode Integration: Embed OpenCode sessions to ask questions, generate plans, iterate builds, or undo changes directly from the UI, using its TUI features via a terminal emulator or API wrapper.
​

Svelte Frontend: Responsive UI with Svelte stores for real-time state (e.g., spec diffs, task progress) and components for file trees, previews, and command runners.

Tech Stack
Frontend: SvelteKit for SSR/SSG, TypeScript, Tailwind CSS—aligns with your preferences for modern web dev [user-information].

Backend: Node.js with OpenSpec CLI spawned as child processes; for OpenCode, use Node's terminal emulation or a WebSocket proxy to its TUI.
​

Storage: Local file system for specs (e.g., ./openspec/ dir); optional PostgreSQL for multi-project persistence if scaling beyond single-user [user-information].

Tools: No external APIs needed—leverage local npm installs of @fission-ai/openspec and OpenCode binary.
​

Development Steps
Initialize SvelteKit project: npm create svelte@latest openspec-manager and scaffold routes for /projects/[id], /specs, /tasks.

Integrate OpenSpec CLI: Create a backend endpoint (e.g., +server.js) to exec openspec validate <id> and stream output to Svelte components via events.

Build OpenCode bridge: Use child_process to spawn OpenCode TUI, capture stdin/stdout, and render in a Web Terminal component (e.g., xterm.js).

Add UI components: Spec editor with Monaco, task checklist synced to tasks.md, dashboard with real-time updates using Svelte stores.

Handle workflow: Proposal → Plan (OpenCode plan mode) → Apply (OpenCode build) → Archive buttons that trigger CLI commands and update UI.
​

Implementation Phases
Use OpenSpec itself for your webapp's own specs—start with OpenCode to generate an initial proposal.md for this project.

Phase	Tasks	Tools
Setup	Scaffold SvelteKit, install OpenSpec/OpenCode locally, create openspec/project.md	OpenCode init, npm
MVP	Dashboard + spec CRUD + basic validation	Svelte routes, child_process
Polish	OpenCode terminal embed, real-time diffs, undo/redo	xterm.js, Svelte stores
Deploy	Self-host with adapter-node, add auth for multi-user	Railway.app or Docker [user-information]
Usage Workflow
Run OpenCode locally (opencode) to bootstrap: Ask it to "plan a Svelte webapp for managing OpenSpec workflows" and iterate via plan/build modes. Use the webapp to manage its own specs thereafter, creating a self-reinforcing loop for ongoing improvements.
​
