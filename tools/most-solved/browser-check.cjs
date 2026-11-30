const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const generated = '../../src/data/most-solved/generated';
const directory = require(generated + '/directory.json');
const { problems } = require(generated + '/index.json');
const base = process.argv[2] || 'http://127.0.0.1:5275/leetcode/';
const exhaustive = !process.argv.includes('--smoke');
const home = '/algo-practice';
const byId = new Map(problems.map(p => [p.id, p]));
const topicPath = slug => home + '/topic/' + slug;
const url = (slug, s) => s.problemId ? '/problem/' + s.problemId + '?algo=ranked-' + slug : topicPath(slug) + '/' + s.slug;

async function run() {
  const browser = await chromium.launch({ channel: 'chrome' });
  let checkedChapters = 0, checkedSolutions = 0;
  const errors = [];
  const checked = new Set();
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    context.setDefaultTimeout(15000);
    context.on('page', page => page.on('pageerror', e => errors.push(e.message)));
    const searchPage = await context.newPage();
    await searchPage.goto(base + '#' + home);
    await searchPage.getByRole('link', { name: /Search all 1,000 problems/ }).click();
    const rows = searchPage.locator('[id^=study-target-]');
    await rows.first().waitFor();
    assert.deepEqual(await rows.evaluateAll(nodes => nodes.map(n => Number(n.id.split('-').pop()))), problems.map(p => p.id));
    await searchPage.getByRole('searchbox').fill('#2331');
    assert.equal(await rows.count(), 1);
    await rows.getByRole('link').click();
    await searchPage.getByRole('heading', { name: byId.get(2331).title, exact: true, level: 1 }).waitFor();
    // Change the shared language on a catalog-backed exercise and carry it into a coding lesson.
    await searchPage.goto(base + '#/problem/405?algo=ranked-math');
    const block = searchPage.locator('[data-solution-section="solution"]');
    const langs = block.getByRole('group', { name: 'Implementation language' });
    await langs.getByRole('button', { name: 'Python', exact: true }).click();
    await block.locator('code.language-python').waitFor();
    await searchPage.reload();
    await block.locator('code.language-python').waitFor();
    await langs.getByRole('button', { name: 'JavaScript', exact: true }).click();
    await block.locator('code.language-javascript').waitFor();
    await searchPage.goto(base + '#/algo-practice/topic/iteration/traversal-add-change');
    await block.locator('code.language-javascript').waitFor();
    await searchPage.goto(base + '#/problem/185?algo=ranked-database');
    const native = block.getByRole('combobox', { name: 'Solution language' });
    await native.selectOption({ label: 'SQL' });
    await block.locator('code.language-sql').waitFor();
    await searchPage.getByLabel('Plain-English pseudocode').getByText(/Match each employee to their department/).waitFor();
    await searchPage.close();

    for (const t of directory) {
      const page = await context.newPage();
      const track = require(path.join(__dirname, generated, 'tracks', t.slug + '.json'));
      const steps = track.chapters.flatMap(c => c.steps);
      const nav = page.getByRole('navigation', { name: 'Adjacent practice lessons' });
      const selector = page.getByLabel('Chapter', { exact: true });
      const outline = page.getByRole('list', { name: 'Practice problems in learning order' });
      await page.goto(base + '#' + topicPath(t.slug));
      await page.getByRole('heading', { name: t.title, level: 1, exact: true }).waitFor();
      assert.equal(await selector.locator('option').count(), t.chapters);
      for (const [i, c] of track.chapters.entries()) {
        await selector.selectOption(String(i + 1));
        await outline.getByRole('link', { name: c.steps[0].number + ' ' + c.steps[0].title, exact: true }).waitFor();
        assert.deepEqual(await outline.getByRole('link').evaluateAll(links => links.map(a => a.hash)), c.steps.map(s => '#' + url(t.slug, s)));
        const prepared = c.steps.find(s => s.preparation);
        if (prepared) {
          await outline.getByText(prepared.preparation.question, { exact: true }).click();
          await outline.getByText(prepared.preparation.answer, { exact: true }).waitFor();
        }
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), t.slug + ' outline overflow');
        checkedChapters++;
      }
      await selector.selectOption('1');
      await outline.getByRole('link', { name: steps[0].number + ' ' + steps[0].title, exact: true }).click();
      await page.locator('[data-solution-section="pseudocode"] pre').first().waitFor();
      await nav.getByRole('link').last().click();
      await page.getByRole('heading', { name: steps[1].title, exact: true, level: 1 }).waitFor();
      assert.equal(new URL(page.url()).hash, '#' + url(t.slug, steps[1]));

      const real = steps.filter(s => s.problemId);
      const targets = exhaustive ? real : [real[real.length - 1]];
      for (const s of targets) {
        try {
          await page.goto(base + '#' + url(t.slug, s));
          await page.getByRole('heading', { level: 1, name: s.title, exact: true }).waitFor();
          await page.locator('[data-solution-section="solution"] pre').first().waitFor();
          await page.getByRole('link', { name: 'Open on LeetCode', exact: true }).waitFor();
          const index = steps.indexOf(s);
          assert.equal(await nav.getByRole('link').first().getAttribute('href'), '#' + url(t.slug, steps[index - 1]));
          if (index + 1 < steps.length) assert.equal(await nav.getByRole('link').last().getAttribute('href'), '#' + url(t.slug, steps[index + 1]));
          if (s.preparation && s === targets[0]) {
            await page.getByText('Review the lessons for this problem', { exact: true }).click();
            const warmup = steps.find(p => p.slug === s.preparation.warmups[0]);
            const review = page.locator('details a').filter({ hasText: warmup.title }).first();
            assert.equal(await review.getAttribute('href'), '#' + url(t.slug, warmup));
          }
          checked.add(s.problemId);
          checkedSolutions++;
        } catch (error) {
          throw new Error(t.title + ' / #' + s.problemId + ' ' + s.title + ': ' + error.message);
        }
      }
      await page.close();
      console.log(t.title + ' verified.');
    }
    assert.equal(checked.size, exhaustive ? 1000 : directory.length);
    assert.deepEqual(errors, []);
    console.log('Verified ' + checkedChapters + ' chapter outlines and ' + checkedSolutions + ' real solution pages, including search, decisions, review and adjacent navigation.');
  } finally { await browser.close(); }
}
run().catch(err => { console.error(err); process.exitCode = 1; });
