// Run with: node tests/test-crowd-utils.js
const assert = require("node:assert/strict");
const { getOccupancyPercentage, getCrowdLevel } = require("../js/crowd-utils");
const { findStopsByRoute } = require("../js/route-finder");
const { validateStop } = require("../admin/stop-validation");

assert.equal(getOccupancyPercentage(18, 60), 30);
assert.equal(getCrowdLevel(18, 60), "Low");
assert.equal(getCrowdLevel(42, 60), "Medium");
assert.equal(getCrowdLevel(75, 80), "High");
assert.throws(() => getOccupancyPercentage(61, 60));

const stops = [
  { stopName: "Central", route: "Route A" },
  { stopName: "Market", route: "Route B" }
];
assert.equal(findStopsByRoute(stops, "route a").length, 1);
assert.equal(findStopsByRoute(stops, "Route Z").length, 0);

assert.equal(validateStop({
  stopName: "Central", route: "Route A", passengers: 18, capacity: 60
}).valid, true);
assert.equal(validateStop({
  stopName: "Central", route: "Route A", passengers: 70, capacity: 60
}).valid, false);

console.log("All sample project tests passed.");
