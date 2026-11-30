const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const data = path.resolve(__dirname, '../../src/data');
const read = file => JSON.parse(fs.readFileSync(file));
const dir = path.join(data, 'pattern-practice/generated');
const index = read(path.join(dir, 'index.json'));
const base = process.argv[2] || 'http://127.0.0.1:5275/leetcode/';
const home = base + '#/algo-practice/topic';
const route = (topic, pattern, source) => home + '/' + topic + '?pattern=' + pattern + '&lesson=' + source;
const topics = index.topics.map(t => read(path.join(dir, 'topics', t.slug + '.json')));

function sourceDoc(source) {
  for (const group of ['pattern-practice', 'algo-practice']) {
    const file = path.join(data, group, 'lessons', source + '.json');
    if (fs.existsSync(file)) return read(file);
  }
  throw Error('Unknown lesson ' + source);
}

async function verifyLessonList(page) {
  await page.getByRole('link', { name: /View the complete pattern and lesson list/ }).click();
  const toggle = page.getByRole('checkbox', { name: 'Show every warm-up' });
  await toggle.waitFor();
  assert.equal(await toggle.isChecked(), true);
  const tables = page.getByRole('table');
  assert.deepEqual(await tables.evaluateAll(nodes => nodes.map(t => document.getElementById(t.getAttribute('aria-labelledby')).textContent)), topics.map(t => t.title));
  for (const expanded of [true, false]) {
    if (!expanded) {
      await toggle.click();
      await page.waitForURL(url => url.hash.endsWith('/lesson-list?steps=problems'));
      await page.waitForFunction(() => !document.querySelector('main input[type=checkbox]').checked);
      await page.reload();
      await toggle.waitFor();
      assert.equal(await toggle.isChecked(), false);
    }
    const expected = topics.flatMap(t => t.patterns.map(p => {
      const real = p.lessons.filter(l => l.problemId);
      return {
        title: p.title, pattern: new URL(home + '/' + t.slug + '?pattern=' + p.slug).hash,
        warmups: String(p.lessons.length - real.length), real: String(new Set(real.map(l => l.problemId)).size),
        lessons: p.lessons.flatMap((l, i) => expanded || l.problemId ? [[i + 1, new URL(route(t.slug, p.slug, l.source)).hash,
          (l.problemId ? '#' + l.problemId + ' ' : '') + l.title]] : []),
      };
    }));
    const actual = await page.locator('main tbody tr').evaluateAll(rows => rows.map(row => {
      const first = row.cells[0].querySelector('a');
      return {
        title: first.textContent, pattern: first.hash,
        warmups: row.cells[1].textContent, real: row.cells[2].textContent,
        lessons: [...row.querySelectorAll('li a')].map(a => [a.parentElement.value, a.hash, a.textContent]),
      };
    }));
    assert.deepEqual(actual, expected);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  const lastTopic = topics[topics.length - 1];
  await page.getByRole('combobox', { name: 'Jump to topic' }).selectOption('list-' + lastTopic.slug);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'list-' + lastTopic.slug);
  await page.getByRole('link', { name: '← Algo Practice', exact: true }).click();
}

