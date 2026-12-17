const assert = require('node:assert/strict');
const { readdirSync, readFileSync } = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const base = process.argv[2] || 'http://127.0.0.1:5193/leetcode/';
const data = path.resolve(__dirname, '../../src/data/daily-questions');
const read = (directory, filename) => JSON.parse(readFileSync(path.join(data, directory, filename), 'utf8'));
const lessons = readdirSync(path.join(data, 'preparation')).filter(name => name.endsWith('.json'))
  .sort().map(name => read('preparation', name));
const firstLegacy = readdirSync(path.join(data, 'entries')).find(name =>
  name.endsWith('.json') && !lessons.some(lesson => name === lesson.date + '.json'));
const questionUrl = ({ id, date }) => new URL(`#/problem/${id}?daily=${date}`, base).href;
const lessonUrl = date => new URL(`#/daily?prepare=${date}`, base).href;
const practiceLink = page => page.getByRole('link', { name: 'Practice for this question', exact: true });

async function checkLesson(page, lesson) {
  await page.goto(questionUrl(lesson));
  await practiceLink(page).click();
  await page.waitForURL(lessonUrl(lesson.date));
  await page.getByRole('heading', { level: 1, name: lesson.title, exact: true }).waitFor();
  const back = page.getByRole('link', { name: 'Back to daily question', exact: true });
  assert.equal(await back.evaluate(link => link.href), questionUrl(lesson));
  for (const [index, step] of lesson.steps.entries()) {
    const region = page.getByRole('region', { name: step.title, exact: true });
    const input = region.getByRole('textbox', { name: step.prompt, exact: true });
    assert.equal(await input.inputValue(), '');
    const check = region.getByRole('button', { name: 'Check answer', exact: true });
    assert.equal(await check.isDisabled(), true);
    if (index === 0) {
      assert.equal(await region.getByText(step.hint, { exact: true }).isVisible(), false);
      await region.locator('summary').filter({ hasText: /^Hint$/ }).click();
      await region.getByText(step.hint, { exact: true }).waitFor();
      let incorrect = String(step.answer) + '?';
      if (typeof step.answer === 'number') incorrect = String(-step.answer || 1);
      if (Array.isArray(step.answer)) incorrect = [...step.answer, 0].join(', ');
      await input.fill(incorrect);
      await check.click();
      await region.getByRole('status').filter({ hasText: /^Try again\./ }).waitFor();
      const worked = region.locator('details').filter({ has: page.locator('summary', { hasText: /^Show worked answer$/ }) });
      await worked.locator('summary').click();
      await worked.getByText(step.explanation).waitFor();
    }
    let response = String(step.answer).toUpperCase();
    if (Array.isArray(step.answer)) response = index % 2 ? step.answer.join(' ') : JSON.stringify(step.answer);
    await input.fill(response);
    await input.press('Enter');
    await region.getByRole('status').filter({ hasText: /^Correct\./ }).waitFor();
  }
  for (const point of lesson.takeaway) await page.getByText(point, { exact: true }).waitFor();
  await page.reload();
  for (const step of lesson.steps) {
    await page.getByRole('region', { name: step.title, exact: true }).getByRole('status').filter({ hasText: /^Correct\./ }).waitFor();
  }
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  await page.getByRole('link', { name: 'Try the daily question', exact: true }).click();
  await page.waitForURL(questionUrl(lesson));
  await practiceLink(page).waitFor();
}

(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const errors = [];
  try {
    for (const width of [1280, 390]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      page.on('pageerror', error => errors.push(error.message));
      for (const lesson of lessons) await checkLesson(page, lesson);
      await page.close();
    }
    const page = await browser.newPage();
    page.on('pageerror', error => errors.push(error.message));
    const invalidDates = ['not-a-date'];
    if (firstLegacy) {
      const archived = read('entries', firstLegacy);
      await page.goto(questionUrl(archived));
      await page.getByRole('region', { name: 'Problem description', exact: true }).waitFor();
      assert.equal(await practiceLink(page).count(), 0);
      invalidDates.push(archived.date);
    }
    for (const date of invalidDates) {
      await page.goto(lessonUrl(date));
      await page.getByRole('heading', { level: 1, name: 'Practice lesson unavailable', exact: true }).waitFor();
      await page.getByRole('main').getByRole('link', { name: 'Daily Questions', exact: true }).click();
      await page.getByRole('list', { name: 'Daily questions', exact: true }).waitFor();
    }
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ passed: true, lessons: lessons.length, widths: [1280, 390], unavailableDates: invalidDates }));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
