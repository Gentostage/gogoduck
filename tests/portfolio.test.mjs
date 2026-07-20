import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
const css = await readFile(new URL("../styles.css", import.meta.url), "utf8");

test("page exposes accessible portfolio navigation", () => {
  assert.match(html, /<nav[^>]+aria-label="Primary navigation"/);
  assert.match(html, /href="#about"/);
  assert.match(html, /href="#work"/);
  assert.match(html, /href="#contact"/);
  assert.match(html, /id="about"/);
  assert.match(html, /id="work"/);
  assert.match(html, /id="contact"/);
});

test("Vigit card contains the agreed compact content", () => {
  assert.match(html, /Featured project\s*·\s*01/);
  assert.match(html, /<h2[^>]*>\s*Vigit\s*<\/h2>/);
  assert.match(
    html,
    /Review AI-agent changes across Git worktrees without leaving Neovim\./,
  );
  assert.match(
    html,
    /href="https:\/\/github\.com\/Gentostage\/vigit"[^>]+target="_blank"[^>]+rel="noreferrer"/,
  );
  assert.doesNotMatch(html, /vigit-one-file\.png/);
});

test("portfolio styles expose responsive and accessible states", () => {
  assert.match(css, /\.site-nav/);
  assert.match(css, /\.project-card/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media \(max-width: 840px\)/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
});
