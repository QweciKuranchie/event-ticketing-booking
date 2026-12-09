import { randomUUID } from "node:crypto";

export function createId(prefix) {
  if (!prefix || typeof prefix !== "string") {
    throw new TypeError("A non-empty ID prefix is required");
  }
  return `${prefix}_${randomUUID()}`;
}
