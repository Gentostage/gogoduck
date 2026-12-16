const assert = require("node:assert/strict");
const { before, after, test } = require("node:test");
const { resolve } = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");

let browser;
before(async () => {
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
});

async function openPage(t, width, height) {
  const page = await browser.newPage({
    locale: "ru-RU",
    reducedMotion: "reduce",
    viewport: { width, height },
    hasTouch: true,
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  await page.goto(pathToFileURL(resolve(__dirname, "../index.html")).href);
  await page.evaluate(() => document.fonts.ready);
  return page;
}

test("the duck, language and sound settings survive a reload", async (t) => {
  const page = await openPage(t, 1280, 800);
  const scene = page.locator("#scene");
  assert.equal(await scene.getAttribute("data-state"), "ready");
  await page.getByRole("radio", { name: "Классика" }).focus();
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowDown");
  await page.getByRole("button", { name: "Звук" }).press("Space");
  await page.getByRole("button", { name: "EN", exact: true }).click();
  await page.reload();
  const selected = page.getByRole("radio", { checked: true });
  assert.equal(await selected.getAttribute("aria-label"), "Night shift");
  assert.equal(await page.locator("#picker [tabindex='0']").count(), 1);
  assert.equal(
    await page.getByRole("button", { name: "Sound" }).getAttribute("aria-pressed"),
    "false",
  );
  assert.equal(await scene.getAttribute("data-state"), "ready");
});

test("mobile controls fit and starting a run brings the course into view", async (t) => {
  const page = await openPage(t, 320, 568);
  for (const language of ["RU", "EN"]) {
    await page.getByRole("button", { name: language, exact: true }).tap();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
    const top = await page
      .getByRole("radio")
      .evaluateAll((buttons) => buttons.map((button) => button.getBoundingClientRect().top));
    assert.equal(top.length, 5);
    assert.equal(new Set(top).size, 1);
    const copy = await page.locator("#copy").boundingBox();
    assert.ok(copy.x >= 0 && copy.x + copy.width <= 320);
  }
  await page.setViewportSize({ width: 720, height: 360 });
  const canvas = page.locator("#cv");
  await canvas.evaluate((el) => scrollBy(0, el.getBoundingClientRect().bottom - 40));
  await page.locator("#startBtn").tap();
  const field = await canvas.boundingBox();
  assert.ok(field.y >= 0 && field.y + field.height <= 360);
  await page.waitForFunction(() => Number(document.querySelector("#commits").textContent) > 0);
});

test("a collision records the score and retry starts a new run", async (t) => {
  const page = await openPage(t, 1366, 768);
  await page.locator("#startBtn").press("Enter");
  await page.locator("#scene[data-state='over']").waitFor({ timeout: 10000 });
  const [score, best] = await page.locator("#ovSub b").allTextContents();
  assert.ok(Number(score) > 0);
  assert.equal(best, score);
  await page.keyboard.press("Space");
  assert.equal(await page.locator("#scene").getAttribute("data-state"), "play");
  assert.equal(await page.locator("#commits").textContent(), "0");
  await page.reload();
  assert.equal(await page.locator("#best").textContent(), best);
});
