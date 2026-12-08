import { LIFECYCLE, PRODUCT, CODES, ACTIONS, END_USER, INTERNAL_ONLY, LINKS } from "./codes.js";

const ORDER = ["internal", "review", "stop", "fix", "switch", "retry", "user"];

function tryParse(text) {
  try { return { json: JSON.parse(text) }; } catch (e) {
    // people paste a curl dump or a log line around the JSON; take the outermost {...}
    const a = text.indexOf("{"), b = text.lastIndexOf("}");
    if (a >= 0 && b > a) { try { return { json: JSON.parse(text.slice(a, b + 1)), trimmed: true }; } catch {} }
    return { error: e.message };
  }
}

// Read a conversation, or a callback that wraps one, and say what it means.
export function read(text) {
  const p = tryParse(text.trim());
  if (p.error) return { ok: false, problem: "That isn't valid JSON yet. Paste the whole conversation or callback body." };
  const j = p.json;
  const isCallback = !!(j && j.payload && j.target && j.event);
  const conv = isCallback ? j.payload.conversation : j;
  const notes = [];
  if (isCallback) {
    notes.push(`This is a callback (${j.target} ${j.event}). Answer it with 200, 201, 202 or 204, or Authologic keeps retrying for days.`);
    notes.push(`The event id ${j.id || "(missing)"} can arrive more than once: skip it if you've already handled it.`);
    if (j.target === "SUBSCRIPTION") notes.push("SUBSCRIPTION NEW_DATA means AML monitoring found something new for this person.");
  }
  if (!conv || typeof conv !== "object") return { ok: false, problem: "No conversation found in this JSON.", notes };

  const lifecycle = conv.status && LIFECYCLE[conv.status] ? { status: conv.status, text: LIFECYCLE[conv.status] } : null;
  const products = Object.entries(conv.result || {}).map(([name, r]) => {
    const codes = (r && r.errors) || [];
    const reasons = codes.map((c) => {
      const known = CODES[c];
      return { code: c, action: known ? known[0] : "unknown", text: known ? known[1] : "A code this reader doesn't know yet. The docs say the list keeps growing." };
    });
    return { name, status: r?.status, meaning: PRODUCT[r?.status] || null, reasons };
  });

  const all = products.flatMap((p) => p.reasons);
  const worst = ORDER.find((a) => all.some((r) => r.action === a));
  const internal = all.filter((r) => INTERNAL_ONLY.includes(r.code));
  let next;
  if (conv.status === "FINISHED" && products.every((p) => p.status === "FINISHED")) next = "Verified. Every product came back complete, so the user can go ahead.";
  else if (conv.status === "IN_PROGRESS" || conv.status === "CREATED") next = "Nothing to do yet. Wait for the FINISHED or EXPIRED callback instead of polling.";
  else if (conv.status === "EXPIRED") next = "The user never finished. Create a new conversation and send them a fresh link.";
  else if (conv.status === "CANCELED") next = "The user stopped. A reminder with a new link usually brings them back.";
  else if (worst) next = ACTIONS[worst].label + ".";
  else if (products.some((p) => p.status === "PARTIAL")) next = "Some required fields are missing. Check which ones in the user object, then ask only for those.";
  else next = "Check the product statuses below.";

  const userMessage = worst ? END_USER[worst] : conv.status === "EXPIRED" || conv.status === "CANCELED" ? END_USER.user : null;
  return { ok: true, isCallback, trimmed: !!p.trimmed, id: conv.id, lifecycle, products, worst, internal, next, userMessage, notes };
}

// The email a customer success person sends back to the client's developer.
export function clientReply(r, client = "there") {
  if (!r.ok) return `Hi ${client}, could you send the full JSON of the conversation (or the callback body)? I'll tell you exactly what happened.`;
  const lines = [`Hi ${client}, I looked at conversation ${r.id || "you sent"}.`, ""];
  if (r.lifecycle) lines.push(`Status ${r.lifecycle.status}: ${r.lifecycle.text}`);
  for (const p of r.products) {
    lines.push(`${p.name}: ${p.status}${p.meaning ? ` (${p.meaning.label})` : ""}.`);
    for (const x of p.reasons) lines.push(`  - ${x.code}: ${x.text}`);
  }
  lines.push("", `Next step: ${r.next}`);
  if (r.internal.length) lines.push("", `Please keep ${r.internal.map((x) => x.code).join(" and ")} inside your risk team. Our docs ask that it's never shown to the user, so the message below doesn't mention it.`);
  if (r.userMessage) lines.push("", "Suggested message for your user:", `"${r.userMessage}"`);
  lines.push("", `Reference: ${r.worst ? LINKS.errors : LINKS.statuses}`, "", "Happy to jump on a call if it helps.");
  return lines.join("\n");
}
