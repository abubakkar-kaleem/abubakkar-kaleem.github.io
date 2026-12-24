// Points every download button at the newest installer on GitHub Releases.
// Change REPO if the project moves; downloads fall back to the Releases page if the API is unavailable.
const REPO = "abubakkar-kaleem/abubakkar-kaleem.github.io";
const REPO_URL = `https://github.com/${REPO}`;

document.querySelectorAll("[data-issues-link]").forEach((a) => (a.href = `${REPO_URL}/issues`));
document.querySelectorAll("[data-checksum-link]").forEach((a) => (a.href = `${REPO_URL}/releases/latest/download/SHA256SUMS.txt`));

async function loadLatestRelease() {
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return;
    const release = await res.json();
    const installer = (release.assets || []).find((asset) => /setup\.exe$/i.test(asset.name))
      || (release.assets || []).find((asset) => /\.exe$/i.test(asset.name));
    if (!installer) return;

    document.querySelectorAll("[data-download]").forEach((a) => (a.href = installer.browser_download_url));
    const sizeMb = Math.round(installer.size / (1024 * 1024));
    const version = release.tag_name || release.name || "";
    const date = release.published_at
      ? new Date(release.published_at).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })
      : "";
    const parts = [version, `${sizeMb} MB`, date, "Free"].filter(Boolean);
    document.querySelectorAll("[data-release-meta]").forEach((el) => (el.textContent = parts.join(" · ")));
  } catch {
    // Offline or rate-limited: the buttons already point at the Releases page.
  }
}

loadLatestRelease();

// Interactive demo: tabs switch screenshots and auto-advance until the visitor clicks one.
(function demo() {
  const root = document.getElementById("demo");
  if (!root) return;
  const ms = 5000;
  const captions = {
    home: "Your meetings, grouped by day. Ask anything from the bar at the bottom.",
    notes: "Enhanced notes by your own Claude or Codex. Click 🔍 on any bullet to see where it was said.",
    transcript: "A live, local transcript with speakers and timestamps. Your audio never leaves your PC.",
    ask: "Ask across all your meetings and get answers that cite the transcript.",
    todos: "Every \"I'll do that\" collected in one list, with owners and due dates.",
  };
  const tabs = [...root.querySelectorAll(".demo-tab")];
  const shots = [...root.querySelectorAll(".shot")];
  const caption = root.querySelector("[data-caption]");
  root.style.setProperty("--demo-ms", `${ms}ms`);
  let index = 0;
  let timer = null;

  function show(i) {
    index = (i + tabs.length) % tabs.length;
    const name = tabs[index].dataset.shot;
    root.dataset.current = name;
    tabs.forEach((t, j) => {
      t.classList.toggle("active", j === index);
      t.setAttribute("aria-selected", String(j === index));
    });
    shots.forEach((s) => s.classList.toggle("active", s.dataset.shot === name));
    caption.textContent = captions[name] || "";
    // Restart the progress-bar animation.
    const active = tabs[index];
    active.classList.remove("active");
    void active.offsetWidth;
    active.classList.add("active");
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function start() {
    if (reduced) return root.classList.add("paused");
    timer = setInterval(() => show(index + 1), ms);
  }
  tabs.forEach((t, i) =>
    t.addEventListener("click", () => {
      clearInterval(timer);
      root.classList.add("paused");
      show(i);
    }),
  );
  show(0);
  start();
})();
