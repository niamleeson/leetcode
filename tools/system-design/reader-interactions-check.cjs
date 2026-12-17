const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const base = process.argv[2] || 'http://127.0.0.1:5175/leetcode/';

async function checkArticleLinks(browser) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const articleUrl = route => new URL('#/system-design/' + route, base).href;
  const openArticle = async slug => {
    await page.goto(articleUrl(slug + '?view=full'));
    await page.locator('[data-reading-ready="true"] iframe').waitFor();
  };
  const articleLink = async (name, expectedUrl) => {
    const link = page.frameLocator('iframe').locator('#markdown').getByRole('link', { name, exact: true });
    const actual = await link.evaluate(anchor => new URL(anchor.getAttribute('href'), anchor.baseURI).href);
    assert.equal(actual, expectedUrl, name + ' literal href');
    return link;
  };
  const checkPassage = async (tab, url, number, text) => {
    await tab.waitForURL(url);
    await tab.waitForFunction(({ number, text }) => {
      const frame = document.querySelector('[data-reading-ready="true"] iframe');
      const doc = frame?.contentDocument;
      const target = doc?.querySelector('[data-study-passage="' + number + '"]');
      if (!target || doc.activeElement !== target || !target.textContent.toLowerCase().includes(text.toLowerCase())) return false;
      const top = frame.getBoundingClientRect().top + target.getBoundingClientRect().top;
      const toolbarBottom = document.querySelector('[data-reading-mode-nav]').getBoundingClientRect().bottom;
      return top >= toolbarBottom && top <= toolbarBottom + 24;
    }, { number, text });
  };
  try {
    await openArticle('scaling-reads');
    const bitly = articleUrl('bitly?view=full');
    await (await articleLink('Bitly/URL Shortener', bitly)).click();
    await page.waitForURL(bitly);
    await page.getByRole('navigation', { name: 'Bitly reading mode' }).waitFor();

    await openArticle('multi-step-processes');
    const notifications = articleUrl('notification-system?view=full&passage=102');
    await (await articleLink('Notification System', notifications)).click();
    await checkPassage(page, notifications, 102, 'Notification delivery is a multi-step process');

    for (const [slug, label, passage, passageText] of [
      ['scaling-reads', 'Numbers to Know Deep Dive', 28, 'Reads: Up to 50k TPS'],
      ['scaling-writes', 'Numbers to Know', 4, 'Modern servers pack serious computing power'],
      ['payment-system', 'Kafka can support millions of messages per second at the cluster level', 55, 'Up to 1 million messages/second per broker'],
      ['youtube-top-k', 'modern RDMSs can handle an impressive 10k+ writes per second per node under the right circumstances', 29, 'Writes: 10-20k TPS'],
    ]) {
      await openArticle(slug);
      const href = articleUrl('numbers-to-know?view=full&passage=' + passage);
      const link = await articleLink(label, href);
      await link.click();
      await checkPassage(page, href, passage, passageText);
    }

    for (const [label, slug, title] of [['Design Yelp', 'yelp', 'Yelp'], ['LeetCode', 'leetcode', 'LeetCode']]) {
      await openArticle('numbers-to-know');
      const url = articleUrl(slug + '?view=full');
      const link = await articleLink(label, url);
      await link.click();
      await page.waitForURL(url);
      await page.getByRole('navigation', { name: title + ' reading mode' }).waitFor();
    }

    await openArticle('postgresql');
    const appendix = articleUrl('postgresql?view=full&passage=236');
    const appendixLink = await articleLink('Appendix: Basic SQL Concepts', appendix);
    await appendixLink.click();
    await checkPassage(page, appendix, 236, 'Before diving into PostgreSQL-specific features');
    // The source link is earlier in this same article. Following it again must re-scroll.
    await appendixLink.click();
    await checkPassage(page, appendix, 236, 'Before diving into PostgreSQL-specific features');

    await openArticle('whatsapp');
    const whatsapp = page.url();
    const indexes = articleUrl('dynamodb?view=full&passage=38');
    const alias = await articleLink('Global Secondary Index (GSI)', indexes);
    const [indexTab] = await Promise.all([context.waitForEvent('page'), alias.click({ button: 'middle' })]);
    await checkPassage(indexTab, indexes, 38, 'query your data by an attribute');
    assert.equal(page.url(), whatsapp);
    await indexTab.close();

    const external = 'https://www.hellointerview.com/learn/system-design/deep-dives/dynamodb#conditional-writes';
    await context.route('https://www.hellointerview.com/**', route =>
      route.fulfill({ contentType: 'text/html', body: '<title>Original source</title>' }));
    const excluded = await articleLink('conditional expressions', external);
    for (const button of ['left', 'middle']) {
      const [sourceTab] = await Promise.all([context.waitForEvent('page'), excluded.click({ button })]);
      await sourceTab.waitForURL(external);
      assert.equal(page.url(), whatsapp);
      await sourceTab.close();
    }
  } finally { await context.close(); }
}

