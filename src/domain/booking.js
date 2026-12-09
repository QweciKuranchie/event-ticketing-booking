import { createId } from "./ids.js";
import { reserveSeats } from "./inventory.js";

export function createBooking({ eventId, attendeeId, quantity, inventory }) {
  const nextInventory = reserveSeats(inventory, quantity);
  const booking = {
    id: createId("booking"),
    eventId,
    attendeeId,
    quantity,
    status: "CONFIRMED",
  };
  return { booking, inventory: nextInventory };
}
