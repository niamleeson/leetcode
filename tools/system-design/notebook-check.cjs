const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const base = process.argv[2] || 'http://127.0.0.1:5175/leetcode/';
const reader = base + '#/system-design/notebook';
const root = path.resolve(__dirname, '../../public/system-design');
const save = async (page, name) => {
  if (process.env.NOTEBOOK_CHECK_DIR) await page.screenshot({ path: path.join(process.env.NOTEBOOK_CHECK_DIR, name + '.png') });
};

async function check(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, acceptDownloads: true });
  page.setDefaultTimeout(14000);
  const errors = [];
  page.on('pageerror', err => errors.push(err.message));
  if (width < 768) await page.addInitScript(() => localStorage.setItem('theme', 'light'));
  await page.goto(base + '#/system-design');
  const hub = page.getByRole('navigation', { name: 'System Design sections' });
  await hub.getByRole('link', { name: 'Notebook' }).waitFor();
  await save(page, 'hub-' + width);
  await hub.getByRole('link', { name: 'Notebook' }).click();
  await page.waitForURL(reader);
  const book = page.frameLocator('iframe[title="System design lessons"]');
  const links = book.locator('#contents nav a[data-lesson]');
  await links.first().waitFor();
  assert.equal(await links.count(), 40);
  assert.equal(await book.locator('.arch svg.map').count(), 75);
  assert.equal(await book.locator('#additional [data-topic="uber-continued"]').count(), 2);
  // Check actual body, comparison, diagram and API text in the embedded reader.
  const typography = await book.locator('body').evaluate(body => {
    const family = node => getComputedStyle(node).fontFamily;
    const prose = family(body);
    const code = family(body.querySelector('pre.code'));
    const mismatches = [];
    const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const el = node.parentElement;
      if (!node.data.trim() || el.closest('script,style')) continue;
      const isCode = el.closest('code, pre.code, pre.api') && !el.closest('.annotation');
      if (family(el) !== (isCode ? code : prose)) mismatches.push(node.data.slice(0, 40));
    }
    const examples = ['CAP theorem', 'Fail closed', '10M auctions per week', '5,500 tokens left'];
    const inCode = [...body.querySelectorAll('pre,code')].some(el => examples.some(text => el.textContent.includes(text)));
    return { prose, code, mismatches, inCode };
  });
  assert.match(typography.prose, /sans-serif$/);
  assert.match(typography.code, /monospace$/);
  assert.equal(typography.inCode, false);
  assert.deepEqual(typography.mismatches, []);
  await save(page, 'contents-' + width);
  const fits = () => [document.documentElement.scrollWidth <= innerWidth, document.body.scrollWidth <= innerWidth];
  assert.deepEqual(await page.evaluate(fits), [true, true]);
  assert.deepEqual(await book.locator('body').evaluate(fits), [true, true]);
  const chapters = await links.evaluateAll(items => items.map(a => a.dataset.lesson));
  assert.equal(new Set(chapters).size, chapters.length);
  for (const id of chapters) {
    await book.locator('nav a[data-lesson="' + id + '"]').click();
    await page.waitForURL(reader + '?lesson=' + id);
    const heading = book.locator('#' + id);
    await book.locator('#' + id + ':focus').waitFor({ state: 'attached' });
    const y = await heading.evaluate(e => e.getBoundingClientRect().top);
    assert.ok(y >= -1 && y <= 110, id + ' offset ' + y);
    if (id === 'uber-continued') await save(page, 'uber-' + width);
    await heading.locator('.up').click();
    await page.waitForURL(reader);
    await book.locator('#contents:focus').waitFor({ state: 'attached' });
    assert.ok(await book.locator('html').evaluate(e => e.scrollTop < 2), 'Return from ' + id);
  }
  await book.locator('nav a[data-lesson="note-59"]').click();
  await page.waitForURL(reader + '?lesson=note-59');
  await page.reload();
  await book.locator('nav a[data-lesson]').first().waitFor();
  await book.locator('#note-59:focus').waitFor({ state: 'attached' });
  assert.ok(await book.locator('#note-59').evaluate(e => Math.abs(e.getBoundingClientRect().top) < 100));
  await book.locator('[data-fig="p59-21"]').click();
  await book.locator('#viewer[open] .plus').click();
  await book.locator('#viewer .original').click();
  assert.match(await book.locator('#viewer pre').textContent(), /workers/);
  await book.locator('#viewer .x').click();
  await page.getByRole('link', { name: 'Contents', exact: true }).click();
  await page.waitForURL(reader);
  await book.locator('#contents:focus').waitFor({ state: 'attached' });
  await page.goBack();
  await page.waitForURL(reader + '?lesson=note-59');
  await book.locator('#note-59:focus').waitFor({ state: 'attached' });
  assert.ok(await book.locator('#note-59').evaluate(e => Math.abs(e.getBoundingClientRect().top) < 100));
  await page.goForward();
  await page.waitForURL(reader);
  await book.locator('#contents:focus').waitFor({ state: 'attached' });
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('link', { name: 'Download notebook PDF' }).click(),
  ]);
  assert.ok(fs.readFileSync(await download.path()).equals(fs.readFileSync(path.join(root, 'notebook.pdf'))));
  await page.getByRole('navigation', { name: 'Notebook navigation' }).getByRole('link', { name: 'System Design', exact: true }).click();
  await hub.getByRole('link', { name: /Practice reference/ }).click();
  await page.waitForURL(base + '#/system-design?view=practice');
  assert.deepEqual(errors, []);
  await page.close();
  console.log(width, 'consistent typography, 40 notebook links, back/forward navigation, 75 diagrams and PDF passed');
}
(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  try { for (const width of [1280, 390]) await check(browser, width); }
  finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
