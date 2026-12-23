// Validation helper for adding or editing a bus-stop record.
function validateStop(stop) {
  const errors = [];
  if (!stop || !String(stop.stopName || "").trim()) {
    errors.push("Stop name is required.");
  }
  if (!stop || !String(stop.route || "").trim()) {
    errors.push("Route name is required.");
  }
  const passengers = Number(stop && stop.passengers);
  const capacity = Number(stop && stop.capacity);
  if (!Number.isInteger(passengers) || passengers < 0) {
    errors.push("Passenger count must be a non-negative whole number.");
  }
  if (!Number.isInteger(capacity) || capacity <= 0) {
    errors.push("Capacity must be a positive whole number.");
  }
  if (Number.isInteger(passengers) && Number.isInteger(capacity) &&
      passengers > capacity) {
    errors.push("Passengers cannot be greater than capacity.");
  }
  return { valid: errors.length === 0, errors };
}

if (typeof module !== "undefined") {
  module.exports = { validateStop };
}
