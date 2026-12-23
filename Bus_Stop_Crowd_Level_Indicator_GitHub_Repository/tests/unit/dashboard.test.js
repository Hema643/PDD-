import test from "node:test";
import assert from "node:assert/strict";
import { dashboardSummary, busiestStops } from "../../app/js/dashboard.js";

const sample = [
  {name:"A",passengers:30,capacity:60},
  {name:"B",passengers:75,capacity:80}
];

test("dashboard summary calculates stop and passenger totals", () => {
  const result = dashboardSummary(sample);
  assert.equal(result.totalStops, 2);
  assert.equal(result.passengers, 105);
  assert.equal(result.highCrowdStops, 1);
});
test("busiest stops are ordered by occupancy", () => {
  assert.equal(busiestStops(sample)[0].name, "B");
});
