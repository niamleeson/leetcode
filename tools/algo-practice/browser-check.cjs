const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const root = path.resolve(__dirname, '../..');
const data = path.join(root, 'src/data/algo-practice');
const base = (process.argv[2] || 'http://127.0.0.1:5216/leetcode/').replace(/\/?$/, '/');
const trackSlug = 'dynamic-programming';
const trackPath = '#/algo-practice/' + trackSlug;
const tracks = JSON.parse(fs.readFileSync(path.join(data, 'directory.json'), 'utf8'));
const { chapters } = JSON.parse(fs.readFileSync(path.join(data, 'tracks', trackSlug + '.json'), 'utf8'));
const steps = chapters.flatMap(chapter => chapter.steps);
const requiredSections = ['intuition', 'approach', 'hints', 'solution', 'pseudocode', 'explanation', 'complexity'];
const solutionCode = '[data-solution-section="solution"] > .copyable-block';
const href = step => trackPath + '/' + step.slug;
const heading = (page, title) => page.getByRole('heading', { name: title, level: 1, exact: true });
const list = page => page.getByRole('list', { name: 'Practice problems in learning order' });

async function waitForLesson(page, step) {
  await heading(page, step.title).waitFor();
  await page.locator(solutionCode).first().waitFor();
}

async function openLesson(page, step) {
  await page.goto(base + href(step));
  await waitForLesson(page, step);
}

async function allChapterLinks(page) {
  const select = page.getByRole('combobox', { name: 'Chapter' });
  const actual = [];
  for (const [index, chapter] of chapters.entries()) {
    await select.selectOption(String(index + 1));
    const first = chapter.steps[0];
    await list(page).locator('a').filter({ hasText: first.title }).first().waitFor();
    const chapterHrefs = await list(page).getByRole('link').evaluateAll(links => links.map(el => el.getAttribute('href')));
    assert.deepEqual(chapterHrefs, chapter.steps.map(href), chapter.title);
    actual.push(...chapterHrefs);
  }
  assert.equal(new Set(actual).size, 268);
}

async function checkCopies(page, step, expectedLanguage) {
  await openLesson(page, step);
  const variant = page.locator('.problem-solution-template').first();
  const fields = await variant.locator('[data-solution-section]').evaluateAll(nodes => nodes.map(node => node.dataset.solutionSection));
  assert.deepEqual(fields, requiredSections, step.slug);
  const toggles = variant.getByRole('group', { name: 'Implementation language' });
  assert.deepEqual(await toggles.getByRole('button').allTextContents(), ['JavaScript', 'Python']);
  assert.equal(await toggles.getByRole('button', { name: expectedLanguage, exact: true }).getAttribute('aria-pressed'), 'true');
  const doc = JSON.parse(fs.readFileSync(path.join(data, 'lessons', step.source + '.json'), 'utf8'));
  const solution = doc.solutions[0];
  for (const [label, lang] of [['JavaScript', 'javascript'], ['Python', 'python']]) {
    await toggles.getByRole('button', { name: label, exact: true }).click();
    const blocks = [
      [variant.locator(solutionCode), lang === 'python' ? solution.pythonCode : solution.code],
      [variant.locator('[data-solution-section="pseudocode"] .copyable-block'), solution.englishPseudocode[lang]],
      [variant.getByRole('region', { name: /walkthrough$/i }).locator('.copyable-block'), lang === 'python' ? solution.pythonWalkthrough : solution.walkthrough],
    ];
    for (const [block, expected] of blocks) {
      assert.ok(expected?.trim(), step.slug + ': expected copyable content');
      await block.getByRole('button', { name: 'Copy code', exact: true }).click();
      await page.waitForFunction(text => navigator.clipboard.readText().then(value => value === text), expected);
    }
  }
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), step.slug + ': horizontal overflow');
}

async function run() {
  assert.equal(steps.length, 268);
  const diagnostics = [];
  const browser = await chromium.launch({ channel: 'chrome', headless: true, args: ['--disable-gpu'] });
  try {
    for (const width of [1280, 390]) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        ...(width < 600 && { isMobile: true, hasTouch: true }),
      });
      await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(base).origin });
      const page = await context.newPage();
      page.on('pageerror', err => diagnostics.push(err.message));
      page.on('response', response => {
        if (response.url().startsWith(base) && response.status() >= 400) {
          diagnostics.push(response.status() + ' ' + response.url());
        }
      });
      await page.goto(base + '#/algo-practice');
      await heading(page, 'Algo Practice').waitFor();
      const hub = page.getByRole('list', { name: 'Algorithm practice tracks' });
      assert.deepEqual(await hub.getByRole('link').evaluateAll(links => links.map(el => el.getAttribute('href'))),
        tracks.map(track => '#/algo-practice/' + track.slug));
      await hub.getByRole('link', { name: /Dynamic Programming/i }).click();
      const select = page.getByRole('combobox', { name: 'Chapter' });
      await select.waitFor();
      assert.equal(await select.locator('option').count(), chapters.length);
      await allChapterLinks(page);
      await page.goto(base + '#/dp-practice');
      await page.waitForURL(url => url.hash === trackPath);
      await select.waitFor();
      assert.equal(await select.inputValue(), '1');
      const lastFirstChapter = chapters[0].steps.at(-1);
      await list(page).getByRole('link').last().click();
      await waitForLesson(page, lastFirstChapter);
      const nav = page.getByRole('navigation', { name: 'Adjacent practice lessons' });
      await nav.getByRole('link').last().click();
      await waitForLesson(page, chapters[1].steps[0]);
      assert.equal(new URL(page.url()).hash, href(chapters[1].steps[0]));
      await nav.getByRole('link').first().click();
      await waitForLesson(page, lastFirstChapter);
      const selected = ['1', '53', '103', '211', 'E1', 'E56'].map(number => steps.find(step => step.number === number));
      for (const [i, step] of selected.entries()) {
        await checkCopies(page, step, i ? 'Python' : 'JavaScript');
      }
      for (const legacy of steps.filter(step => step.legacy)) {
        await page.goto(base + '#/dp-practice/' + legacy.legacy);
        await waitForLesson(page, legacy);
        assert.equal(new URL(page.url()).hash, href(legacy));
        const toggles = page.getByRole('group', { name: 'Implementation language' });
        assert.equal(await toggles.first().getByRole('button', { name: 'Python', exact: true }).getAttribute('aria-pressed'), 'true');
        if (['house-robber', 'sale-i', 'sale-ii'].includes(legacy.legacy)) {
          await page.getByRole('region', { name: 'DFS and DP solutions', exact: true }).waitFor();
        }
      }
      console.log(width + 'px: hub, ' + chapters.length + ' chapter lists, 268 unique lesson links, chapter-boundary navigation, 16 legacy URLs, JS/Python and clipboard passed.');
      await context.close();
    }
    assert.deepEqual(diagnostics, []);
  } finally {
    await browser.close();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
