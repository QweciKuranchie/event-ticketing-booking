import test from "node:test";
import assert from "node:assert/strict";
import { mergeSort } from "../src/domain/mergeSort.js";

test("merge sorts values without changing the input", () => {
  const values = [5, 1, 3, 1, 2];

  assert.deepEqual(mergeSort(values, (left, right) => left - right), [1, 1, 2, 3, 5]);
  assert.deepEqual(values, [5, 1, 3, 1, 2]);
});

test("merge sort handles empty, single-item, and stable equal values", () => {
  assert.deepEqual(mergeSort([], (left, right) => left - right), []);
  assert.deepEqual(mergeSort([1], (left, right) => left - right), [1]);

  const values = [{ key: 1, id: "first" }, { key: 1, id: "second" }];
  const result = mergeSort(values, (left, right) => left.key - right.key);

  assert.deepEqual(result, values);
  assert.notEqual(result, values);
});

test("merge sort rejects invalid arguments", () => {
  assert.throws(() => mergeSort("not an array", () => 0), TypeError);
  assert.throws(() => mergeSort([], null), TypeError);
});
