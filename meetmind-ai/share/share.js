import { decodeShare, shareToText } from "./codec.js";

const $ = (id) => document.getElementById(id);
const el = (tag, content, cls) => {
  const e = document.createElement(tag);
  if (content) e.textContent = content; // always text, never HTML
  if (cls) e.className = cls;
  return e;
};
let current = null;

async function show() {
  current = await decodeShare(location.hash);
  $("notes").hidden = !current;
  $("status").hidden = Boolean(current);
  if (!current) {
    $("status").textContent = location.hash
      ? "This link is incomplete or damaged. Ask the sender to copy it again."
      : "There are no notes in this link.";
    return;
  }
  const n = current;
  document.title = `${n.title} – MeetMind AI`;
  $("title").textContent = n.title;
  $("meta").textContent = [n.date, n.by && `Shared by ${n.by}`].filter(Boolean).join(" · ");
  $("you").hidden = !n.by;
  $("you").textContent = n.by ? `“You” in these notes means ${n.by}.` : "";
  $("sections").replaceChildren(
    ...n.sections.map((s) => {
      const sec = el("section");
      const h = el("h2", s.heading);
      if (s.owner) h.append(el("span", ` · ${s.owner}`, "muted"));
      const ul = el("ul");
      for (const b of s.bullets) {
        const li = el("li", b.text);
        if (b.children.length) {
          const kids = el("ul");
          kids.append(...b.children.map((c) => el("li", c)));
          li.append(kids);
        }
        ul.append(li);
      }
      sec.append(h, ul);
      return sec;
    }),
  );
  $("transcript").hidden = !n.transcript.length;
  $("lines").replaceChildren(
    ...n.transcript.map((l) => {
      const p = el("p");
      if (l.speaker) p.append(el("strong", `${l.speaker}: `));
      p.append(l.text);
      return p;
    }),
  );
}

async function copy(value, done) {
  try {
    await navigator.clipboard.writeText(value);
    $("copied").textContent = done;
    return true;
  } catch {
    $("copied").textContent = "Your browser blocked copying. Select the notes and copy them yourself.";
    return false;
  }
}

$("copy").addEventListener("click", () => current && copy(shareToText(current), "Copied."));
for (const b of document.querySelectorAll("[data-open]")) {
  b.addEventListener("click", async () => {
    if (!current) return;
    const prompt = `Answer my questions using only the meeting notes below. If the answer isn't in them, say so.\n\n<meeting_notes>\n${shareToText(current)}\n</meeting_notes>\n\nMy question: `;
    if (await copy(prompt, "Copied. Paste it in the new tab and add your question.")) {
      window.open(b.dataset.open, "_blank", "noopener,noreferrer");
    }
  });
}
addEventListener("hashchange", show);
show();
