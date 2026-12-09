export class DomainError extends Error {
  constructor(code, message) {
    super(message);
    this.name = "DomainError";
    this.code = code;
  }
}

export const ERROR_CODES = Object.freeze({
  SOLD_OUT: "SOLD_OUT",
  INVALID_QUANTITY: "INVALID_QUANTITY",
  EVENT_NOT_FOUND: "EVENT_NOT_FOUND",
  TICKET_NOT_FOUND: "TICKET_NOT_FOUND",
  BOOKING_NOT_CANCELLABLE: "BOOKING_NOT_CANCELLABLE",
});
