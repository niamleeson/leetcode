const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const path = require('node:path');
const index = require('../../src/data/most-solved/generated/index.json');
const base = process.argv[2] || 'http://127.0.0.1:5275/leetcode/';
const course = '/algo-practice/top-1000';
const rows = index.problems;
const label = p => '#' + p.id + ' ' + p.title;
const get = id => rows.find(p => p.id === id);
const chapter = p => require(path.join(__dirname, '../../src/data/most-solved/generated/topics', p.skills[0].split('/')[0] + '.json'));
const start = p => course + '/' + p.id + (p.first ? '/' + p.first : '');

async function verify() {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(base + '#/algo-practice');
    await page.getByRole('link', { name: /Search all 1,000 problems/ }).click();
    const items = page.locator('[id^=study-target-]');
    await items.first().waitFor();
    assert.deepEqual(await items.evaluateAll(nodes => nodes.map(n => Number(n.id.slice('study-target-'.length)))), rows.map(p => p.id));
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    const search = page.getByRole('searchbox');
    await search.fill('#2331');
    assert.equal(await items.count(), 1);
    await items.getByRole('link').click();
    const bool = get(2331);
    await page.getByRole('heading', { name: 'Prepare for ' + label(bool), exact: true }).waitFor();
    await page.getByText(chapter(bool).units[2331].answer, { exact: true }).waitFor();
    await page.getByRole('link', { name: 'Solve ' + label(bool) + ' →' }).click();
    await page.getByRole('heading', { name: bool.title, exact: true }).waitFor();
    await page.getByRole('link', { name: 'Open on LeetCode' }).waitFor();
    await page.locator('pre').first().waitFor();
    await page.reload();
    const nav = page.getByRole('navigation', { name: 'Adjacent practice lessons' });
    await nav.getByRole('link', { name: /Preparation for/ }).click();
    assert.equal(new URL(page.url()).hash, '#' + course + '/2331');

    // Follow each newly introduced exercise, the decision and the real solution through normal controls.
    for (const p of [get(1), get(84), get(185)]) {
      const data = chapter(p);
      const unit = data.units[p.id];
      await page.goto(base + '#' + start(p));
      for (const source of unit.fresh) {
        await page.getByRole('heading', { name: data.titles[source], exact: true }).first().waitFor();
        await page.locator('.study-solution').first().waitFor();
        await nav.getByRole('link').last().click();
      }
      await page.getByText(unit.question, { exact: true }).waitFor();
      await page.getByText(unit.answer, { exact: true }).waitFor();
      for (const id of unit.earlier) await page.getByRole('link', { name: label(get(id)), exact: true }).waitFor();
      await nav.getByRole('link').last().click();
      await page.getByRole('heading', { name: p.title, exact: true }).waitFor();
      await page.locator('pre').first().waitFor();
      await nav.getByRole('link').last().click();
      const next = rows[rows.indexOf(p) + 1];
      assert.equal(new URL(page.url()).hash, '#' + (next ? start(next) : course + '?at=' + p.id));
    }
    const final = rows[rows.length - 1];
    await page.goto(base + '#/problem/' + final.id + '?course=top-1000');
    await nav.getByRole('link', { name: 'All lessons →' }).click();
    await items.first().waitFor();
    const skill = get(84).skills[0];
    const wanted = rows.filter(p => p.skills.includes(skill));
    await page.goto(base + '#/algo-practice/lesson-list?steps=problems');
    await page.getByRole('heading', { name: 'Top 1,000 LeetCode study path' }).waitFor();
    await page.goto(base + '#' + course + '?pattern=' + skill);
    await items.first().waitFor();
    assert.deepEqual(await items.evaluateAll(nodes => nodes.map(n => Number(n.id.slice('study-target-'.length)))), wanted.map(p => p.id));
    const p = get(85);
    await page.goto(base + '#' + course + '/85');
    const unit = chapter(p).units[85];
    const review = unit.warmups.find(s => !unit.fresh.includes(s));
    await page.getByRole('link', { name: chapter(p).titles[review], exact: true }).click();
    await page.locator('.study-solution').first().waitFor();
    await page.getByRole('link', { name: '← Preparation for #85', exact: true }).click();
    await page.getByText(unit.question, { exact: true }).waitFor();
    assert.deepEqual(errors, []);
    console.log('Verified 1,000 directory rows in learning order, mobile layout, global search, concept counts, coding lessons, decisions, reviews, canonical solutions and course navigation.');
  } finally {
    await browser.close();
  }
}
verify().catch(error => { console.error(error); process.exitCode = 1; });
