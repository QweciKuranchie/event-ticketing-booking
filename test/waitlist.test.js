import test from "node:test";
import assert from "node:assert/strict";
import {
  createWaitlistQueue,
  enqueue,
  dequeue,
} from "../src/domain/waitlistQueue.js";

test("serves waitlist entries in first-in-first-out order", () => {
  let queue = createWaitlistQueue();
  queue = enqueue(queue, "attendee_1");
  queue = enqueue(queue, "attendee_2");

  const first = dequeue(queue);
  const second = dequeue(first.queue);

  assert.equal(first.entry, "attendee_1");
  assert.equal(second.entry, "attendee_2");
  assert.deepEqual(second.queue, []);
  assert.deepEqual(queue, ["attendee_1", "attendee_2"]);
});

test("supports an empty waitlist", () => {
  const result = dequeue(createWaitlistQueue());

  assert.equal(result.entry, null);
  assert.deepEqual(result.queue, []);
});
