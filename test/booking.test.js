import test from "node:test";
import assert from "node:assert/strict";
import { createInventory } from "../src/domain/inventory.js";
import { createBooking } from "../src/domain/booking.js";

test("creates a confirmed booking and reserves the requested seats", () => {
  const result = createBooking({
    eventId: "event_1",
    attendeeId: "attendee_1",
    quantity: 2,
    inventory: createInventory({ capacity: 4 }),
  });

  assert.equal(result.booking.status, "CONFIRMED");
  assert.equal(result.booking.quantity, 2);
  assert.equal(result.inventory.sold, 2);
});
