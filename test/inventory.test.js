import test from "node:test";
import assert from "node:assert/strict";
import {
  createInventory,
  reserveSeats,
  releaseSeats,
  seatsLeft,
} from "../src/domain/inventory.js";
import { DomainError } from "../src/domain/errors.js";

test("reserves seats when capacity is available", () => {
  const inventory = createInventory({ capacity: 3 });
  const updated = reserveSeats(inventory, 2);
  assert.equal(updated.sold, 2);
  assert.equal(seatsLeft(updated), 1);
  assert.equal(inventory.sold, 0, "original inventory remains unchanged");
});

test("rejects a reservation beyond remaining capacity", () => {
  const inventory = createInventory({ capacity: 1 });
  assert.throws(() => reserveSeats(inventory, 2), (error) => {
    assert.ok(error instanceof DomainError);
    assert.equal(error.code, "SOLD_OUT");
    return true;
  });
});

test("rejects zero or fractional ticket quantities", () => {
  const inventory = createInventory({ capacity: 5 });
  assert.throws(() => reserveSeats(inventory, 0), { code: "INVALID_QUANTITY" });
  assert.throws(() => reserveSeats(inventory, 1.5), { code: "INVALID_QUANTITY" });
});

test("releases sold seats and preserves the original inventory", () => {
  const inventory = createInventory({ capacity: 5, sold: 3 });
  const updated = releaseSeats(inventory, 2);

  assert.equal(updated.sold, 1);
  assert.equal(seatsLeft(updated), 4);
  assert.equal(inventory.sold, 3);
});

test("rejects invalid seat releases", () => {
  const inventory = createInventory({ capacity: 5, sold: 2 });

  assert.throws(() => releaseSeats(inventory, 0), TypeError);
  assert.throws(() => releaseSeats(inventory, 3), TypeError);
  assert.throws(() => releaseSeats(inventory, 1.5), TypeError);
});
