// Tests of the contact form logic. Run with: node worker/contact.test.js (no dependencies).
import assert from "node:assert/strict";
import { buildIssue, isHoneypotFilled, MESSAGE_MAX, validateSubmission } from "./contact.js";

const cases = [];
const test = (name, fn) => cases.push([name, fn]);

const HOSTS = ["aistringers.com", "www.aistringers.com"];
const article = "https://aistringers.com/news/some-article/";

test("valid correction with optional fields empty", () => {
  const { errors, data } = validateSubmission({ type: "correction", lang: "it", article_url: article, message: " Wrong date. " }, HOSTS);
  assert.deepEqual(errors, []);
  assert.equal(data.message, "Wrong date.");
  assert.equal(data.lang, "it");
  assert.equal(data.email, "");
});

test("unknown type is rejected", () => {
  assert.deepEqual(validateSubmission({ type: "spam", message: "x" }, HOSTS).errors, ["type_invalid"]);
});

test("legal request needs article and email", () => {
  const { errors } = validateSubmission({ type: "legal", message: "Remove my name." }, HOSTS);
  assert.deepEqual(errors, ["article_missing", "email_missing"]);
});

test("article must be on our site, over https", () => {
  for (const bad of ["https://evil.example/x", "http://aistringers.com/x", "javascript:alert(1)", "https://aistringers.com.evil.example/"]) {
    assert.deepEqual(validateSubmission({ type: "correction", article_url: bad, message: "x" }, HOSTS).errors, ["article_invalid"], bad);
  }
  assert.deepEqual(validateSubmission({ type: "correction", article_url: "https://www.aistringers.com/it/notizie/a/", message: "x" }, HOSTS).errors, []);
});

test("source accepts http and https only", () => {
  const base = { type: "correction", article_url: article, message: "x" };
  assert.deepEqual(validateSubmission({ ...base, source_url: "https://example.org/report" }, HOSTS).errors, []);
  assert.deepEqual(validateSubmission({ ...base, source_url: "ftp://example.org/" }, HOSTS).errors, ["source_invalid"]);
});

test("fields a type does not use are ignored", () => {
  const { errors, data } = validateSubmission({ type: "other", message: "Hi", article_url: "not a url", source_url: "x" }, HOSTS);
  assert.deepEqual(errors, []);
  assert.equal(data.article, "");
  assert.equal(data.source, "");
});

test("email format is checked", () => {
  const base = { type: "copyright", article_url: article, message: "My photo." };
  assert.deepEqual(validateSubmission({ ...base, email: "me@example.org" }, HOSTS).errors, []);
  assert.deepEqual(validateSubmission({ ...base, email: "me at example" }, HOSTS).errors, ["email_invalid"]);
  assert.deepEqual(validateSubmission({ ...base, email: "<a@b.c>" }, HOSTS).errors, ["email_invalid"]);
});

test("message length counts characters, not bytes", () => {
  const ok = "è".repeat(MESSAGE_MAX);
  assert.deepEqual(validateSubmission({ type: "other", message: ok }, HOSTS).errors, []);
  assert.deepEqual(validateSubmission({ type: "other", message: ok + "x" }, HOSTS).errors, ["message_too_long"]);
  assert.deepEqual(validateSubmission({ type: "other", message: "   " }, HOSTS).errors, ["message_missing"]);
});

test("control characters are dropped, newlines kept", () => {
  const { data } = validateSubmission({ type: "other", message: "a\u0000b\r\nc" }, HOSTS);
  assert.equal(data.message, "ab\nc");
});

test("unknown language falls back to English", () => {
  assert.equal(validateSubmission({ type: "other", lang: "xx", message: "x" }, HOSTS).data.lang, "en");
});

test("honeypot", () => {
  assert.equal(isHoneypotFilled({ website: "" }), false);
  assert.equal(isHoneypotFilled({}), false);
  assert.equal(isHoneypotFilled({ website: "http://spam" }), true);
});

test("issue quotes the message in a fence it cannot close", () => {
  const message = "~~~~\n@someone ![x](https://track.example/p.png)\n~~~~~~";
  const { data } = validateSubmission({ type: "correction", lang: "en", article_url: article, message, email: "a@b.co" }, HOSTS);
  const issue = buildIssue(data, new Date("2026-12-09T10:00:00Z"));
  assert.equal(issue.title, "correction · /news/some-article/ · 2026-12-09");
  assert.deepEqual(issue.labels, ["correction"]);
  assert.ok(issue.body.includes("~~~~~~~text\n" + message + "\n~~~~~~~"));
  assert.ok(issue.body.includes("**Reply to:** `a@b.co`"));
});

test("issue without article or email", () => {
  const { data } = validateSubmission({ type: "other", message: "Hello" }, HOSTS);
  const issue = buildIssue(data, new Date("2026-12-09T10:00:00Z"));
  assert.equal(issue.title, "other · general · 2026-12-09");
  assert.ok(issue.body.includes("no email given"));
  assert.ok(!issue.body.includes("**Article:**"));
});

// Until 2026-12-15 the hosts were written in contact.js, the real ones only; now the Worker passes its own (the
// twin's are dev.aistringers.com): a twin must not take reports about articles of the real site.
test("article on another environment's site is refused", () => {
  const twin = ["dev.aistringers.com"];
  assert.deepEqual(validateSubmission({ type: "correction", article_url: article, message: "x" }, twin).errors, ["article_invalid"]);
  assert.deepEqual(validateSubmission({ type: "correction", article_url: "https://dev.aistringers.com/news/a/", message: "x" }, twin).errors, []);
});

let failed = 0;
for (const [name, fn] of cases) {
  try {
    fn();
    console.log(`ok   ${name}`);
  } catch (error) {
    failed += 1;
    console.log(`FAIL ${name}\n${error.message}`);
  }
}
console.log(`${cases.length - failed}/${cases.length} passed`);
process.exit(failed ? 1 : 0);
