const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const folder = path.join(__dirname, '../../src/data/algo-practice');
const read = name => JSON.parse(fs.readFileSync(path.join(folder, name), 'utf8'));
const courses = read('directory.json').filter(t => t.challenges);
const base = (process.argv[2] || 'http://127.0.0.1:5216/leetcode/').replace(/\/?$/, '/');
const href = (track, step) => step.problemId ? '#/problem/' + step.problemId + '?algo=' + track : '#/neetcode-algo-practice/' + track + '/' + step.slug;
const sections = page => page.locator('.problem-solution-template').first();
const nav = page => page.getByRole('navigation', { name: 'Adjacent practice lessons' });
const rows = page => page.getByRole('list', { name: 'Practice problems in learning order' }).getByRole('link');

async function audit(page, course) {
  const track = '#/neetcode-algo-practice/' + course.slug;
  const { chapters } = read('tracks/' + course.slug + '.json');
  const all = chapters.flatMap(ch => ch.steps);
  await page.goto(base + track);
  const select = page.getByRole('combobox', { name: 'Chapter' });
  await select.waitFor();
  assert.equal(await select.locator('option').count(), chapters.length);
  for (const [i, ch] of chapters.entries()) {
    await select.selectOption(String(i + 1));
    await rows(page).first().and(page.locator('a[href="' + href(course.slug, ch.steps[0]) + '"]')).waitFor();
    assert.deepEqual(await rows(page).evaluateAll(nodes => nodes.map(a => a.getAttribute('href'))), ch.steps.map(step => href(course.slug, step)), course.title);
  }
  await select.selectOption('1');
  await rows(page).first().click();
  await sections(page).locator('[data-solution-section="pseudocode"]').waitFor();
  const warm = all[0];
  assert.equal(new URL(page.url()).hash, href(course.slug, warm));
  const real = all.find(s => s.problemId);
  const index = all.indexOf(real);
  const chapterIndex = chapters.findIndex(ch => ch.steps.includes(real));
  await page.goto(base + href(course.slug, real));
  await sections(page).locator('.execution-walkthrough').waitFor();
  const buttons = sections(page).getByRole('group', { name: 'Implementation language' });
  for (const lang of ['JavaScript', 'Python']) {
    await buttons.getByRole('button', { name: lang, exact: true }).click();
    await sections(page).locator('.execution-walkthrough').waitFor();
    await sections(page).getByRole('slider').press('ArrowRight');
    const position = await sections(page).getByRole('slider').getAttribute('aria-valuetext');
    assert.match(position, /Step [2-9]\d* of /);
    assert.equal(await buttons.getByRole('button', { name: lang, exact: true }).getAttribute('aria-pressed'), 'true');
  }
  const back = page.getByRole('link', { name: '← ' + course.title, exact: true });
  await back.waitFor();
  assert.equal(await back.getAttribute('href'), track + '?chapter=' + (chapterIndex + 1));
  assert.deepEqual(await nav(page).getByRole('link').evaluateAll(nodes => nodes.map(a => a.getAttribute('href'))), [
    href(course.slug, all[index - 1]),
    all[index + 1] ? href(course.slug, all[index + 1]) : track + '?chapter=' + (chapterIndex + 1),
  ]);
  if (course.slug === 'binary-search') {
    await page.getByRole('link', { name: 'Practice the approach and implementation' }).click();
    await page.getByRole('link', { name: '← Problem and solution' }).click();
    assert.equal(new URL(page.url()).hash, href(course.slug, real));
    await sections(page).locator('.execution-walkthrough').waitFor();
  }
  await nav(page).getByRole('link').first().click();
  await sections(page).locator('[data-solution-section="pseudocode"]').waitFor();
  assert.equal(new URL(page.url()).hash, href(course.slug, all[index - 1]));
  assert.equal(await sections(page).getByRole('button', { name: 'Python', exact: true }).getAttribute('aria-pressed'), 'true');
}

(async () => {
  const browser = await chromium.launch({ channel: 'chrome', args: ['--disable-gpu'], headless: true });
  try {
    for (const width of [1280, 390]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, isMobile: width < 600, hasTouch: width < 600 });
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      page.on('response', r => { if (r.url().startsWith(base) && r.status() >= 400) errors.push(r.status() + ' ' + r.url()); });
      for (const course of courses) await audit(page, course);
      assert.deepEqual(errors, []);
      await page.close();
      console.log(width + 'px: all chapter links, a warm-up and a real walkthrough per topic, both languages and return navigation passed for ' + courses.length + ' tracks.');
    }
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
