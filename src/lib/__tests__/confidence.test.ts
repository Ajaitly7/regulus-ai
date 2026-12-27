import { test } from "node:test";
import assert from "node:assert/strict";
import { parseConfidence } from "../confidence.ts";

test("reads the 'Confidence Level' heading the prompt asks for", () => {
  assert.equal(parseConfidence("...\n5. Confidence Level: High"), 0.9);
});

test("reads a Markdown-bold confidence label", () => {
  assert.equal(parseConfidence("**Confidence:** Medium"), 0.65);
});

test("falls back to 0.4 when no confidence is stated", () => {
  assert.equal(parseConfidence("No level given here."), 0.4);
});
