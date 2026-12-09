# Product user stories

These are starter stories derived from the three product roles in the capstone brief. Add detailed acceptance criteria as each build is taught.

## Organizer
- As an organizer, I want to create, edit, and publish events so attendees can find them.
- As an organizer, I want to create ticket tiers with capacity limits.
- As an organizer, I want to see bookings for my own events only.

## Attendee
- As an attendee, I want to browse and search events.
- As an attendee, I want to book tickets while seats remain.
- As an attendee, I want to make a mock payment and view my tickets.
- As an attendee, I want to cancel a booking and receive the applicable refund.
- As an attendee, I want to join a waitlist when an event is sold out.

### Event discovery acceptance criteria
- Search matches event titles and descriptions without case sensitivity; blank search text returns all events.
- Attendees can filter by category, location, inclusive date range, inclusive price range in minor currency units, and ticket availability.
- Multiple filters combine with AND semantics.
- Attendees can sort results by title, date, or price in ascending or descending order.
- Search, filtering, and sorting return results without changing the original event list.
- Event discovery uses `title`, `description`, `category`, `location`, `date` (`YYYY-MM-DD`), `priceMinor`, `capacity`, and `sold` fields.

## Staff
- As staff, I want to scan tickets at the door for events assigned to me.
- As staff, I want the system to reject invalid or repeated check-ins.
- As staff, I must not access organizer or attendee management features.

## Core acceptance rules
- A booking must never exceed available ticket capacity.
- A seat must not be released more than once.
- Waitlist offers follow first-in-first-out order.
- An offer expires after its defined time limit.
- A ticket check-in succeeds at most once.
- Users only access data and actions allowed by their role.
