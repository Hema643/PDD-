import test from "node:test";
import assert from "node:assert/strict";
import { findRoutes } from "../../app/js/routes.js";

test("TC07: valid demonstration route returns a result", () => {
  assert.ok(findRoutes("Tambaram", "Guindy").length > 0);
});
test("TC08: unsupported route returns no results", () => {
  assert.deepEqual(findRoutes("Tambaram", "Porur"), []);
});
test("same origin and destination returns no results", () => {
  assert.deepEqual(findRoutes("Guindy", "Guindy"), []);
});
