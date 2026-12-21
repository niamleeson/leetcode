const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const directory = path.resolve(__dirname, '../../src/data/daily-questions/entries');
const entries = fs.readdirSync(directory).filter(name => name.endsWith('.json')).sort()
  .map(name => JSON.parse(fs.readFileSync(path.join(directory, name), 'utf8')));

const base = process.argv[2] || 'http://127.0.0.1:5193/leetcode/';
const examples = [
  ['2026-12-16', 3738, 6, '3 + 3 = 6'],
  ['2026-12-17', 3872, 7, '3 + 1 + 3 = 7'],
];

async function check(browser, width) {
  const page = await browser.newPage({ viewport: { width, height: width === 320 ? 667 : 840 },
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
        if (!r.querySelector('.run-phase h3').textContent.endsWith('?') ||
            !r.querySelector('.run-text p').textContent.trim()) issues.push('missing question or explanation');
        if (rows.some(el => el.getBoundingClientRect().top < box.top - 2 || el.getBoundingClientRect().bottom > box.bottom + 2)) issues.push('highlight offscreen');
        // The active code must also fit below the diagram when jumping from the article.
        const anchor = r.getBoundingClientRect().top - parseFloat(getComputedStyle(r).scrollMarginTop);
        if (innerWidth <= 390 && rows.some(el => el.getBoundingClientRect().bottom - anchor > innerHeight + 1)) {
          issues.push('active code below the mobile viewport');
        }
        if (document.documentElement.scrollWidth > innerWidth + 1 || r.scrollWidth > r.clientWidth + 1 ||
            r.querySelector('.run-stage').scrollWidth > r.querySelector('.run-stage').clientWidth + 1) issues.push('overflow');
        // With reduced motion these are the final glyph positions, including on a narrow phone.
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
          const svg = r.querySelector('.run-diagram');
          const box = svg.getBoundingClientRect();
          const words = [...svg.querySelectorAll('text')].filter(t => t.textContent)
            .map(t => ({ label: t.textContent, rect: t.getBoundingClientRect() })).filter(t => t.rect.width);
          for (const [i, { label, rect }] of words.entries()) {
            if (rect.left < box.left - 2 || rect.right > box.right + 2 ||
                rect.top < box.top - 2 || rect.bottom > box.bottom + 2) issues.push('clipped ' + label);
            for (let j = 0; j < i; j++) {
              const other = words[j].rect;
              if (Math.min(rect.right, other.right) - Math.max(rect.left, other.left) > 1 &&
                  Math.min(rect.bottom, other.bottom) - Math.max(rect.top, other.top) > 1)
                issues.push('overlap between ' + words[j].label + ' and ' + label);
            }
          }
        }
        return issues;
      });
      assert.deepEqual(issues, [], width + 'px ' + page.url() + ' step ' + await step());
    };
    const checkIdea = async last => {
      const jump = button('Jump to key idea');
      await jump.click();
      const index = await step();
      assert.ok(index > 0 && index < last);
      assert.equal(await jump.getAttribute('aria-current'), 'step');
      assert.equal(await button('Play').count(), 1);
      await checked();
      const decision = await img.getAttribute('aria-label');
      await button('Previous step').click();
      assert.equal(await step(), index - 1);
      await button('Next step').click();
      assert.equal(await img.getAttribute('aria-label'), decision);
      return index;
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
      assert.equal(await checkIdea(end), winning);
      await slider.fill(String(end));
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
      await button('Play').click();
      await checkIdea(end);
      await slider.fill(String(end - 1));
      await button('Play').click();
      await button('Replay').waitFor();
      assert.equal(await step(), end);
      await button('Reset walkthrough').click();
      assert.equal(await step(), 0);
      console.log(width + 'px #' + id + ': ' + (end + 1) + ' frames, both languages, fullscreen, controls and 3 examples passed');
    }
    for (const {date, id} of entries) {
      // Check every alternate input, including the two walkthroughs exercised above.
      await page.goto(base + '#/problem/' + id + '?daily=' + date);
      await page.locator('time[datetime="' + date + '"]').waitFor();
      await root.waitFor();
      await page.getByRole('button', { name: 'Animated walkthrough', exact: true }).click();
      assert.equal(await step(), 0);
      const select = root.getByLabel('Walkthrough example');
      assert.equal(await select.locator('option').count(), 3);
      await button('Next step').click();
      assert.equal(await step(), 1);
      await button('Previous step').click();
      assert.equal(await step(), 0);
      for (const i of [0, 1, 2]) {
        await select.selectOption(String(i));
        assert.equal(await step(), 0);
        const last = Number(await slider.getAttribute('max'));
        assert.ok(last > 0);
        const key = await checkIdea(last);
        for (const lang of ['JavaScript', 'Python']) {
          await button(lang).click();
          await root.locator('pre code.language-' + lang.toLowerCase()).waitFor();
          const steps = width === 320 ? Array.from({length: last + 1}, (_, j) => j) : [0, key, Math.floor(last / 2), last];
          for (const j of steps) {
            await slider.fill(String(j));
            await checked();
          }
          assert.ok(await button('Next step').isDisabled());
        }
        await button('JavaScript').click();
      }
      console.log(width + 'px #' + id + ': 3 examples, both languages passed');
    }
    await page.goto(base + '#/problem/3500?daily=2026-12-18&view=animation');
    await page.locator('time[datetime="2026-12-18"]').waitFor();
    await page.waitForFunction(() => document.activeElement?.classList.contains('run-player'));
    await page.getByRole('region', { name: 'Problem description', exact: true }).waitFor();
    assert.equal(await step(), 0);
    assert.ok(await root.evaluate(r => {
      const top = r.getBoundingClientRect().top;
      const article = document.querySelector('[aria-label="Problem description"]');
      return top >= 0 && top <= 24 && article.getBoundingClientRect().top > top;
    }), 'Direct animation link should open at the player');
    await checked();
    await page.goto(base + '#/problem/1961');
    await page.locator('time[datetime]').waitFor({state: 'detached'});
    assert.equal(await root.count(), 0);
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
}

