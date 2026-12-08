import { test } from "node:test";
import assert from "node:assert/strict";
import { read, clientReply } from "../reader/read.js";
import { SAMPLES } from "../reader/samples.js";
import { CODES, END_USER } from "../reader/codes.js";

const s = (id) => SAMPLES.find((x) => x.id === id).text;

test("FINISHED with a FAILED product is not a pass", () => {
  const r = read(s("finished-failed"));
  assert.equal(r.lifecycle.status, "FINISHED");
  assert.equal(r.products[0].status, "FAILED");
  assert.equal(r.worst, "retry");
  assert.doesNotMatch(r.next, /Verified/);
});

test("a clean conversation says verified", () => {
  assert.match(read(s("ok")).next, /^Verified/);
});

test("callbacks are unwrapped and get the 2xx and duplicate notes", () => {
  const r = read(s("fraud"));
  assert.equal(r.isCallback, true);
  assert.equal(r.id, "e0c0b3cc-8238-414f-9940-9f14bd1b8693");
  assert.ok(r.notes.some((n) => /200, 201, 202 or 204/.test(n)));
  assert.ok(r.notes.some((n) => /more than once/.test(n)));
});

test("FRAUD_SUSPICION never reaches the end-user message", () => {
  const r = read(s("fraud"));
  assert.deepEqual(r.internal.map((x) => x.code), ["FRAUD_SUSPICION"]);
  assert.doesNotMatch(r.userMessage, /fraud|blacklist|suspic/i);
  const mail = clientReply(r, "Tomasz");
  const quoted = mail.split("Suggested message for your user:")[1];
  assert.doesNotMatch(quoted, /FRAUD|fraud/);
});

test("internal codes outrank everything else", () => {
  assert.equal(read(s("fraud")).worst, "internal");
});

test("a user who didn't share a bank account gets a nudge, not a fix", () => {
  const r = read(s("partial-bank"));
  assert.equal(r.products.find((p) => p.name === "bankTransactions").reasons[0].action, "user");
  assert.equal(r.products.find((p) => p.name === "identity").status, "PARTIAL");
});

test("JSON inside a log line still parses", () => {
  const r = read(s("expired"));
  assert.equal(r.ok, true);
  assert.equal(r.trimmed, true);
  assert.match(r.next, /fresh link/);
});

test("DATA_VALIDATION_ERROR points at the client's own data", () => {
  assert.equal(read(s("validation")).worst, "fix");
});

test("unknown codes are flagged, not guessed", () => {
  const r = read('{"status":"FINISHED","result":{"identity":{"status":"FAILED","errors":["SOME_NEW_CODE"]}}}');
  assert.equal(r.products[0].reasons[0].action, "unknown");
});

test("broken JSON asks for the full body", () => {
  assert.equal(read("status FINISHED but failed??").ok, false);
});

test("every documented code has an action with an end-user line", () => {
  for (const [code, [action]] of Object.entries(CODES)) assert.ok(END_USER[action], code);
});
