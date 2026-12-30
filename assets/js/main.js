// The only list of pages.
const TITLES = [
  "System Architecture",
  "Installation and Setup",
  "Music Collection",
  "Model Context Protocol",
  "MCP Server",
  "MCP Client",
  "Audio Basics",
  "Whisper",
  "MuQ-MuLan",
  "CLAP",
  "CLAP2",
  "AudioSet Tagger",
  "SongFormer",
  "HT Demucs",
  "Beat This!",
  "BTC Chords",
  "torchcrepe",
  "MiniLM",
  "Indexing",
  "Tools: Play and Browse",
  "Tools: Lyrics",
  "Tools: Structure",
  "Tools: Sound and Mood",
  "Tools: Instruments and Stems",
  "Tools: Voice",
  "Tools: Rhythm and Harmony",
  "Tools: Song Overview",
  "Ollama and Qwen",
  "Agent",
  "Gradio Interface",
  "Troubleshooting and Limitations",
  "References, Licences and Credits"
];
// Add a topic number and its file here once the page has been written.
const WRITTEN = { 1: "01_system_architecture.html", 2: "02_installation_setup.html" };
const PAGES = TITLES.map((title, i) => ({ title, file: WRITTEN[i + 1], ready: i + 1 in WRITTEN }));

const current = document.body.dataset.page;
const index = PAGES.findIndex(p => p.file === current);

function item(page, label) {
  const el = document.createElement(page && page.ready ? "a" : "span");
  if (page && page.ready) el.href = page.file; else el.className = "inactive";
  el.textContent = label;
  return el;
}

const crumb = document.querySelector(".breadcrumb");
if (crumb && index >= 0) crumb.textContent = "Ask Your Music / " + PAGES[index].title;

const nav = document.querySelector(".chapter-nav");
if (nav && index >= 0) {
  const prev = PAGES[index - 1], next = PAGES[index + 1];
  nav.append(
    item(prev, prev ? "Previous: " + prev.title : ""),
    item(next, next ? "Next: " + next.title + (next.ready ? "" : " (coming soon)") : "")
  );
}
