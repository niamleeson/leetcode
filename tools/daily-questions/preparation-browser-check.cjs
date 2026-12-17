const assert = require('node:assert/strict');
const { readdirSync, readFileSync } = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');

const base = process.argv[2] || 'http://127.0.0.1:5193/leetcode/';
const data = path.resolve(__dirname, '../../src/data');
const daily = path.join(data, 'daily-questions');
const read = filename => JSON.parse(readFileSync(filename, 'utf8'));
const chapters = readdirSync(path.join(daily, 'preparation')).filter(name => name.endsWith('.json'))
  .sort().map(name => read(path.join(daily, 'preparation', name)));
// These prompt keys and submitted strings were used by the original single-page lessons.
const savedAnswers = {
  '2026-12-16': {
    slug: 'nondecreasing-run-tables',
    prompt: 'Without changing any value in [4, 4, 1, 2, 2, 5, 0], what is the length of the longest non-decreasing run?',
    answer: '4',
  },
  '2026-12-17': {
    slug: 'arithmetic-run-tables',
    prompt: 'What are the common steps of [11, 7, 3] and [6, 6, 6], in that order? Enter two integers.',
    answer: '[-4, 0]',
  },
};
const originalChecks = {
  '2026-12-16': ['Spot the break', 'Count the run ending here', 'Count the run starting here', 'Bridge the gap',
    'Keep the longer side', 'Handle the ends and the option to skip', 'Choose the replacement yourself'],
  '2026-12-17': ['Read the step', 'Count a run ending here', 'Count a run starting here', 'Find an integer midpoint',
    'Extend a run at one end', 'Check both sides of the midpoint', 'Choose the best change'],
};
const migratedDates = Object.keys(savedAnswers);
const skill = slug => read(path.join(daily, 'skills', slug + '.json'));
const url = route => new URL('#' + route, base).href;
const questionRoute = ({ id, date }) => `/problem/${id}?daily=${date}`;
const chapterRoute = date => '/daily?prepare=' + date;
const lessonRoute = (date, slug) => chapterRoute(date) + '&lesson=' + slug;
const practiceLink = page => page.getByRole('link', { name: 'Practice for this question', exact: true });
const orderedList = page => page.getByRole('list', { name: 'Practice problems in learning order', exact: true });
const adjacent = page => page.getByRole('navigation', { name: 'Adjacent practice lessons', exact: true });
const heading = (page, name) => page.getByRole('heading', { level: 1, name, exact: true }).waitFor();

async function checkHref(link, route) {
  assert.equal(await link.evaluate(element => element.href), url(route));
}

async function checkFitsScreen(page) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'Horizontal page overflow at ' + page.url());
}

async function checkReference(page, solution) {
  const reference = page.getByRole('region', { name: 'Saved solution: ' + solution.title, exact: true });
  const languages = reference.getByRole('group', { name: 'Implementation language', exact: true });
  for (const [language, label, code] of [
    ['javascript', 'JavaScript', solution.code],
    ['python', 'Python', solution.pythonCode],
  ]) {
    const toggle = languages.getByRole('button', { name: label, exact: true });
    await toggle.click();
    const rendered = reference.locator('pre code.language-' + language);
    await rendered.waitFor({ state: 'visible' });
    assert.equal(await toggle.getAttribute('aria-pressed'), 'true');
    assert.equal(await rendered.textContent(), code, solution.title + ' ' + label + ' code');
    assert.equal(await rendered.evaluate(node => node.isContentEditable), false);
    assert.equal(await reference.locator('pre[aria-label="Plain-English pseudocode"] code').textContent(),
      solution.englishPseudocode[language], solution.title + ' ' + label + ' pseudocode');
    const trace = reference.getByRole('region', { name: solution.title + ' walkthrough', exact: true });
    assert.equal(await trace.locator('pre').textContent(), language === 'python' ? solution.pythonWalkthrough : solution.walkthrough);
  }
}

async function checkDesignDraft(page, lesson, doc, saveDraft) {
  const design = page.getByRole('region', { name: 'Design it first', exact: true });
  const draft = design.getByRole('textbox', { name: 'Your reasoning or pseudocode', exact: true });
  const summary = design.locator('summary', { hasText: /^Compare with the worked solution$/ });
  const reference = page.getByRole('region', { name: 'Saved solution: ' + doc.solutions[0].title, exact: true });
  await draft.waitFor({ state: 'visible' });
  await design.getByText(doc.designCheck.question, { exact: true }).waitFor();
  assert.equal(await reference.isVisible(), false, 'Read the design prompt before revealing the solution');
  const answer = design.getByText(doc.designCheck.answer, { exact: true });
  assert.equal(await answer.isVisible(), false, 'Design answer starts hidden');
  for (const check of lesson.checks || []) {
    await page.getByRole('textbox', { name: check.prompt, exact: true }).waitFor({ state: 'visible' });
  }
  if (saveDraft) {
    const response = 'My draft for ' + lesson.slug + '\nRETURN the computed length';
    const previous = await draft.inputValue();
    assert.ok(previous === '' || previous === response, 'A draft from a different skill appeared at ' + lesson.slug);
    await draft.fill(response);
    await page.reload();
    await draft.waitFor({ state: 'visible' });
    assert.equal(await draft.inputValue(), response, lesson.slug + ' draft survives reload');
    assert.equal(await reference.isVisible(), false);
  }
  await summary.click();
  await answer.waitFor({ state: 'visible' });
  await reference.waitFor({ state: 'visible' });
}

