// The only list of pages. Set ready: true when a page has been written.
const PAGES = [
  { file: "01_system_architecture.html", title: "System Architecture", ready: true },
  { file: "02_mcp.html", title: "Model Context Protocol", ready: false }
];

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
