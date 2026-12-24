// Reads a MeetMind share link. The notes are inside the link itself, after "#": browsers never send that part to
// a server. Written by apps/desktop/src/lib/share.ts; keep both in step (tested together in share.test.ts).
//
// Fragment: "1." + base64url(deflate-raw(JSON)). JSON:
//   { t: title, d: date text, by: name | "", s: [[heading, owner | "", [[bullet, [child, ...]], ...]], ...],
//     x?: [[speaker, text], ...] }                                              x = transcript (optional)
const MAX_BYTES = 2_000_000;

const text = (v, max = 5000) => (typeof v === "string" ? v.slice(0, max) : "");
const list = (v, max) => (Array.isArray(v) ? v.slice(0, max) : []);

async function inflate(bytes) {
  const reader = new Response(bytes).body.pipeThrough(new DecompressionStream("deflate-raw")).getReader();
  const parts = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.length;
    if (size > MAX_BYTES) {
      await reader.cancel();
      throw new Error("too large");
    }
    parts.push(value);
  }
  const out = new Uint8Array(size);
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return new TextDecoder().decode(out);
}

/** The shared notes, or null when the link is damaged. Everything returned is plain text and never HTML. */
export async function decodeShare(hash) {
  try {
    const m = /^#?1\.([A-Za-z0-9_-]+)$/.exec(decodeURIComponent(hash.trim()));
    if (!m) return null;
    const bin = atob(m[1].replace(/-/g, "+").replace(/_/g, "/"));
    const raw = JSON.parse(await inflate(Uint8Array.from(bin, (c) => c.charCodeAt(0))));
    const sections = list(raw.s, 50)
      .map((s) => ({
        heading: text(s[0], 300),
        owner: text(s[1], 200),
        bullets: list(s[2], 100)
          .map((b) => ({ text: text(b[0]), children: list(b[1], 50).map((c) => text(c)).filter(Boolean) }))
          .filter((b) => b.text),
      }))
      .filter((s) => s.bullets.length);
    if (!sections.length) return null;
    return {
      title: text(raw.t, 300) || "Meeting notes",
      date: text(raw.d, 100),
      by: text(raw.by, 100),
      sections,
      transcript: list(raw.x, 20000).map((l) => ({ speaker: text(l[0], 200), text: text(l[1]) })).filter((l) => l.text),
    };
  } catch {
    return null;
  }
}

/** Plain text for copying or for an AI chat. */
export function shareToText(n) {
  const out = [n.title, [n.date, n.by && `Shared by ${n.by}`].filter(Boolean).join(" · "), ""];
  for (const s of n.sections) {
    out.push(s.owner ? `${s.heading} (${s.owner})` : s.heading);
    for (const b of s.bullets) out.push(`- ${b.text}`, ...b.children.map((c) => `  - ${c}`));
    out.push("");
  }
  if (n.transcript.length) out.push("Transcript", ...n.transcript.map((l) => (l.speaker ? `${l.speaker}: ${l.text}` : l.text)));
  return out.join("\n").trim();
}
