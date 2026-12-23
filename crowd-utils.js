// Crowd-level calculations used by the Bus Stop Crowd Level Indicator.
function getOccupancyPercentage(passengers, capacity) {
  if (!Number.isFinite(passengers) || !Number.isFinite(capacity) ||
      passengers < 0 || capacity <= 0 || passengers > capacity) {
    throw new Error("Enter valid passenger and capacity values.");
  }
  return (passengers / capacity) * 100;
}

function getCrowdLevel(passengers, capacity) {
  const percentage = getOccupancyPercentage(passengers, capacity);
  if (percentage <= 40) return "Low";
  if (percentage <= 70) return "Medium";
  return "High";
}

// Works in browser scripts and can also be imported in Node-based tests.
if (typeof module !== "undefined") {
  module.exports = { getOccupancyPercentage, getCrowdLevel };
}
