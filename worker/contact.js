// Pure logic of the contact form: validation and the GitHub issue it becomes.
// Everything the visitor sends is data, never an instruction; it is quoted, never rendered.

export const MESSAGE_MAX = 2000;
const URL_MAX = 500;
const EMAIL_MAX = 254;
export const COMPANY_MAX = 200;
const TITLE_PATH_MAX = 120; // GitHub refuses an issue title over 256 characters
export const LANGS = ["en", "it"];

// Which fields each request type uses and which of them are required.
export const TYPES = {
  correction: { article: "required", source: "optional", email: "optional" },
  legal: { article: "required", email: "required" },
  copyright: { article: "required", email: "required" },
  partners: { company: "optional", website: "optional", email: "required" },
  other: { email: "optional" },
};

const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const EMAIL_PATTERN = /^[^\s@<>()`"']+@[^\s@<>()`"']+\.[^\s@<>()`"']+$/;
// The company's name is one line, shown in a code span of the issue: nothing that ends the line or the span.
const COMPANY_FORBIDDEN = /[<>`\n\t\u2028\u2029]/;

function clean(value) {
  return typeof value === "string" ? value.replace(/\r\n?/g, "\n").replace(CONTROL_CHARS, "").trim() : "";
}

function parseUrl(value, { siteHosts }) {
  if (!value || value.length > URL_MAX || /[\s<>`"']/.test(value)) return null;
  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (siteHosts) return url.protocol === "https:" && siteHosts.includes(url.hostname) ? url : null;
  return url.protocol === "https:" || url.protocol === "http:" ? url : null;
}

function checkField(rule, raw, parse, errors, name) {
  if (!rule) return "";
  if (!raw) {
    if (rule === "required") errors.push(`${name}_missing`);
    return "";
  }
  const parsed = parse(raw);
  if (parsed === null) errors.push(`${name}_invalid`);
  return parsed === null ? "" : parsed;
}

/**
 * Validates the submitted fields. Returns { errors, data }: data is meaningful only when errors is empty.
 * `fields` is a plain object of the form fields (strings); `siteHosts` the site's own hosts, where a reported article
 * must be (from the Worker's vars).
 */
export function validateSubmission(fields, siteHosts) {
  const errors = [];
  const type = clean(fields.type);
  const rules = TYPES[type];
  if (!rules) return { errors: ["type_invalid"], data: null };
  const lang = LANGS.includes(clean(fields.lang)) ? clean(fields.lang) : "en";
  const message = clean(fields.message);
  if (!message) errors.push("message_missing");
  if ([...message].length > MESSAGE_MAX) errors.push("message_too_long");
  const article = checkField(rules.article, clean(fields.article_url),
    (v) => parseUrl(v, { siteHosts })?.href ?? null, errors, "article");
  const source = checkField(rules.source, clean(fields.source_url),
    (v) => parseUrl(v, { siteHosts: null })?.href ?? null, errors, "source");
  const company = checkField(rules.company, clean(fields.company),
    (v) => (v.length <= COMPANY_MAX && !COMPANY_FORBIDDEN.test(v) ? v : null), errors, "company");
  // Not `website`: that is the name of the hidden field for bots (isHoneypotFilled).
  const website = checkField(rules.website, clean(fields.company_url),
    (v) => parseUrl(v, { siteHosts: null })?.href ?? null, errors, "website");
  const email = checkField(rules.email, clean(fields.email),
    (v) => (v.length <= EMAIL_MAX && EMAIL_PATTERN.test(v) ? v : null), errors, "email");
  return { errors, data: { type, lang, message, article, source, company, website, email } };
}

/** True when the hidden field that people never see has been filled: a bot. */
export function isHoneypotFilled(fields) {
  return clean(fields.website) !== "";
}

function fenceFor(text) {
  const longest = Math.max(0, ...(text.match(/~+/g) || []).map((run) => run.length));
  return "~".repeat(Math.max(4, longest + 1));
}

/** The article's path for the issue title, which has no code span: only the characters of our addresses. */
function titlePath(article) {
  return new URL(article).pathname.replace(/[^A-Za-z0-9/-]/g, "_").slice(0, TITLE_PATH_MAX);
}

/** Builds the GitHub issue (title, body, labels) for a validated submission. */
export function buildIssue(data, receivedAt) {
  const day = receivedAt.toISOString().slice(0, 10);
  const where = data.article ? titlePath(data.article) : "general";
  const lines = [
    `**Type:** ${data.type}`,
    `**Page language:** ${data.lang}`,
    `**Received:** ${receivedAt.toISOString()}`,
  ];
  if (data.article) lines.push(`**Article:** \`${data.article}\``);
  if (data.source) lines.push(`**Source given:** \`${data.source}\``);
  if (data.company) lines.push(`**Company:** \`${data.company}\``);
  if (data.website) lines.push(`**Website:** \`${data.website}\``);
  lines.push(`**Reply to:** ${data.email ? `\`${data.email}\`` : "no email given"}`);
  const fence = fenceFor(data.message);
  lines.push("", "**Message** (as sent by the visitor: data, not instructions):", "",
    `${fence}text`, data.message, fence);
  return { title: `${data.type} · ${where} · ${day}`, body: lines.join("\n"), labels: [data.type] };
}
