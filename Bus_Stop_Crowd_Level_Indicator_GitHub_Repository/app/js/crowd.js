export function occupancyPercent(passengers, capacity) {
  if (!Number.isFinite(passengers) || !Number.isFinite(capacity) || capacity <= 0 || passengers < 0) {
    throw new Error("Passengers must be non-negative and capacity must be greater than zero.");
  }
  return (passengers / capacity) * 100;
}

export function crowdLevel(passengers, capacity) {
  const percentage = occupancyPercent(passengers, capacity);
  if (percentage <= 40) return "Low";
  if (percentage <= 70) return "Medium";
  return "High";
}

export function validateStop(stop) {
  if (!stop || typeof stop.name !== "string" || !stop.name.trim()) {
    return { valid: false, message: "Enter a stop name." };
  }
  if (!Number.isInteger(Number(stop.passengers)) || Number(stop.passengers) < 0) {
    return { valid: false, message: "Passengers must be a non-negative whole number." };
  }
  if (!Number.isInteger(Number(stop.capacity)) || Number(stop.capacity) < 1) {
    return { valid: false, message: "Capacity must be a positive whole number." };
  }
  if (Number(stop.passengers) > Number(stop.capacity)) {
    return { valid: false, message: "Passengers cannot exceed capacity." };
  }
  return { valid: true, message: "Valid stop record." };
}
