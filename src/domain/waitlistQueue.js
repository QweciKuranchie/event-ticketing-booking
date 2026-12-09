// First-in-first-out waitlist queue. Offers and expiry rules arrive in Build 8.
export function createWaitlistQueue(entries = []) {
  return [...entries];
}

export function enqueue(queue, entry) {
  return [...queue, entry];
}

export function dequeue(queue) {
  if (queue.length === 0) return { entry: null, queue: [] };
  return { entry: queue[0], queue: queue.slice(1) };
}
