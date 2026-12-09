// Build 1 benchmark: compare repeated Array.find lookups with Map.get.
// Run with: npm run benchmark
const COUNT = 100_000;
const LOOKUPS = 500;
const bookings = Array.from({ length: COUNT }, (_, i) => ({
  reference: `booking-${i}`,
  attendee: `attendee-${i}`,
}));
const target = `booking-${COUNT - 1}`;
const index = new Map(bookings.map((booking) => [booking.reference, booking]));

function measure(label, operation) {
  const start = performance.now();
  for (let i = 0; i < LOOKUPS; i += 1) operation();
  console.log(`${label}: ${(performance.now() - start).toFixed(2)} ms`);
}

measure("Array.find", () => bookings.find((item) => item.reference === target));
measure("Map.get", () => index.get(target));
