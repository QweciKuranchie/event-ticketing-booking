
---

### Date
2026-12-09

### Build
Build 2

### What I asked
create branch and push and create pr

### What came back
Committed and pushed the existing `build-2` branch. A pull request could not be submitted because GitHub requires an authenticated session.

### What was wrong or what I changed
The branch already existed locally. The desktop GitHub session is signed out, no GitHub CLI is installed, and the available GitHub integration is read-only.

### Verification
Commit `244d8d0` is on `origin/build-2`. GitHub's PR creation page redirects to sign-in; use https://github.com/QweciKuranchie/event-ticketing-booking/pull/new/build-2 after signing in.

---

### Date
2026-12-09

### Build
Build 2

### What I asked
lets start with the build 2
Explain what needs to build and the requirements

### What came back
An explanation of the Build 2 search, filtering, sorting, backlog, and testing requirements.

### What was wrong or what I changed
No source changes were made.

### Verification
Reviewed the Build 2 milestone requirements in `docs/milestones.md`.

---

### Date
2026-12-09

### Build
Build 2

### What I asked
build

### What came back
Implemented pure event search/filter/sort functions, a stable custom merge sort, discovery acceptance criteria, milestone checklist items, and focused tests.

### What was wrong or what I changed
No existing event schema was present, so Build 2 now documents its discovery fields: title, description, category, location, YYYY-MM-DD date, priceMinor, capacity, and sold.

### Verification
`npm.cmd test` passed all 16 tests on Node.js v26.15.0. `git diff --check` passed.

---

### Date
2026-12-09

### Build
Build 1

### What I asked
lets start with the first build
Explain what needs to build and the requirements

### What came back
Explained the Build 1 goal, requirements, features, test cases, acceptance criteria, and terminal commands.

### What was wrong or what I changed
No source changes were made.

### Verification
Reviewed the existing project structure and Build 1 requirements.

---

### Date
2026-12-09

### Build
Overview

### What I asked
Go through the project.

### What came back
A project overview covering the starter structure, Build 1 domain core, milestones, test setup, and the absence of Node.js on the PATH at that time.

### What was wrong or what I changed
No source changes were made.

### Verification
Inspected the README, package configuration, domain modules, scripts, tests, and documentation.

---

### Date
2026-12-09

### Build
Build 1

### What I asked
Always update the AI work log after a prompt.

### What came back
An agreement to append a dated AI log entry for the current prompt and for future prompts.

### What was wrong or what I changed
Nothing.

### Verification
Updated `docs/ai-log.md`.

---

### Date
2026-12-09

### Build
Build 1

### What I asked
Move on to Build 1.

### What came back
Created the `build-1` branch, added seat-release tests, and added FIFO waitlist tests.

### What was wrong or what I changed
No domain changes were required yet; the existing inventory and waitlist implementations support the new coverage.

### Verification
Created the `build-1` branch and added seat-release and FIFO waitlist test coverage.

---

### Date
2026-12-09

### Build
Build 1

### What I asked
Node.js is installed now, and add the first prompt to the AI log.

### What came back
Added the first project review prompt to the log and ran the Node.js test, demo, and benchmark commands.

### What was wrong or what I changed
The earlier verification entry was updated so it no longer describes Node.js as unavailable.

### Verification
Node.js v26.15.0 and npm 11.21.3 were available. All 8 tests passed, the demo confirmed the sold-out rule, and Map lookup was faster than Array.find.

---

### Date
2026-12-09

### Build
Build 1

### What I asked
Create a new branch and commit, then push.

### What came back
Preparing the completed Build 1 changes for a commit and remote push.

### What was wrong or what I changed
Nothing.

### Verification
Committed Build 1 changes as `8b0a7a7` and pushed `build-1` to `origin`.

---

### Date
2026-12-09

### Build
Build 1

### What I asked
Create a new branch and commit then push.

### What came back
Created commit `8b0a7a7` on `build-1` and pushed the branch to `origin`.

### What was wrong or what I changed
Nothing.

### Verification
The remote reports `build-1 -> build-1` and the branch is tracking `origin/build-1`.

---

### Date
2026-12-09

### Build
Build 1

### What I asked
add this prompt i asked lets start with the first build
Explain what needs to build and the requirements

### What came back
Added the requested prompt entry to the AI work log and pushed it to `build-1`.

### What was wrong or what I changed
Nothing.

### Verification
Committed as `28331c1` and pushed the AI-log update to `origin/build-1`.

---

---
