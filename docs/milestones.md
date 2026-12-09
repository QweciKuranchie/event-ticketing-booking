# Build milestones

The course specification defines nine builds. Each build follows: gap lesson, prompt and build, review, ship.

| Build | Class | Deliverable |
|---|---|---|
| 1 | Domain core in the terminal | Events, ticket tiers, bookings with capacity rule, first-in-first-out waitlist, fast lookup by reference |
| 2 | Search, sorting and the first tests | Search, filter and sort events with own merge sort, backlog user stories, first automated tests |
| 3 | Architecture, state machine and server skeleton | Layered design, booking life cycle as a state machine, web server with `/health` and static files |
| 4 | A working REST API (in memory) | Create, publish, search, book, pay (mock) and cancel through an API |
| 5 | SQLite and the overselling fix | Persist data in SQLite and reproduce then fix the last-ticket concurrency problem |
| 6 | Frontend on mock data | Browse, filter, view event, choose tickets, checkout with countdown, mock card payment |
| 7 | Login, roles and a connected app | Signup and login, three roles, private data, frontend connected to real API |
| 8 | Refunds, waitlist, expiry and a real test suite | Refund policy, cancellation, timed waitlist offers, booking expiry and debugging exercise |
| 9 | QR check-in, CI and security | Signed QR tickets, staff check-in, forged and repeated scans rejected, security headers, rate limiting, tests on every push, demo-ready project |

## Build 2: search and sorting

- [ ] Search events by title and description.
- [ ] Filter by category, location, date range, price range, and availability.
- [ ] Sort by title, date, and price using the custom merge sort.
- [ ] Add discovery user-story acceptance criteria.
- [ ] Test search, combined filters, sorting, immutability, and edge cases.

## Build 1: domain core

- [ ] Verify Node.js is version 22.13.0 or newer.
- [ ] Run the demo and inspect the output.
- [ ] Run the lookup benchmark with 100,000 bookings and 500 lookups.
- [ ] Read `src/domain/errors.js`, `ids.js`, `inventory.js`, and `waitlistQueue.js`.
- [ ] Add at least one entry to `docs/ai-log.md`.
- [ ] Create branch `build-1`, commit the work, and open a pull request into `main`.

## Shipping rules

- Use `build-N` branches, then open pull requests into `main`.
- Do not push directly to `main`.
- Never commit secrets, passwords, or `.env` files.
- Store money as whole-number minor units, never decimals.
- Review and understand every line of code, including AI-generated code.