(async () => {
  const browser = await chromium.launch({ headless: true, channel: 'chrome' });
  const results = [];
  try {
    await checkArticleLinks(browser);
    for (const width of [1280, 390]) {
      const page = await browser.newPage({ viewport: { width, height: 900 } });
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      await page.route('https://www.hellointerview.com/**', route => route.abort());
      const ready = async mode => {
        await page.waitForFunction(expected => {
          const section = document.querySelector('[data-reading-ready="true"]');
          return section && section.querySelector('nav [aria-current="page"]')?.textContent === expected;
        }, mode === 'full' ? 'Full article' : 'Condensed notes');
      };
      const position = async y => {
        await page.waitForFunction(expected => Math.abs(scrollY - expected) <= 2, y);
      };
      const scroll = async y => {
        await page.evaluate(top => window.scrollTo(0, top), y);
        await position(y);
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      };
      const switchTo = async mode => {
        const nav = page.getByRole('navigation', { name: 'Bitly reading mode' });
        const box = await nav.boundingBox();
        assert.ok(box.y >= 0 && box.y < 900, 'Mode switch stays accessible while reading');
        await nav.getByRole('link', { name: mode === 'full' ? 'Full article' : 'Condensed notes', exact: true }).click();
        await ready(mode);
      };
      const frame = () => page.frameLocator('iframe');
      const bad = () => frame().getByRole('button', { name: /^Bad Solution:/ }).first();
      const great = () => frame().getByRole('button', { name: /^Great Solution:/ }).first();
      const checkFrame = async () => {
        await page.waitForFunction(() => {
          const f = document.querySelector('iframe');
          return f?.contentDocument.documentElement.scrollHeight <= f.clientHeight + 1;
        });
        const layout = await page.locator('iframe').evaluate(f => ({
          overflow: f.contentWindow.getComputedStyle(f.contentDocument.documentElement).overflow,
          innerWidth: f.contentDocument.documentElement.scrollWidth,
          width: f.clientWidth,
        }));
        assert.equal(layout.overflow, 'hidden');
        assert.ok(layout.innerWidth <= layout.width + 1);
      };
      await page.goto(base + '#/system-design/bitly');
      await ready('full');
      await switchTo('condensed');
      await scroll(1800);
      await switchTo('full');
      await position(0);
      assert.equal(await bad().getAttribute('aria-expanded'), 'false');
      assert.equal(await great().getAttribute('aria-expanded'), 'true');
      const initialHeight = await page.locator('iframe').evaluate(f => f.clientHeight);
      await bad().click();
      assert.equal(await bad().getAttribute('aria-expanded'), 'true');
      await page.waitForFunction(h => document.querySelector('iframe').clientHeight > h, initialHeight);
      await checkFrame();
      await great().focus();
      await great().press('Enter');
      assert.equal(await great().getAttribute('aria-expanded'), 'false');
      await great().press('Space');
      assert.equal(await great().getAttribute('aria-expanded'), 'true');
      await scroll(3400);
      await switchTo('condensed');
      await position(1800);
      await switchTo('full');
      await position(3400);
      assert.equal(await bad().getAttribute('aria-expanded'), 'true', 'Keep custom accordion state across mode changes');
      await checkFrame();

      // Native back/forward must use the same independent positions.
      await page.goBack();
      await ready('condensed');
      await position(1800);
      await page.goForward();
      await ready('full');
      await position(3400);

      // Leaving the article must not overwrite its saved positions with another page's.
      await page.evaluate(() => { location.hash = '/system-design/redis?view=condensed'; });
      await page.locator('[aria-label="Redis condensed notes"]').waitFor();
      await page.waitForSelector('[data-reading-ready="true"]');
      await position(0);
      await scroll(900);
      await page.goBack();
      await ready('full');
      await position(3400);

      // Delayed iframe loads and an immediate switch back cannot overwrite the notes position.
      await switchTo('condensed');
      await position(1800);
      const delayed = '**/01-bitly.html*';
      await page.route(delayed, async route => {
        await new Promise(resolve => setTimeout(resolve, 350));
        await route.continue().catch(() => {});
      });
      await page.getByRole('link', { name: 'Full article', exact: true }).click();
      await page.getByRole('link', { name: 'Condensed notes', exact: true }).click();
      await ready('condensed');
      await position(1800);
      await page.unroute(delayed);
      await switchTo('full');
      await position(3400);

      // A failed load must also leave the previous full-article position intact for retry.
      await switchTo('condensed');
      await page.route(delayed, route => route.fulfill({ status: 404, contentType: 'text/html', body: 'Missing' }));
      await page.getByRole('link', { name: 'Full article', exact: true }).click();
      await page.getByRole('alert').waitFor();
      await page.unroute(delayed);
      await page.getByRole('button', { name: 'Try again', exact: true }).click();
      await ready('full');
      await position(3400);
      await checkFrame();
      assert.deepEqual(errors, []);
      results.push({ width, condensedPosition: 1800, fullPosition: 3400, passed: true });
      await page.close();
    }
    console.log(JSON.stringify({ passed: true, checks: ['inline article links', 'cross-article and same-article passages', 'aliased section in a native new tab', 'excluded external section', 'accordion defaults', 'click and keyboard toggling', 'iframe resizing without inner scrollbars', 'separate mode positions', 'browser history', 'separate articles', 'slow loads and rapid switching', 'load failure and retry', 'sticky mode controls'], results }));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
