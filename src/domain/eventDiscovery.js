import { mergeSort } from "./mergeSort.js";

const SORT_FIELDS = new Set(["title", "date", "priceMinor"]);

function requireEvents(events) {
  if (!Array.isArray(events)) {
    throw new TypeError("events must be an array");
  }
  if (events.some((event) => event === null || typeof event !== "object" || Array.isArray(event))) {
    throw new TypeError("each event must be an object");
  }
}

function normalize(value) {
  return value.trim().toLowerCase();
}

function isValidDate(value) {
  if (
    typeof value !== "string"
    || !/^\d{4}-\d{2}-\d{2}$/.test(value)
    || Number.isNaN(Date.parse(`${value}T00:00:00.000Z`))
  ) {
    return false;
  }
  return new Date(`${value}T00:00:00.000Z`).toISOString().slice(0, 10) === value;
}

function validateDateFilter(value, name) {
  if (value !== undefined && !isValidDate(value)) {
    throw new TypeError(`${name} must be a valid YYYY-MM-DD date`);
  }
}

function validatePriceFilter(value, name) {
  if (value !== undefined && (!Number.isInteger(value) || value < 0)) {
    throw new TypeError(`${name} must be a non-negative integer`);
  }
}

export function searchEvents(events, query) {
  requireEvents(events);
  if (typeof query !== "string") {
    throw new TypeError("query must be a string");
  }

  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return [...events];

  return events.filter((event) => (
    [event.title, event.description]
      .filter((value) => typeof value === "string")
      .some((value) => normalize(value).includes(normalizedQuery))
  ));
}

export function filterEvents(events, filters = {}) {
  requireEvents(events);
  if (filters === null || typeof filters !== "object" || Array.isArray(filters)) {
    throw new TypeError("filters must be an object");
  }

  const {
    category,
    location,
    dateFrom,
    dateTo,
    minPriceMinor,
    maxPriceMinor,
    availableOnly = false,
  } = filters;

  for (const [value, name] of [[category, "category"], [location, "location"]]) {
    if (value !== undefined && typeof value !== "string") {
      throw new TypeError(`${name} must be a string`);
    }
  }
  validateDateFilter(dateFrom, "dateFrom");
  validateDateFilter(dateTo, "dateTo");
  validatePriceFilter(minPriceMinor, "minPriceMinor");
  validatePriceFilter(maxPriceMinor, "maxPriceMinor");
  if (typeof availableOnly !== "boolean") {
    throw new TypeError("availableOnly must be a boolean");
  }
  if (dateFrom !== undefined && dateTo !== undefined && dateFrom > dateTo) {
    throw new TypeError("dateFrom must be on or before dateTo");
  }
  if (
    minPriceMinor !== undefined
    && maxPriceMinor !== undefined
    && minPriceMinor > maxPriceMinor
  ) {
    throw new TypeError("minPriceMinor must be no greater than maxPriceMinor");
  }

  return events.filter((event) => {
    if (
      category !== undefined
      && (typeof event.category !== "string" || normalize(event.category) !== normalize(category))
    ) {
      return false;
    }
    if (
      location !== undefined
      && (typeof event.location !== "string" || normalize(event.location) !== normalize(location))
    ) {
      return false;
    }
    if ((dateFrom !== undefined || dateTo !== undefined) && !isValidDate(event.date)) return false;
    if (dateFrom !== undefined && event.date < dateFrom) return false;
    if (dateTo !== undefined && event.date > dateTo) return false;
    if (
      (minPriceMinor !== undefined || maxPriceMinor !== undefined)
      && (!Number.isInteger(event.priceMinor) || event.priceMinor < 0)
    ) {
      return false;
    }
    if (minPriceMinor !== undefined && event.priceMinor < minPriceMinor) return false;
    if (maxPriceMinor !== undefined && event.priceMinor > maxPriceMinor) return false;
    if (
      availableOnly
      && (
        !Number.isInteger(event.capacity)
        || !Number.isInteger(event.sold)
        || event.capacity < 0
        || event.sold < 0
        || event.sold > event.capacity
        || event.sold === event.capacity
      )
    ) {
      return false;
    }
    return true;
  });
}

export function sortEvents(events, { by = "date", direction = "asc" } = {}) {
  requireEvents(events);
  if (!SORT_FIELDS.has(by)) {
    throw new TypeError(`by must be one of: ${[...SORT_FIELDS].join(", ")}`);
  }
  if (direction !== "asc" && direction !== "desc") {
    throw new TypeError('direction must be "asc" or "desc"');
  }
  if (
    by === "title"
    && events.some((event) => typeof event.title !== "string")
  ) {
    throw new TypeError("all events must have a string title to sort by title");
  }
  if (by === "date" && events.some((event) => !isValidDate(event.date))) {
    throw new TypeError("all events must have a valid YYYY-MM-DD date to sort by date");
  }
  if (
    by === "priceMinor"
    && events.some((event) => !Number.isInteger(event.priceMinor) || event.priceMinor < 0)
  ) {
    throw new TypeError("all events must have a non-negative integer priceMinor to sort by price");
  }

  const directionMultiplier = direction === "asc" ? 1 : -1;
  return mergeSort(events, (left, right) => {
    const leftValue = left[by];
    const rightValue = right[by];
    const comparison = typeof leftValue === "string"
      ? leftValue.localeCompare(rightValue, undefined, { sensitivity: "base" })
      : leftValue - rightValue;
    return comparison * directionMultiplier;
  });
}
