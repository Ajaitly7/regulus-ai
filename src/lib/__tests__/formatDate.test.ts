import { test } from "node:test";
import assert from "node:assert/strict";
import { formatDate } from "../utils.ts";

test("date-only strings show the same calendar day in any time zone", () => {
  assert.equal(formatDate("2026-03-15"), "Mar 15, 2026");
  assert.equal(formatDate("2026-01-01"), "Jan 1, 2026");
});

test("full timestamps are still formatted in local time", () => {
  assert.equal(formatDate("2026-03-15T12:00:00Z"), "Mar 15, 2026");
});
