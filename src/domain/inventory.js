import { DomainError, ERROR_CODES } from "./errors.js";

export function createInventory({ capacity, sold = 0 }) {
  if (!Number.isInteger(capacity) || capacity < 0) {
    throw new TypeError("capacity must be a non-negative integer");
  }
  if (!Number.isInteger(sold) || sold < 0 || sold > capacity) {
    throw new TypeError("sold must be an integer between 0 and capacity");
  }
  return { capacity, sold };
}

export function seatsLeft(inventory) {
  return inventory.capacity - inventory.sold;
}

export function reserveSeats(inventory, quantity) {
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new DomainError(ERROR_CODES.INVALID_QUANTITY, "Quantity must be a positive integer");
  }
  if (quantity > seatsLeft(inventory)) {
    throw new DomainError(ERROR_CODES.SOLD_OUT, "Not enough seats remain");
  }
  return { ...inventory, sold: inventory.sold + quantity };
}

export function releaseSeats(inventory, quantity) {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > inventory.sold) {
    throw new TypeError("quantity must be positive and no greater than sold inventory");
  }
  return { ...inventory, sold: inventory.sold - quantity };
}