async function verifyIndex(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: 850 } });
  await page.goto(base + '#/algo-practice');
  await page.getByRole('heading', { level: 1, name: 'Algo Practice', exact: true }).waitFor();
  for (const text of ['How the counts work', 'Download the full lesson list', 'Choose a topic to see its most frequent patterns']) {
    assert.equal(await page.getByText(text, { exact: false }).count(), 0);
  }
  const directory = page.getByRole('list', { name: 'Pattern topics' });
  await directory.waitFor();
  assert.equal(await directory.getByRole('link').count(), topics.length);
  await verifyLessonList(page);
  assert.equal(await page.getByText(/LeetCode problems · \d+ patterns · \d+ distinct practice lessons/).count(), 0);
  await page.getByRole('button', { name: 'Open menu' }).click();
  const menu = page.getByRole('navigation', { name: 'Main navigation' });
  await menu.getByRole('link', { name: 'NeetCode Algo Practice', exact: true }).click();
  await page.getByRole('heading', { name: 'NeetCode Algo Practice', exact: true }).waitFor();
  const courses = page.getByRole('list', { name: 'Algorithm practice tracks' });
  assert.equal(await courses.getByRole('link').count(), 14);
  await courses.getByRole('link', { name: /^Dynamic Programming/ }).click();
  await page.getByRole('combobox', { name: 'Chapter' }).waitFor();
  assert.equal(new URL(page.url()).hash, '#/neetcode-algo-practice/dynamic-programming');
  await page.goto(base + '#/algo-practice/stack?chapter=2');
  await page.waitForURL(u => u.hash === '#/neetcode-algo-practice/stack?chapter=2');
  await page.goto(base + '#/algo-practice/patterns');
  await directory.waitFor();
  const oldTopic = topics.find(t => t.slug === 'two-pointers');
  const oldPattern = oldTopic.patterns.find(p => p.slug === 'walk-inward-from-both-ends');
  const original = oldPattern.lessons.find(l => l.source === 'two-pointers--swap-the-two-ends');
  const query = '?pattern=' + oldPattern.slug + '&lesson=' + original.source;
  await page.goto(base + '#/algo-practice/patterns/two-pointers' + query);
  await page.getByRole('heading', { level: 1, name: original.title, exact: true }).waitFor();
  assert.equal(new URL(page.url()).hash, '#/algo-practice/topic/two-pointers' + query);
  for (const topic of topics) {
    await page.goto(home + '/' + topic.slug);
    const list = page.getByRole('list', { name: 'Patterns ranked by frequency' });
    await list.waitFor();
    const links = await list.locator('ol a').evaluateAll(nodes => nodes.map(node => node.hash));
    const expected = topic.patterns.flatMap(p => p.lessons.map(l => new URL(route(topic.slug, p.slug, l.source)).hash));
    assert.deepEqual(links, expected, topic.title);
    assert.equal(await list.locator('a[href^="#/problem/"]').count(), 0);
    await page.getByRole('link', { name: 'Catalog references', exact: true }).click();
    const first = page.locator('main details').first();
    await first.locator('summary').click();
    const id = topic.patterns[0].matches[0][0];
    await first.locator('a[href="#/problem/' + id + '"]').waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), topic.title + ' overflows');
  }
  await page.close();
  console.log(width + 'px: topical ranks, all lesson links and optional evidence verified.');
}

async function verifyCourseNavigation(browser) {
  const page = await browser.newPage({ viewport: { width: 390, height: 850 } });
  let sequences = 0;
  let applications = 0;
  for (const topic of topics) for (const pattern of topic.patterns) {
    if (!pattern.lessons.some(l => l.problemId)) continue;
    const topicUrl = home + '/' + topic.slug + '?pattern=' + pattern.slug;
    await page.goto(topicUrl);
    const card = page.locator('#practice-' + pattern.slug);
    await card.locator('ol a').first().click();
    for (const [i, lesson] of pattern.lessons.entries()) {
      await page.getByRole('heading', { level: 1, name: lesson.title, exact: true }).waitFor();
      const navigation = page.getByRole('navigation', { name: 'Adjacent practice lessons' });
      if (lesson.problemId) {
        await page.getByRole('region', { name: 'Problem description' }).waitFor();
        assert.equal(await page.getByRole('region', { name: 'Problem description' }).count(), 1);
        if (i > 0) {
          await navigation.getByRole('link').first().click();
          await page.getByRole('heading', { level: 1, name: pattern.lessons[i - 1].title, exact: true }).waitFor();
          await navigation.getByRole('link').last().click();
          await page.getByRole('heading', { level: 1, name: lesson.title, exact: true }).waitFor();
        }
        applications++;
      }
      await navigation.getByRole('link').last().click();
    }
    await card.waitFor();
    assert.equal(new URL(page.url()).hash, new URL(topicUrl).hash);
    sequences++;
  }
  await page.close();
  console.log(sequences + ' full sequences navigated in order, including previous/next on ' + applications + ' real problems.');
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
  for (const topic of topics) for (const p of topic.patterns) {
    p.lessons.forEach((l, i) => { if (l.problemId) tasks.set(l.source, { topic, p, i, l }); });
  }
  const queue = [...tasks.values()];
  const results = await Promise.allSettled(Array.from({ length: process.argv.includes('--serial') ? 1 : 4 }, async () => {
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
        if (l.problemId) {
          await page.getByRole('link', { name: 'LeetCode #' + l.problemId + ' · Open problem page' }).waitFor();
          await page.getByRole('region', { name: 'Problem description' }).waitFor();
        }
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
        const previous = p.lessons[i - 1];
        if (previous) assert.equal(await nav.getByRole('link').first().getAttribute('href'),
          new URL(route(topic.slug, p.slug, previous.source)).hash);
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
    await verifyCourseNavigation(browser);
    await verifyLessons(browser, process.argv.includes('--sample'));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
