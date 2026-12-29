import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { Script } from "node:vm";
import test from "node:test";

const read = (file) => readFile(new URL("../" + file, import.meta.url), "utf8");
const html = await read("index.html");
const css = await read("styles.css");
const js = await read("script.js");

test("the page loads local assets without a build step", async () => {
  assert.match(html, /<link\b[^>]*rel="stylesheet"[^>]*href="styles\.css"/);
  const scripts = [...html.matchAll(/<script\b[^>]*src="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(scripts, ["scenery.js", "script.js"]);
  for (const file of scripts) new Script(await read(file), { filename: file });

  const fonts = [...css.matchAll(/url\("([^"]+\.woff2)"\)/g)];
  assert.ok(fonts.length > 0);
  for (const [, file] of fonts) {
    const data = await readFile(new URL("../" + file, import.meta.url));
    assert.equal(data.toString("ascii", 0, 4), "wOF2", file);
  }
});

test("navigation targets exist exactly once", () => {
  assert.match(html, /<nav[^>]+aria-label="Primary navigation"/);
  for (const id of ["top", "about", "work", "contact"]) {
    assert.ok(html.includes('href="#' + id + '"'), id);
    assert.equal(html.split('id="' + id + '"').length - 1, 1, id);
  }
});

test("project and profile links open safely", () => {
  const links = html.match(/<a\b[^>]*href="https:[^>]+>/g);
  for (const url of [
    "https://sentio.ink/",
    "https://github.com/Gentostage/vigit",
    "https://gentostage.github.io/noteai/",
    "https://github.com/Gentostage",
    "https://t.me/sweybwery",
  ]) {
    assert.ok(
      links.some((link) => link.includes('href="' + url + '"')),
      url,
    );
  }
  for (const link of links) {
    assert.match(link, /target="_blank"/);
    assert.match(link, /rel="noreferrer"/);
  }
  assert.match(html, /<h3>\s*Sentio\s*<\/h3>/);
  assert.match(html, /<h3>\s*Vigit\s*<\/h3>/);
  assert.match(html, /<h3>\s*NoteAI\s*<\/h3>/);
  assert.match(html, /Review AI-agent changes across Git worktrees without leaving Neovim\./);
});

test("each language covers the page, controls and game messages", () => {
  const keys = new Set(
    [...html.matchAll(/data-i18n(?:-aria)?="(\w+)"/g), ...js.matchAll(/GG\.t\("(\w+)"\)/g)].map(
      (match) => match[1],
    ),
  );
  for (const lang of ["en", "ru"]) {
    const dictionary = js.match(new RegExp("\\b" + lang + ":\\s*\\{([^}]*)\\}"))[1];
    const translated = new Set(
      [...dictionary.matchAll(/(\w+):\s*"[^"]+"/g)].map((match) => match[1]),
    );
    for (const key of keys) {
      assert.ok(translated.has(key), lang + " is missing " + key);
    }
  }
});

test("the initial game screen exposes a picker and an explicit start button", () => {
  assert.match(html, /id="scene"[^>]+data-state="ready"/);
  assert.match(html, /id="picker"[^>]+role="radiogroup"/);
  assert.match(html, /<button\b[^>]+id="startBtn"/);
  assert.match(html, /<button\b[^>]+id="sound"[^>]+aria-pressed=/);
});

test("styles cover focus, mobile and reduced motion", () => {
  assert.match(css, /:focus-visible/);
  assert.match(css, /@media \(max-width:\s*560px\)/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});
