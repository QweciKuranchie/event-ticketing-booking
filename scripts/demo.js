import { createInventory } from "../src/domain/inventory.js";
import { createBooking } from "../src/domain/booking.js";

const event = { id: "event_demo", title: "Ada's Book Launch" };
let inventory = createInventory({ capacity: 3 });

const first = createBooking({
  eventId: event.id,
  attendeeId: "attendee_ada",
  quantity: 2,
  inventory,
});
inventory = first.inventory;

console.log(`${event.title}: booking confirmed for ${first.booking.quantity}`);
console.log(`Seats remaining: ${inventory.capacity - inventory.sold}`);

try {
  createBooking({
    eventId: event.id,
    attendeeId: "attendee_bayo",
    quantity: 2,
    inventory,
  });
} catch (error) {
  console.log(`Second booking rejected: ${error.code}`);
}
