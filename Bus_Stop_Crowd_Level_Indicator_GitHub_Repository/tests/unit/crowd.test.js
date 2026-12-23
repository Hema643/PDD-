import test from "node:test";
import assert from "node:assert/strict";
import { occupancyPercent, crowdLevel, validateStop } from "../../app/js/crowd.js";

test("TC04: 18 of 60 is 30 percent and Low", () => {
  assert.equal(occupancyPercent(18, 60), 30);
  assert.equal(crowdLevel(18, 60), "Low");
});
test("TC05: 42 of 60 is 70 percent and Medium", () => {
  assert.equal(occupancyPercent(42, 60), 70);
  assert.equal(crowdLevel(42, 60), "Medium");
});
test("TC06: 75 of 80 is 93.75 percent and High", () => {
  assert.equal(occupancyPercent(75, 80), 93.75);
  assert.equal(crowdLevel(75, 80), "High");
});
test("TC11: reject passengers greater than capacity", () => {
  assert.equal(validateStop({name:"Test",passengers:61,capacity:60}).valid, false);
});
test("reject zero capacity", () => {
  assert.throws(() => occupancyPercent(10, 0));
});
test("accept valid stop", () => {
  assert.equal(validateStop({name:"Test",passengers:10,capacity:60}).valid, true);
});
