const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const base = (process.argv[2] || 'http://127.0.0.1:5193/leetcode/').replace(/\/?$/, '/');
const directory = path.resolve(__dirname, '../../src/data/daily-questions/entries');
const entries = fs.readdirSync(directory).filter(name => name.endsWith('.json')).sort().reverse()
  .map(name => JSON.parse(fs.readFileSync(path.join(directory, name), 'utf8')));

async function check(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 820 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(15000);
  if (width > 600) await page.addInitScript(() => localStorage.setItem('theme', 'light'));
  const button = name => page.getByRole('button', { name, exact: true });
  const table = page.getByRole('region', { name: 'Trace table', exact: true });
  const noOverflow = async () => assert.ok(
    await table.evaluate(el => el.getBoundingClientRect().right <= innerWidth + 1 &&
      el.scrollWidth <= el.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth + 1),
    'Page overflow at ' + width + ' ' + page.url(),
  );
  for (const { id, date } of entries) {
    const url = base + '#/problem/' + id + '?daily=' + date;
    await page.goto(url);
    await page.locator('time[datetime="' + date + '"]').first().waitFor();
    await table.waitFor();
    await page.locator('.run-player').waitFor();
    assert.ok(await table.evaluate(el =>
      document.querySelector('.run-player').compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING));
    await button('Trace table').click();
    assert.equal(page.url(), url);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'daily-trace');
    const cell = table.getByRole('textbox').first();
    assert.equal(await cell.inputValue(), '');
    await cell.fill('My guess');
    await noOverflow();
    await button('Show worked trace').click();
    assert.equal(await table.getByRole('textbox').count(), 0);
    assert.ok(await table.locator('tbody td').evaluateAll(cells => cells.every(c => c.textContent.trim())));
    assert.ok((await table.locator('code').last().textContent()).startsWith('Return '));
    await noOverflow();
    await button('Back to my table').click();
    assert.equal(await cell.inputValue(), 'My guess');
  }
  await page.goto(base + '#/problem/3872?daily=2026-12-17&view=trace');
  await page.locator('#daily-trace:focus').waitFor();
  await page.locator('.run-player').waitFor();
  assert.ok(await table.evaluate(el => el.getBoundingClientRect().top < 80));
  assert.deepEqual(errors, []);
  await page.close();
  console.log(width + 'px verified ' + entries.length + ' inline trace tables');
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    await Promise.all([check(browser, 320), check(browser, 1280)]);
  } finally {
    await browser.close();
  }
})();
