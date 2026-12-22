const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const base = (process.argv[2] || 'http://127.0.0.1:5193/leetcode/').replace(/\/?$/, '/');
const directory = path.resolve(__dirname, '../../src/data/daily-questions/entries');
const entries = fs.readdirSync(directory).filter(name => name.endsWith('.json')).sort().reverse()
  .map(name => JSON.parse(fs.readFileSync(path.join(directory, name), 'utf8')));

async function checkPrint(page, questions, worked, format) {
  const pdf = await page.pdf({ format, printBackground: true });
  const pages = execFileSync('pdftotext', ['-layout', '-', '-'], { input: pdf, encoding: 'utf8' }).split('\f');
  if (!pages.at(-1).trim()) pages.pop();
  const mode = worked ? 'WORKED TRACE' : 'TRACE SHEET';
  assert.equal(pages.length, questions.length, mode + ' pages on ' + format);
  pages.forEach((text, i) => {
    assert.ok(text.includes(mode) && text.includes('#' + questions[i].id), 'Wrong sheet at ' + i);
    assert.ok(text.includes('What do you return?'), 'Missing last line on ' + i);
    assert.doesNotMatch(text, /Back to question|Print \/ PDF|Animated walkthrough/);
  });
}

async function check(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 820 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(15000);
  if (width > 600) await page.addInitScript(() => localStorage.setItem('theme', 'light'));
  const link = name => page.getByRole('link', { name, exact: true });
  const button = name => page.getByRole('button', { name, exact: true });
  const paper = page.locator('.trace-view .trace-paper');
  const noOverflow = async () => assert.ok(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
    'Page overflow at ' + width + ' ' + page.url(),
  );
  await page.goto(base + '#/daily');
  await link('Trace sheets').click();
  await paper.waitFor();
  assert.equal(await page.locator('#trace-question option').count(), entries.length);
  await page.locator('#trace-question').selectOption({ index: entries.length - 1 });
  await page.locator('.trace-view [data-id="' + entries.at(-1).id + '"]').waitFor();
  await link('← Back to question').click();
  await link('Trace sheet').waitFor();
  assert.equal(await page.locator('.trace-print').count(), 0);

  for (const { id, date } of entries) {
    const url = base + '#/problem/' + id + '?daily=' + date;
    await page.goto(url);
    await link('Trace sheet').click();
    await paper.waitFor();
    assert.equal(page.url(), url + '&view=trace');
    assert.equal(await paper.getAttribute('data-id'), String(id));
    assert.equal(await paper.locator('time').getAttribute('datetime'), date);
    assert.equal(await button('Blank sheet').getAttribute('aria-pressed'), 'true');
    assert.equal(await paper.locator('code').count(), 0);
    assert.ok(await paper.locator('tbody td:empty').count() > 0);
    assert.equal(await page.locator('.trace-print article').count(), 1);
    await noOverflow();
    await button('Worked trace').click();
    assert.equal(await paper.locator('tbody td:empty').count(), 0);
    assert.ok((await paper.locator('code').innerText()).length > 0);
    assert.equal(await page.locator('.trace-print code').textContent(), await paper.locator('code').textContent());
    await noOverflow();
    await button('Blank sheet').click();
    assert.equal(await paper.locator('code').count(), 0);
  }

  if (width > 600) {
    await page.evaluate(() => { window.print = () => { window.printCalled = true; }; });
    await button('Print / PDF').click();
    assert.ok(await page.evaluate(() => window.printCalled));
    await checkPrint(page, [entries.at(-1)], false, 'Letter');
    await page.getByLabel('Sheets to print').selectOption('all');
    for (const worked of [false, true]) {
      if (worked) await button('Worked trace').click();
      for (const format of ['Letter', 'A4']) await checkPrint(page, entries, worked, format);
    }
  }
  await link('Animated walkthrough →').click();
  await page.locator('.run-player').waitFor();
  assert.equal(await page.locator('.trace-print').count(), 0);
  assert.deepEqual(errors, []);
  await page.close();
  console.log(width + 'px verified ' + entries.length + ' daily trace sheets');
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    await check(browser, 320);
    await check(browser, 1280);
  } finally {
    await browser.close();
  }
})();
