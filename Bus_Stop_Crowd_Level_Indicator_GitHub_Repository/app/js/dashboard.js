import { crowdLevel, occupancyPercent } from "./crowd.js";

export function dashboardSummary(stops) {
  const passengers = stops.reduce((sum, stop) => sum + Number(stop.passengers), 0);
  const capacity = stops.reduce((sum, stop) => sum + Number(stop.capacity), 0);
  const high = stops.filter(stop => crowdLevel(Number(stop.passengers), Number(stop.capacity)) === "High").length;
  return {
    totalStops: stops.length,
    passengers,
    averageOccupancy: capacity ? (passengers / capacity) * 100 : 0,
    highCrowdStops: high
  };
}

export function busiestStops(stops, limit = 5) {
  return [...stops].sort((a, b) =>
    occupancyPercent(b.passengers, b.capacity) - occupancyPercent(a.passengers, a.capacity)
  ).slice(0, limit);
}
