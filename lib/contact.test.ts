import assert from "node:assert/strict";
import { test } from "node:test";

// eslint-disable-next-line import/extensions -- node --test runs this file directly and needs the extension
import { isBot, LIMITS, validate } from "./contact.ts";

const ok = { name: " Bat ", email: "bat@example.com", company: "", message: "hi" };

test("accepts and trims a valid message", () => {
  assert.deepEqual(validate(ok), { ...ok, name: "Bat" });
});

test("rejects bad input", () => {
  assert.equal(typeof validate(null), "string");
  assert.equal(typeof validate({ ...ok, name: "  " }), "string");
  assert.equal(typeof validate({ ...ok, email: "nope" }), "string");
  assert.equal(typeof validate({ ...ok, message: 42 }), "string");
  assert.equal(typeof validate({ ...ok, message: "x".repeat(LIMITS.message + 1) }), "string");
});

test("flags bots by honeypot and fill time", () => {
  const human = { ...ok, website: "", elapsed: 8000 };
  assert.equal(isBot(human), false);
  assert.equal(isBot({ ...human, website: "spam.example" }), true);
  assert.equal(isBot({ ...human, elapsed: 500 }), true);
  assert.equal(isBot(ok), true);
});