async function checkExercise(page, check, index) {
  const region = page.getByRole('region', { name: check.title, exact: true });
  const input = region.getByRole('textbox', { name: check.prompt, exact: true });
  const submit = region.getByRole('button', { name: 'Check answer', exact: true });
  assert.equal(await input.inputValue(), '');
  assert.equal(await submit.isDisabled(), true);
  assert.equal(await region.getByText(check.hint, { exact: true }).isVisible(), false);
  await region.locator('summary', { hasText: /^Hint$/ }).click();
  await region.getByText(check.hint, { exact: true }).waitFor();
  await input.fill(String(check.answer) + '?');
  await submit.click();
  await region.getByRole('status').filter({ hasText: /^Try again\./ }).waitFor();
  const worked = region.locator('details').filter({ has: page.locator('summary', { hasText: /^Show worked answer$/ }) });
  await worked.locator('summary').click();
  await worked.getByText(check.explanation).waitFor();

  const answer = Array.isArray(check.answer)
    ? (index % 2 ? check.answer.join(' ') : JSON.stringify(check.answer))
    : String(check.answer).toUpperCase();
  await input.fill(answer);
  await input.press('Enter');
  await region.getByRole('status').filter({ hasText: /^Correct\./ }).waitFor();
}

async function checkChapter(page, chapter) {
  await page.goto(url('/daily'));
  const dailyList = page.getByRole('list', { name: 'Daily questions', exact: true });
  await dailyList.locator(`a[href="#${questionRoute(chapter)}"]`).click();
  await practiceLink(page).click();
  await page.waitForURL(url(chapterRoute(chapter.date)));
  await heading(page, chapter.title);
  await checkHref(page.getByRole('link', { name: 'Back to daily question', exact: true }), questionRoute(chapter));
  const list = orderedList(page);
  if (migratedDates.includes(chapter.date)) assert.equal(chapter.lessons.length, 7);
  assert.equal(await list.getByRole('link').count(), chapter.lessons.length);
  for (const [i, lesson] of chapter.lessons.entries()) {
    const link = list.getByRole('link').nth(i);
    await link.getByText(lesson.title, { exact: true }).waitFor();
    await checkHref(link, lessonRoute(chapter.date, lesson.slug));
  }
  await checkFitsScreen(page);
  await list.getByRole('link').first().click();
  let checked = 0;
  for (const [i, lesson] of chapter.lessons.entries()) {
    const route = lessonRoute(chapter.date, lesson.slug);
    await page.waitForURL(url(route));
    await heading(page, lesson.title);
    await page.getByRole('region', { name: 'Problem description', exact: true }).waitFor();
    const back = page.getByRole('link', { name: '← ' + chapter.title, exact: true });
    await checkHref(back, chapterRoute(chapter.date));
    if (i === 0) {
      await back.click();
      await heading(page, chapter.title);
      await page.goBack();
      await page.waitForURL(url(route));
      await heading(page, lesson.title);
    }
    const document = skill(lesson.slug);
    await checkDesignDraft(page, lesson, document, true);
    await checkReference(page, document.solutions[0]);
    const checks = lesson.checks || [];
    const checkCount = page.getByRole('button', { name: 'Check answer', exact: true });
    assert.equal(await checkCount.count(), checks.length, lesson.slug);
    for (const check of checks) await checkExercise(page, check, checked++);
    if (checks.length) {
      await page.reload();
      for (const check of checks) {
        const exercise = page.getByRole('region', { name: check.title, exact: true });
        await exercise.getByRole('status').filter({ hasText: /^Correct\./ }).waitFor();
      }
    }
    await checkFitsScreen(page);
    const nav = adjacent(page);
    if (i > 0) {
      const previous = chapter.lessons[i - 1];
      const previousLink = nav.getByRole('link', { name: '← ' + previous.title, exact: true });
      await checkHref(previousLink, lessonRoute(chapter.date, previous.slug));
      if (i === 1) {
        await previousLink.click();
        await heading(page, previous.title);
        await page.goBack();
        await page.waitForURL(url(route));
        await heading(page, lesson.title);
      }
    }
    const next = chapter.lessons[i + 1];
    if (!next) {
      for (const point of chapter.takeaway) await page.getByText(point, { exact: true }).waitFor();
    }
    const onward = nav.getByRole('link', { name: (next?.title || 'Try the daily question') + ' →', exact: true });
    await checkHref(onward, next ? lessonRoute(chapter.date, next.slug) : questionRoute(chapter));
    await onward.click();
  }
  if (originalChecks[chapter.date]) {
    const titles = chapter.lessons.flatMap(lesson => (lesson.checks || []).map(check => check.title));
    for (const title of originalChecks[chapter.date]) assert.ok(titles.includes(title), 'Missing original exercise: ' + title);
  }
  await page.waitForURL(url(questionRoute(chapter)));
  await practiceLink(page).waitFor();
}

