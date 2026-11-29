const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const data = path.resolve(__dirname, '../../src/data');
const read = file => JSON.parse(fs.readFileSync(file));
const dir = path.join(data, 'pattern-practice/generated');
const index = read(path.join(dir, 'index.json'));
const base = process.argv[2] || 'http://127.0.0.1:5275/leetcode/';
const home = base + '#/algo-practice/patterns';
const route = (topic, pattern, source) => home + '/' + topic + '?pattern=' + pattern + '&lesson=' + source;
const topics = index.topics.map(t => read(path.join(dir, 'topics', t.slug + '.json')));

function sourceDoc(source) {
  for (const group of ['pattern-practice', 'algo-practice']) {
    const file = path.join(data, group, 'lessons', source + '.json');
    if (fs.existsSync(file)) return read(file);
  }
  throw Error('Unknown lesson ' + source);
}

async function verifyIndex(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 850 } });
  await page.goto(base + '#/algo-practice');
  await page.getByRole('link', { name: /Patterns by topic/ }).click();
  const directory = page.getByRole('list', { name: 'Pattern topics' });
  await directory.waitFor();
  assert.equal(await directory.getByRole('link').count(), topics.length);
  for (const topic of topics) {
    await page.goto(home + '/' + topic.slug);
    const list = page.getByRole('list', { name: 'Patterns ranked by frequency' });
    await list.waitFor();
    const links = await list.locator('ol a').evaluateAll(nodes => nodes.map(node => node.hash));
    const expected = topic.patterns.flatMap(p => p.lessons.map(l => new URL(route(topic.slug, p.slug, l.source)).hash));
    assert.deepEqual(links, expected, topic.title);
    const first = list.locator(':scope > li').first();
    await first.locator('summary').click();
    const id = topic.patterns[0].matches[0][0];
    await first.locator('a[href="#/problem/' + id + '"]').waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), topic.title + ' overflows');
  }
  await page.close();
  console.log(width + 'px: topical ranks, all lesson links and optional evidence verified.');
}

async function verifyLessons(browser, sample) {
  const tasks = new Map();
  for (const topic of topics) {
    const paths = sample ? topic.patterns.slice(0, 1) : topic.patterns;
    for (const p of paths) for (const [i, l] of p.lessons.entries()) {
      if (!tasks.has(l.source)) tasks.set(l.source, { topic, p, i, l });
      if (sample) break;
    }
  }
  const queue = [...tasks.values()];
  const results = await Promise.allSettled(Array.from({ length: 4 }, async () => {
    const page = await browser.newPage();
    page.setDefaultTimeout(16000);
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    for (let task; (task = queue.shift());) {
      const { topic, p, i, l } = task;
      const url = route(topic.slug, p.slug, l.source);
      try {
        await page.goto(url);
        await page.getByRole('heading', { level: 1, name: l.title, exact: true }).waitFor();
        const solution = sourceDoc(l.source).solutions[0];
        const template = page.locator('.problem-solution-template').first();
        for (const section of ['intuition','approach','hints','pseudocode','explanation','complexity']) {
          await template.locator('[data-solution-section="' + section + '"]').waitFor();
        }
        for (const [lang, name] of [['javascript', 'JavaScript'], ['python', 'Python']]) {
          await template.getByRole('button', { name, exact: true }).click();
          const code = template.locator('.code-block code.language-' + lang).first();
          assert.equal(await code.textContent(), lang === 'python' ? solution.pythonCode : solution.code);
          await template.getByRole('heading', { name: 'Step-by-Step Walkthrough', exact: true }).waitFor();
        }
        const nav = page.getByRole('navigation', { name: 'Adjacent practice lessons' });
        const next = p.lessons[i + 1];
        const nextUrl = next ? route(topic.slug, p.slug, next.source) : home + '/' + topic.slug + '?pattern=' + p.slug;
        assert.equal(await nav.getByRole('link').last().getAttribute('href'), new URL(nextUrl).hash);
        assert.deepEqual(errors, []);
      } catch (error) { throw Error(url + '\n' + error.message, { cause: error }); }
    }
    await page.close();
  }));
  for (const r of results) if (r.status === 'rejected') throw r.reason;
  console.log(tasks.size + ' distinct lessons verified in JavaScript and Python.');
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', headless: true });
  try {
    await verifyIndex(browser, 390);
    await verifyIndex(browser, 1280);
    await verifyLessons(browser, process.argv.includes('--sample'));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
