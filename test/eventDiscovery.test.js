import test from "node:test";
import assert from "node:assert/strict";
import {
  searchEvents,
  filterEvents,
  sortEvents,
} from "../src/domain/eventDiscovery.js";

const events = [
  {
    id: "event_1",
    title: "Jazz Night",
    description: "Live music downtown",
    category: "Music",
    location: "Accra",
    date: "2026-08-20",
    priceMinor: 5000,
    capacity: 100,
    sold: 80,
  },
  {
    id: "event_2",
    title: "Art Fair",
    description: "Local artists and crafts",
    category: "Arts",
    location: "Kumasi",
    date: "2026-07-12",
    priceMinor: 2500,
    capacity: 50,
    sold: 50,
  },
  {
    id: "event_3",
    title: "Jazz Workshop",
    description: "Learn about improvisation",
    category: "Music",
    location: "Accra",
    date: "2026-09-01",
    priceMinor: 7500,
    capacity: 30,
    sold: 10,
  },
];

test("searches titles and descriptions without case sensitivity", () => {
  assert.deepEqual(searchEvents(events, "JAZZ").map(({ id }) => id), ["event_1", "event_3"]);
  assert.deepEqual(searchEvents(events, "crafts").map(({ id }) => id), ["event_2"]);
  assert.deepEqual(searchEvents(events, "  ").map(({ id }) => id), ["event_1", "event_2", "event_3"]);
});

test("filters can be combined and date and price bounds are inclusive", () => {
  const results = filterEvents(events, {
    category: "music",
    location: "ACCRA",
    dateFrom: "2026-08-20",
    dateTo: "2026-09-01",
    minPriceMinor: 5000,
    maxPriceMinor: 7500,
    availableOnly: true,
  });

  assert.deepEqual(results.map(({ id }) => id), ["event_1", "event_3"]);
});

test("filtering without criteria returns a copy and availability excludes sold-out events", () => {
  const results = filterEvents(events);

  assert.deepEqual(results, events);
  assert.notEqual(results, events);
  assert.deepEqual(
    filterEvents(events, { availableOnly: true }).map(({ id }) => id),
    ["event_1", "event_3"],
  );
  assert.deepEqual(events.map(({ id }) => id), ["event_1", "event_2", "event_3"]);
});

test("sorts events by supported fields and direction without mutating input", () => {
  assert.deepEqual(sortEvents(events).map(({ id }) => id), ["event_2", "event_1", "event_3"]);
  assert.deepEqual(sortEvents(events, { by: "title" }).map(({ id }) => id), [
    "event_2",
    "event_1",
    "event_3",
  ]);
  assert.deepEqual(
    sortEvents(events, { by: "priceMinor", direction: "desc" }).map(({ id }) => id),
    ["event_3", "event_1", "event_2"],
  );
  assert.deepEqual(events.map(({ id }) => id), ["event_1", "event_2", "event_3"]);
});

test("rejects invalid filters and sort options", () => {
  assert.throws(() => filterEvents(events, { dateFrom: "not-a-date" }), TypeError);
  assert.throws(() => filterEvents(events, { dateFrom: "2026-02-31" }), TypeError);
  assert.throws(() => filterEvents(events, { minPriceMinor: -1 }), TypeError);
  assert.throws(
    () => filterEvents(events, { dateFrom: "2026-09-01", dateTo: "2026-08-01" }),
    TypeError,
  );
  assert.throws(() => sortEvents(events, { by: "unknown" }), TypeError);
  assert.throws(() => sortEvents(events, { direction: "sideways" }), TypeError);
  assert.throws(() => sortEvents([{ title: "No date" }]), TypeError);
});