async function checkFreshDeepLink(context, chapter) {
  const page = await context.newPage();
  try {
    const saved = savedAnswers[chapter.date];
    const lesson = chapter.lessons.find(item => item.slug === saved.slug);
    const check = lesson.checks.find(item => item.prompt === saved.prompt);
    assert.ok(check, 'Original saved exercise must be available at its lesson URL');
    await page.addInitScript(({ date, prompt, answer }) => {
      localStorage.setItem('daily-preparation:' + date + ':' + prompt, JSON.stringify(answer));
    }, { date: chapter.date, prompt: saved.prompt, answer: saved.answer });
    await page.goto(url(lessonRoute(chapter.date, lesson.slug)));
    await heading(page, lesson.title);
    await page.getByRole('region', { name: check.title, exact: true }).getByRole('status').filter({ hasText: /^Correct\./ }).waitFor();
    const document = skill(lesson.slug);
    await checkDesignDraft(page, lesson, document, false);
    await checkReference(page, document.solutions[0]);
  } finally { await page.close(); }
}

async function checkUnavailable(page) {
  const firstLegacy = readdirSync(path.join(daily, 'entries')).find(name =>
    name.endsWith('.json') && !chapters.some(chapter => name === chapter.date + '.json'));
  const invalidDates = ['not-a-date'];
  if (firstLegacy) {
    const archived = read(path.join(daily, 'entries', firstLegacy));
    await page.goto(url(questionRoute(archived)));
    await page.getByRole('region', { name: 'Problem description', exact: true }).waitFor();
    assert.equal(await practiceLink(page).count(), 0);
    invalidDates.push(archived.date);
  }
  for (const date of invalidDates) {
    await page.goto(url(chapterRoute(date)));
    await heading(page, 'Practice lesson unavailable');
    await page.getByRole('main').getByRole('link', { name: 'Daily Questions', exact: true }).click();
    await page.getByRole('list', { name: 'Daily questions', exact: true }).waitFor();
  }

  const [first, second] = migratedDates.map(date => chapters.find(chapter => chapter.date === date));
  const otherSkill = second.lessons.find(item => !first.lessons.some(lesson => lesson.slug === item.slug));
  for (const slug of ['missing-skill', otherSkill.slug]) {
    await page.goto(url(lessonRoute(first.date, slug)));
    await heading(page, 'Practice lesson unavailable');
    await page.getByRole('link', { name: 'Back to the lesson list', exact: true }).click();
    await heading(page, first.title);
    await orderedList(page).waitFor();
  }
}

async function checkRankedWarmup(page) {
  await page.goto(url('/algo-practice'));
  const topicRoute = '/algo-practice/topic/dynamic-programming';
  await page.getByRole('main').locator(`a[href="#${topicRoute}"]`).click();
  await page.getByLabel('Chapter', { exact: true }).selectOption('2');
  const slug = 'structure-extend-streak';
  const lesson = read(path.join(data, 'pattern-practice/lessons', slug + '.json'));
  await orderedList(page).locator(`a[href="#${topicRoute}/${slug}"]`).click();
  await heading(page, lesson.solutions[0].title);
  assert.equal(await page.getByRole('textbox', { name: 'Your reasoning or pseudocode', exact: true }).count(), 0);
  await checkReference(page, lesson.solutions[0]);
  await adjacent(page).waitFor();
  assert.equal(await page.getByRole('button', { name: 'Check answer', exact: true }).count(), 0);
}

(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const errors = [];
  try {
    for (const width of [1280, 390]) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      context.on('page', page => page.on('pageerror', error => errors.push(error.message)));
      try {
        const page = await context.newPage();
        for (const chapter of chapters) await checkChapter(page, chapter);
        await checkRankedWarmup(page);
        await checkUnavailable(page);
      } finally { await context.close(); }
    }
    for (const chapter of chapters.filter(chapter => migratedDates.includes(chapter.date))) {
      const context = await browser.newContext();
      context.on('page', page => page.on('pageerror', error => errors.push(error.message)));
      try { await checkFreshDeepLink(context, chapter); } finally { await context.close(); }
    }
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ passed: true, chapters: chapters.length,
      lessons: chapters.reduce((sum, chapter) => sum + chapter.lessons.length, 0), widths: [1280, 390] }));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
