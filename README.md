# Event Ticketing and Booking Capstone

A full-stack event ticketing platform. Organizers publish events, attendees book tickets, and assigned staff check attendees in with QR codes.

## Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js 22.13+ and JavaScript
- Database: SQLite
- Tests: Node.js built-in test runner
- Dependencies: no third-party packages planned

## Project structure
```text
src/
  domain/       Pure booking rules. No I/O or HTTP.
  api/          HTTP API and request/response handling.
  database/     SQLite access and migrations.
  services/     Application workflows.
scripts/        Manual demo and benchmark scripts.
test/           Automated tests.
docs/           Milestones, user stories, and AI work log.
```

## Requirements
Install Node.js 22.13 or newer.

```bash
node --version
npm test
npm run demo
npm run benchmark
```

The initial starter focuses on Build 1, the domain core. Later builds add search, HTTP, persistence, frontend, authentication, refunds, waitlists, QR check-in, and security.

## Build workflow
For each milestone:
1. Create a branch named `build-N`.
2. Complete the milestone's acceptance criteria.
3. Add an entry to `docs/ai-log.md`.
4. Run tests and review the changes.
5. Open a pull request into `main`.
6. Merge only after review.

Do not push directly to `main`. Never commit credentials, passwords, or `.env` files.

## Important rules
- Keep `src/domain/` free of HTTP, database, and filesystem I/O.
- Store money as whole-number minor units, such as pesewas or cents.
- Enforce booking capacity in the domain and persistence layers.
- Treat payment as simulated. No real money is moved.