// Drive the actual player with controlled speech events. The test does not need a speaker
// or a particular system voice, and a slow answer must never race the normal playback timer.
async function checkNarration(browser) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(() => {
    const test = window.voiceTest = { spoken: [], cancelled: 0, current: null };
    Object.defineProperty(window, 'speechSynthesis', { value: {
      getVoices: () => [],
      speak(utterance) {
        if (test.current) throw new Error('Overlapping speech');
        test.current = utterance;
        test.spoken.push(utterance.text);
      },
      cancel() {
        test.cancelled++;
        test.current = null;
      },
    } });
  });
  try {
    const player = page.locator('.run-player');
    const button = name => player.getByRole('button', { name, exact: true });
    const listen = button('Listen');
    const slider = player.getByRole('slider');
    const expectSpeech = async part => {
      await page.waitForFunction(p => window.voiceTest.current &&
        document.querySelector('.run-stage')?.dataset.speaking === p, part);
      const text = await player.locator(part === 'question' ? 'h3' : '.run-text p').textContent();
      assert.equal(await page.evaluate(() => window.voiceTest.current.text), text);
    };
    const finish = async (event = 'end') => page.evaluate(type => {
      const test = window.voiceTest;
      const utterance = test.current;
      test.current = null;
      utterance.dispatchEvent(new Event(type));
    }, event);
    await page.goto(base + '#/problem/3872?daily=2026-12-17&view=animation');
    await listen.waitFor();
    assert.equal(await listen.getAttribute('aria-pressed'), 'false');
    assert.deepEqual(await page.evaluate(() => window.voiceTest.spoken), []);
    await player.getByLabel('Playback speed').selectOption('2');
    await listen.click();
    await expectSpeech('question');
    assert.equal(await page.evaluate(() => window.voiceTest.current.rate), 2);
    await finish();
    await expectSpeech('answer');
    await finish();
    await player.locator('[data-speaking]').waitFor({state: 'detached'});
    assert.equal(await slider.inputValue(), '0');
    await button('Next step').click();
    await expectSpeech('question');
    await button('Play').click();
    assert.equal(await page.evaluate(() => window.voiceTest.spoken.length), 3);
    await finish();
    await expectSpeech('answer');
    await finish();
    await page.waitForFunction(() => document.querySelector('.run-player input').value === '2');
    await expectSpeech('question');
    await button('Pause').click();
    assert.equal(await page.evaluate(() => window.voiceTest.current), null);
    await button('Previous step').click();
    await expectSpeech('question');
    await player.getByLabel('Walkthrough example').selectOption('1');
    await expectSpeech('question');
    assert.equal(await slider.inputValue(), '0');
    await button('Jump to key idea').click();
    await expectSpeech('question');
    assert.ok(await page.evaluate(() => window.voiceTest.cancelled >= 3));
    await listen.click();
    assert.equal(await page.evaluate(() => window.voiceTest.current), null);
    await listen.click();
    await expectSpeech('question');
    await finish('error');
    await player.getByRole('status').waitFor();
    assert.equal(await listen.getAttribute('aria-pressed'), 'false');
    await button('Next step').click();
    assert.equal(await page.evaluate(() => window.voiceTest.current), null);
    await listen.click();
    await expectSpeech('question');
    await page.goto(base + '#/daily');
    await player.waitFor({state: 'detached'});
    assert.equal(await page.evaluate(() => window.voiceTest.current), null);
    assert.deepEqual(errors, []);
    console.log('Narration order, manual steps, automatic advance, cancellation and fallback passed');
  } finally { await page.close(); }
}

(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  try {
    await Promise.all([checkNarration(browser), ...[320, 390, 1280].map(width => check(browser, width))]);
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
