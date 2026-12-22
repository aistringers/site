// Tests of the contact form logic. Run with: node worker/contact.test.js (no dependencies).
import assert from "node:assert/strict";
import worker from "./index.js";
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

test("the issue title keeps only the plain characters of the article's path", () => {
  const url = `https://aistringers.com/news/@someone:x.example/${"a".repeat(400)}/`;
  const { data } = validateSubmission({ type: "correction", article_url: url, message: "x" }, HOSTS);
  const { title } = buildIssue(data, new Date("2026-12-09T10:00:00Z"));
  assert.ok(title.startsWith("correction · /news/_someone_x_example/aaa"), title);
  assert.ok(title.length < 256);
});

// The Worker itself, with the anti-bot check and GitHub replaced.
const ENV = {
  SITE_HOSTS: HOSTS.join(","), INBOX_REPO: "aistringers/inbox", TURNSTILE_SECRET: "s", INBOX_TOKEN: "t",
  CONTACT_LIMITER: { limit: async () => ({ success: true }) },
};
const PASSED = () => Response.json({ success: true, hostname: "aistringers.com" });
const CREATED = () => new Response("{}", { status: 201 });

async function send(fields, { turnstile = PASSED, github = CREATED, body, headers = {} } = {}) {
  const [realFetch, realError] = [globalThis.fetch, console.error];
  const [asked, logged] = [[], []];
  globalThis.fetch = async (url) => {
    asked.push(new URL(url).hostname);
    return new URL(url).hostname === "api.github.com" ? github() : turnstile();
  };
  console.error = (line) => logged.push(line);
  try {
    const request = new Request("https://aistringers.com/api/contact", {
      method: "POST", body: body || new URLSearchParams(fields), duplex: "half",
      headers: { Origin: "https://aistringers.com", ...headers },
    });
    const response = await worker.fetch(request, ENV);
    return { status: response.status, location: response.headers.get("Location"), asked, logged: logged.join("\n") };
  } finally {
    [globalThis.fetch, console.error] = [realFetch, realError];
  }
}

const SUBMISSION = { type: "other", lang: "it", message: "Hello", email: "me@example.org", "cf-turnstile-response": "token" };

test("a submission becomes an issue", async () => {
  const { status, location, asked } = await send(SUBMISSION);
  assert.deepEqual([status, location], [303, "/it/contatti-inviato/"]);
  assert.deepEqual(asked, ["challenges.cloudflare.com", "api.github.com"]);
});

test("a form with files' encoding is read too", async () => {
  const form = new FormData();
  for (const [name, value] of Object.entries(SUBMISSION)) form.append(name, value);
  assert.equal((await send(null, { body: form })).location, "/it/contatti-inviato/");
});

test("the longest message in Japanese fits, declared length or not", async () => {
  const fields = { ...SUBMISSION, type: "correction", article_url: article, message: "記".repeat(MESSAGE_MAX), "cf-turnstile-response": "t".repeat(2048) };
  const text = new URLSearchParams(fields).toString();
  const headers = { "Content-Type": "application/x-www-form-urlencoded" };
  assert.ok(text.length > 20000);
  for (const declared of [{}, { "Content-Length": String(text.length) }]) {
    assert.equal((await send(null, { body: text, headers: { ...headers, ...declared } })).location, "/it/contatti-inviato/");
  }
});

test("a body without a declared length is cut at the limit", async () => {
  let read = 0;
  const chunk = new TextEncoder().encode("a".repeat(10000));
  const body = new ReadableStream({
    pull(controller) {
      read += 1;
      if (read > 50) controller.close();
      else controller.enqueue(chunk);
    },
  });
  const { status, asked } = await send(null, { body, headers: { "Content-Type": "application/x-www-form-urlencoded" } });
  assert.deepEqual([status, asked], [413, []]);
  assert.ok(read < 10, `${read} chunks read`);
});

test("when the anti-bot check or GitHub does not answer the visitor lands on the page that says so", async () => {
  const down = () => { throw new TypeError("network"); };
  const page = () => new Response("<html>", { status: 200 });
  for (const answers of [{ turnstile: down }, { turnstile: page }, { turnstile: () => Response.json(null) }, { github: down }]) {
    const { status, location, logged } = await send(SUBMISSION, answers);
    assert.deepEqual([status, location], [303, "/it/contatti-non-inviato/"]);
    assert.ok(!logged.includes("Hello") && !logged.includes("me@example.org"));
  }
});

let failed = 0;
for (const [name, fn] of cases) {
  try {
    await fn();
    console.log(`ok   ${name}`);
  } catch (error) {
    failed += 1;
    console.log(`FAIL ${name}\n${error.message}`);
  }
}
console.log(`${cases.length - failed}/${cases.length} passed`);
process.exit(failed ? 1 : 0);
