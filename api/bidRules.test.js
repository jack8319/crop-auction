import test from "node:test";
import assert from "node:assert/strict";
import { isValidBid } from "./bidRules.js";

test("accepts a bid exactly 50 above the price", () => {
  assert.equal(isValidBid(2400, 2450), true);
});

test("rejects a bid 49 above the price", () => {
  assert.equal(isValidBid(2400, 2449), false);
});

test("rejects a bid below the price", () => {
  assert.equal(isValidBid(2400, 2000), false);
});

test("rejects a bid that isn't a whole number", () => {
  assert.equal(isValidBid(2400, 2450.5), false);
  assert.equal(isValidBid(2400, NaN), false);
});