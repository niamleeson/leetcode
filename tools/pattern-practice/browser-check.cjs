const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const directory = require('../../src/data/most-solved/generated/directory.json');
const track = require('../../src/data/most-solved/generated/tracks/iteration.json');
const base = process.argv[2] || 'http://127.0.0.1:5275/leetcode/';
const home = '/algo-practice';
const topic = home + '/topic/iteration';
const url = s => s.problemId ? '/problem/' + s.problemId + '?algo=ranked-iteration' : topic + '/' + s.slug;
const steps = track.chapters.flatMap(ch => ch.steps);
const h = s => '#' + s;

async function check() {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(base + h(home));
    const cards = page.getByRole('list', { name: 'Algorithm practice tracks' }).getByRole('link');
    await cards.first().waitFor();
    assert.deepEqual(await cards.evaluateAll(links => links.map(l => l.hash)), directory.map(t => h(home + '/topic/' + t.slug)));
    assert.equal(directory.reduce((n,t) => n + t.challenges, 0), 1000);
    const math = directory.find(t => t.slug === 'math');
    await page.getByRole('link', { name: new RegExp(math.title) }).click();
    await page.getByRole('heading', { name: math.title, level: 1, exact: true }).waitFor();
    await page.getByLabel('Chapter', { exact: true }).waitFor();
    assert.equal(await page.getByLabel('Chapter', { exact: true }).locator('option').count(), math.chapters);
    await page.goto(base + h(home));
    await page.getByRole('link', { name: /Traversal & Indexing/ }).click();
    const selector = page.getByLabel('Chapter', { exact: true });
    const list = page.getByRole('list', { name: 'Practice problems in learning order' });
    for (const [i, ch] of track.chapters.entries()) {
      await selector.selectOption(String(i + 1));
      await list.getByText(ch.steps[0].title, { exact: true }).waitFor();
      assert.deepEqual(await list.getByRole('link').evaluateAll(links => links.map(l => l.hash)), ch.steps.map(s => h(url(s))));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }
    await selector.selectOption('1');
    await list.getByRole('link').first().click();
    const nav = page.getByRole('navigation', { name: 'Adjacent practice lessons' });
    for (const [i, s] of steps.entries()) {
      await page.getByRole('heading', { level: 1, name: s.title, exact: true }).waitFor();
      assert.equal(new URL(page.url()).hash, h(url(s)));
      const section = page.locator('[data-solution-section="solution"]').first();
      await section.locator('pre').first().waitFor();
      if (s.problemId) {
        await page.getByRole('region', { name: 'Problem description', exact: true }).waitFor();
        await page.getByRole('link', { name: 'Open on LeetCode', exact: true }).waitFor();
      }
      if (i === 0 || s.problemId === 2444) {
        for (const [lang, marker] of [['Python', /def /], ['JavaScript', /function/]]) {
          await section.getByRole('button', { name: lang, exact: true }).click();
          await page.waitForFunction(needle => document.querySelector('[data-solution-section="solution"] pre').textContent.includes(needle), marker.source);
        }
      }
      if (i > 0) assert.equal(await nav.getByRole('link').first().getAttribute('href'), h(url(steps[i - 1])));
      await nav.getByRole('link').last().click();
    }
    await selector.waitFor();
    assert.equal(await selector.inputValue(), String(track.chapters.length));
    await page.reload();
    await selector.waitFor();
    assert.equal(await selector.inputValue(), String(track.chapters.length));
    await page.getByRole('link', { name: /Previous chapter/ }).click();
    await page.waitForURL(u => u.hash === h(topic + '?chapter=8'));
    await list.getByText(track.chapters[7].steps[0].title, { exact: true }).waitFor();
    assert.equal(await selector.inputValue(), '8');
    await page.goto(base + h(topic + '?pattern=indices&lesson=range-concatenation'));
    await page.getByRole('heading', { level: 1, name: 'Concatenation of Array' }).waitFor();
    assert.equal(new URL(page.url()).hash, '#/problem/1929?algo=ranked-iteration');
    await page.goto(base + '#/algo-practice/top-1000/2444');
    await page.getByRole('heading', { level: 1, name: 'Count Subarrays With Fixed Bounds' }).waitFor();
    await page.getByRole('link', { name: '← Traversal & Indexing', exact: true }).click();
    assert.equal(await selector.inputValue(), '9');
    await page.setViewportSize({ width: 1280, height: 850 });
    await page.goto(base + '#/neetcode-algo-practice/stack?chapter=2');
    await page.getByRole('heading', { level: 1, name: 'Stack', exact: true }).waitFor();
    await list.getByText('Turn arrivals into departures', { exact: true }).waitFor();
    assert.equal(await selector.inputValue(), '2');
    await list.getByRole('link').first().click();
    await page.locator('[data-solution-section="solution"] pre').first().waitFor();
    assert.ok(new URL(page.url()).hash.startsWith('#/neetcode-algo-practice/stack/'));
    assert.deepEqual(errors, []);
    console.log('Verified all ranked topic buckets, nine chapter outlines, 61 consecutive lesson/problem pages, language switching, back/next, legacy links and the NeetCode chapter view.');
  } finally {
    await browser.close();
  }
}
check().catch(e => { console.error(e); process.exitCode = 1; });
