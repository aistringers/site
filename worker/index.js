// Worker of the site: static files, plus the contact form. The site's hosts and the inbox repository come from the
// Worker's vars (wrangler.jsonc, one section per environment: aistringers or the test twin aistringers-dev, picked at
// deploy by the repository owner), with no default: a missing value stops the form.
// Only the paths listed in wrangler.jsonc (assets.run_worker_first) reach this code; everything else is served
// straight from the static files with the strict headers of static/_headers.

import { buildIssue, isHoneypotFilled, LANGS, validateSubmission } from "./contact.js";

const BODY_MAX_BYTES = 32000; // 2000 characters take up to 12 bytes each in a form (Chinese, Japanese: 9)
const TURNSTILE_VERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

function required(env, key) {
  if (!env[key]) throw new Error(`${key} is not set`);
  return env[key];
}

export function siteHosts(env) {
  return required(env, "SITE_HOSTS").split(",").map((host) => host.trim());
}

function origins(env) {
  return siteHosts(env).map((host) => `https://${host}`);
}

// Pages the visitor lands on after sending, per language.
const RESULT_PAGES = {
  en: { sent: "/contact-sent/", error: "/contact-not-sent/" },
  it: { sent: "/it/contatti-inviato/", error: "/it/contatti-non-inviato/" },
};

const BASE_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "interest-cohort=(), camera=(), microphone=(), geolocation=()",
};

// The form pages are the only ones allowed to load an outside script: Cloudflare's anti-bot check (Turnstile).
// 'self' is the site's own theme switch (js/theme.js), as on every other page.
const FORM_PAGE_CSP = "default-src 'self'; img-src 'self'; style-src 'self'; "
  + "script-src 'self' https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com; "
  + "object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/contact") return handleContact(request, env);
    return serveFormPage(request, env);
  },
};

async function serveFormPage(request, env) {
  const asset = await env.ASSETS.fetch(request);
  const response = new Response(asset.body, asset);
  for (const [name, value] of Object.entries(BASE_HEADERS)) response.headers.set(name, value);
  response.headers.set("Content-Security-Policy", FORM_PAGE_CSP);
  return response;
}

function redirect(lang, outcome) {
  const headers = { ...BASE_HEADERS, Location: RESULT_PAGES[lang][outcome], "Cache-Control": "no-store" };
  return new Response(null, { status: 303, headers });
}

function plain(status, text) {
  return new Response(text, { status, headers: { ...BASE_HEADERS, "Content-Type": "text/plain; charset=utf-8" } });
}

async function handleContact(request, env) {
  if (request.method !== "POST") return plain(405, "Method not allowed");
  if (!origins(env).includes(request.headers.get("Origin"))) return plain(403, "Forbidden");
  if (Number(request.headers.get("Content-Length") || 0) > BODY_MAX_BYTES) return plain(413, "Too large");
  let form;
  try {
    const body = await limitedBody(request);
    if (body === null) return plain(413, "Too large");
    form = await new Response(body, { headers: { "Content-Type": request.headers.get("Content-Type") || "" } }).formData();
  } catch {
    return plain(400, "Bad request");
  }
  const fields = Object.fromEntries([...form].filter(([, value]) => typeof value === "string"));
  const lang = LANGS.includes(fields.lang) ? fields.lang : "en";
  if (isHoneypotFilled(fields)) return redirect(lang, "sent");
  return processSubmission(request, env, fields, lang);
}

/** The body, or null as soon as it passes the limit: a request sent in chunks does not declare its length. */
async function limitedBody(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request.body || []) {
    size += chunk.byteLength;
    if (size > BODY_MAX_BYTES) return null;
    chunks.push(chunk);
  }
  return new Blob(chunks);
}

async function processSubmission(request, env, fields, lang) {
  // The visitor's IP is used only here, for the rate limit and the anti-bot check; it is never stored.
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const { success } = await env.CONTACT_LIMITER.limit({ key: ip });
  if (!success) return redirect(lang, "error");
  if (!(await passesTurnstile(env, fields["cf-turnstile-response"], ip))) return redirect(lang, "error");
  const { errors, data } = validateSubmission(fields, siteHosts(env));
  if (errors.length) return redirect(lang, "error");
  const created = await openIssue(env, buildIssue(data, new Date()));
  return redirect(lang, created ? "sent" : "error");
}

async function passesTurnstile(env, token, ip) {
  if (!token || token.length > 2048) return false;
  const body = new FormData();
  body.append("secret", env.TURNSTILE_SECRET);
  body.append("response", token);
  body.append("remoteip", ip);
  let outcome;
  try {
    const response = await fetch(TURNSTILE_VERIFY, { method: "POST", body });
    if (!response.ok) return false;
    outcome = await response.json();
  } catch (error) {
    console.error(`anti-bot check not reached: ${error.name}`);
    return false;
  }
  return outcome?.success === true && origins(env).includes(`https://${outcome.hostname}`);
}

async function openIssue(env, issue) {
  const response = await fetch(`https://api.github.com/repos/${required(env, "INBOX_REPO")}/issues`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.INBOX_TOKEN}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "aistringers-contact",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(issue),
  }).catch((error) => ({ ok: false, status: error.name }));
  // Only the status is logged: the message and the email address stay out of the logs.
  if (!response.ok) console.error(`inbox issue not created: HTTP ${response.status}`);
  return response.ok;
}
