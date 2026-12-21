const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const base = process.argv[2] || 'http://127.0.0.1:5193/leetcode/';
const examples = [
  ['2026-12-16', 3738, 6, '3 + 3 = 6'],
  ['2026-12-17', 3872, 7, '3 + 1 + 3 = 7'],
];

async function check(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 840 },
    reducedMotion: width === 320 ? 'reduce' : 'no-preference' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.setDefaultTimeout(12000);
  if (width === 1280) await page.addInitScript(() => localStorage.setItem('theme', 'light'));
  try {
    const root = page.locator('.run-player');
    const button = name => root.getByRole('button', { name, exact: true });
    const slider = root.getByRole('slider');
    const img = root.getByRole('img');
    const step = async () => Number(await slider.inputValue());
    const checked = async () => {
      const issues = await root.evaluate(r => {
        const pre = r.querySelector('pre');
        const box = pre.getBoundingClientRect();
        const rows = [...pre.querySelectorAll('[aria-current="step"]')];
        const issues = [];
        if (!rows.length) issues.push('no lines highlighted');
        if (rows.some(el => el.getBoundingClientRect().top < box.top - 2 || el.getBoundingClientRect().bottom > box.bottom + 2)) issues.push('highlight offscreen');
        if (document.documentElement.scrollWidth > innerWidth + 1 || r.scrollWidth > r.clientWidth + 1 ||
            r.querySelector('.run-stage').scrollWidth > r.querySelector('.run-stage').clientWidth + 1) issues.push('overflow');
        return issues;
      });
      assert.deepEqual(issues, [], width + 'px ' + page.url() + ' step ' + await step());
    };
    for (const [date, id, best, formula] of examples) {
      await page.goto(base + '#/problem/' + id + '?daily=' + date);
      await page.getByRole('region', { name: 'Problem description', exact: true }).waitFor();
      await root.waitFor();
      await page.getByRole('button', { name: 'Animated walkthrough', exact: true }).click();
      assert.equal(await step(), 0);
      assert.ok(await button('Previous step').isDisabled());
      await page.keyboard.press('ArrowRight');
      assert.equal(await step(), 1);
      await button('Previous step').click();
      const end = Number(await slider.getAttribute('max'));
      const opening = await img.getAttribute('aria-label');
      let winning = 0;
      for (let i = 0; i <= end; i++) {
        if (i) await button('Next step').click();
        assert.equal(await step(), i);
        await checked();
        if (await root.locator('.run-text strong').textContent() === formula) winning = i;
      }
      assert.ok(winning);
      assert.ok(await button('Next step').isDisabled());
      await button('Previous step').click();
      assert.equal(await root.locator('.run-text strong').textContent(), 'return ' + best);
      await slider.fill(String(winning));
      const edited = await img.getAttribute('aria-label');
      assert.match(edited, /changes from/);
      await button('Python').click();
      assert.equal(await step(), winning);
      await root.locator('pre code.language-python').waitFor();
      assert.equal(await img.getAttribute('aria-label'), edited);
      for (let i = end; i >= 0; i--) {
        await slider.fill(String(i));
        await checked();
      }
      assert.equal(await img.getAttribute('aria-label'), opening);
      await button('JavaScript').click();
      await button('Full screen').click();
      await page.getByRole('dialog').waitFor();
      await button('Next step').click();
      await page.keyboard.press('Escape');
      await page.getByRole('dialog').waitFor({ state: 'hidden' });
      assert.equal(await step(), 1);
      await root.locator('summary').click();
      await root.locator('ol button').nth(winning).click();
      assert.equal(await step(), winning);
      await root.locator('summary').click();
      for (const i of [1, 2, 0]) {
        await root.getByLabel('Walkthrough example').selectOption(String(i));
        assert.equal(await step(), 0);
        await slider.fill(await slider.getAttribute('max'));
        await checked();
      }
      await root.getByLabel('Playback speed').selectOption('2');
      await button('Replay').click();
      assert.equal(await step(), 0);
      await page.waitForFunction(() => document.querySelector('.run-player input').value === '1');
      await button('Pause').click();
      assert.equal(await step(), 1);
      await slider.fill(String(end - 1));
      await button('Play').click();
      await button('Replay').waitFor();
      assert.equal(await step(), end);
      await button('Reset walkthrough').click();
      assert.equal(await step(), 0);
      console.log(width + 'px #' + id + ': ' + (end + 1) + ' frames, both languages, fullscreen, controls and 3 examples passed');
    }
    await page.goto(base + '#/problem/1961?daily=2026-12-19');
    await page.locator('.study-solution').waitFor();
    assert.equal(await root.count(), 0);
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
}

(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  try {
    await Promise.all([320, 390, 1280].map(width => check(browser, width)));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
