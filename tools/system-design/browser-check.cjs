const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const base = process.argv[2] || 'http://127.0.0.1:5175/leetcode/';
const root = path.resolve(__dirname, '../..');
const data = fs.readFileSync(path.join(root,'src/data/system-design-articles.ts'),'utf8');
const articles = JSON.parse(data.slice(data.indexOf('=')+1,data.lastIndexOf('as const')).trim());

async function checkNumbersArticle(body) {
  const headings = await body.locator('h2,h3').allTextContents();
  assert.deepEqual(headings.map(text => text.trim()), [
    'Modern Hardware Limits', 'Applying These Numbers in System Design Interviews',
    'Caching', 'Databases', 'Application Servers', 'Message Queues',
    'Cheat Sheet', 'Common Mistakes In Interviews', 'Premature sharding',
    'Overestimating latency', 'Over-engineering given a high write throughput',
    'What about costs?', 'Conclusion',
  ]);
  const sheet = body.getByRole('table');
  assert.deepEqual(await sheet.getByRole('columnheader').allInnerTexts(), ['Component', 'Key Metrics', 'Scale Triggers']);
  const rows = sheet.locator('tbody tr');
  assert.equal(await rows.count(), 4);
  assert.deepEqual(await rows.locator('td:first-child').allInnerTexts(), ['Caching', 'Databases', 'App Servers', 'Message Queues']);
  assert.deepEqual(await rows.evaluateAll(elements => elements.map(row => row.cells.length)), [3, 3, 3, 3]);
}

(async () => {
  assert.equal(articles.length,50);
  const numbers = articles.find(article => article.slug === 'numbers-to-know');
  assert.ok(numbers);
  assert.equal(numbers.category, 'Core concepts');
  for(const article of articles) {
    const bytes=fs.readFileSync(path.join(root,'public/system-design/hello-interview',article.filename));
    assert.equal(crypto.createHash('sha256').update(bytes).digest('hex').slice(0,12),article.revision,article.title);
  }
  const browser=await chromium.launch({headless:true,channel:'chrome'});
  const page=await browser.newPage({viewport:{width:1280,height:900}});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.route('https://www.hellointerview.com/**',route=>route.abort());
  const go=async route=>{await page.goto(base+'#'+route,{waitUntil:'domcontentloaded'});};
  const assertPatternHref = async (reader, slug) => {
    const link = reader.getByRole('link', { name: 'Learn This Pattern', exact: true });
    const href = await link.evaluate(a => new URL(a.getAttribute('href'), a.baseURI).href);
    assert.equal(href, new URL(`#/system-design/${slug}?view=full`, base).href);
    return link;
  };
  const ready=async()=>{
    const slug = new URL(page.url()).hash.split('?')[0].split('/').pop();
    const { filename } = articles.find(article => article.slug === slug);
    await page.waitForFunction(expected => {
      const f = document.querySelector('[data-reading-ready="true"] iframe');
      const d = f?.contentDocument;
      return d?.location.pathname.endsWith('/' + expected) &&
        d.querySelector('#markdown') && f.getBoundingClientRect().height > 640;
    }, filename);
    const layout=await page.locator('iframe').evaluate(f=>{
      const d=f.contentDocument,w=f.contentWindow,content=d.querySelector('#markdown').getBoundingClientRect();
      return {padding:w.getComputedStyle(d.body).padding,margin:w.getComputedStyle(d.body).margin,
        overflow:w.getComputedStyle(d.documentElement).overflow,scrollHeight:d.documentElement.scrollHeight,frameHeight:f.clientHeight,
        left:content.left,width:content.width,frameWidth:f.clientWidth,border:getComputedStyle(f).borderWidth};
    });
    assert.equal(layout.padding,'0px');
    assert.equal(layout.margin,'0px');
    assert.equal(layout.border,'0px');
    assert.equal(layout.overflow,'hidden');
    assert.ok(layout.scrollHeight<=layout.frameHeight+1,'Full article fits its frame without an inner scrollbar');
    assert.equal(layout.left,0);
    assert.ok(Math.abs(layout.width-layout.frameWidth)<=1);
    return page.frameLocator('iframe');
  };
  try {
    await go('/system-design');
    const search = page.getByRole('searchbox', { name: 'Search system design articles' });
    const category = page.getByRole('combobox', { name: 'Article category' });
    await search.waitFor();
    assert.equal(await page.getByRole('status').textContent(),'50 articles');
    await page.getByRole('link', { name: 'Articles · 50', exact: true }).waitFor();
    await search.fill('Numbers to Know');
    await category.selectOption('Patterns');
    await page.getByText('No articles match these filters.').waitFor();
    await category.selectOption('Core concepts');
    await page.getByRole('status').filter({ hasText: /^1 article$/ }).waitFor();
    await page.getByRole('link', { name: 'Numbers to Know Full article', exact: true }).click();
    await page.waitForURL(new URL('#/system-design/numbers-to-know', base).href);
    const numbersFrame = await ready();
    await checkNumbersArticle(numbersFrame.locator('#markdown'));
    assert.doesNotMatch(await numbersFrame.locator('body').innerText(), /test your knowledge|knowledge (?:check|quiz)/i);
    const numbersModes = page.getByRole('navigation', { name: 'Numbers to Know reading mode' });
    assert.equal(await numbersModes.getByRole('link', { name: 'Full article' }).getAttribute('aria-current'), 'page');
    await numbersModes.getByRole('link', { name: 'Condensed notes' }).click();
    await page.locator('[aria-label="Numbers to Know condensed notes"]').waitFor();
    assert.equal(new URL(page.url()).hash, '#/system-design/numbers-to-know?view=condensed');

    // The export must also display the complete article without app scripts.
    const staticPage = await browser.newPage({ javaScriptEnabled: false });
    try {
      await staticPage.goto(new URL('system-design/hello-interview/' + numbers.filename, base).href);
      await checkNumbersArticle(staticPage.locator('#markdown'));
      assert.doesNotMatch(await staticPage.locator('body').innerText(), /test your knowledge|knowledge (?:check|quiz)/i);
    } finally { await staticPage.close(); }

    // Follow each study mode's own first source link back to its focused passage.
    for (const [mode, folder] of [['Flashcards', 'decks'], ['Swipe review', 'swipe']]) {
      const deck = JSON.parse(fs.readFileSync(path.join(root, 'src/data/system-design-study', folder, numbers.slug + '.json'), 'utf8'));
      await numbersModes.getByRole('link', { name: mode, exact: true }).click();
      const study = page.getByRole('region', { name: mode, exact: true });
      let sourceLink, card;
      if (mode === 'Flashcards') {
        card = deck.cards[0];
        await study.getByRole('heading', { name: card.question, exact: true }).waitFor();
        await study.getByRole('button', { name: 'Show answer' }).click();
        const answer = study.getByRole('group', { name: 'Answer' });
        assert.equal(await answer.locator('p').textContent(), card.answer);
        sourceLink = answer.getByRole('link', { name: 'Read source passage', exact: true });
      } else {
        card = deck.points[0];
        const first = study.getByRole('article', { name: 'Point 1', exact: true });
        assert.equal(await first.locator('p').textContent(), card.statement);
        sourceLink = first.getByRole('link', { name: 'Read source passage', exact: true });
      }
      const passage = card.passages?.[0] ?? card.passage;
      if (mode === 'Flashcards') assert.equal(passage, 4, 'The first flashcard cites the modern server paragraph');
      const route = '#/system-design/numbers-to-know?view=full&passage=' + passage;
      assert.equal(await sourceLink.getAttribute('href'), route);
      await sourceLink.click();
      await page.waitForURL(new URL(route, base).href);
      const reader = await ready();
      const target = reader.locator('[data-study-passage="' + passage + '"]');
      assert.ok(await target.evaluate(el => el.ownerDocument.activeElement === el && el.textContent.trim().length > 0));
      if (mode === 'Flashcards') assert.match(await target.innerText(), /Modern servers pack serious computing power/i);
    }
    await go('/system-design');
    await page.getByRole('searchbox').fill('Redis');
    await page.getByRole('status').filter({hasText:/^1 article$/}).waitFor();
    assert.equal(await page.getByRole('status').textContent(),'1 article');
    await page.getByRole('combobox').selectOption('Patterns');
    await page.getByText('No articles match these filters.').waitFor();
    await page.getByRole('searchbox').fill('');
    await page.getByRole('status').filter({hasText:'7 articles'}).waitFor();
    assert.equal(await page.getByRole('status').textContent(),'7 articles');
    await page.getByRole('combobox').selectOption('All');
    const modes = page.getByRole('group', { name: 'Open articles as' }).getByRole('button');
    assert.deepEqual(await modes.allTextContents(), ['Full article', 'Notes', 'Flashcards', 'Swipe review']);
    assert.equal(await modes.first().getAttribute('aria-pressed'), 'true');
    await page.getByRole('link', { name: 'Bitly Full article', exact: true }).click();
    await ready();
    assert.equal(new URL(page.url()).hash, '#/system-design/bitly');
    const readerModes = page.getByRole('navigation', { name: 'Bitly reading mode' }).getByRole('link');
    assert.deepEqual(await readerModes.allTextContents(), ['Full article', 'Condensed notes', 'Flashcards', 'Swipe review']);
    assert.equal(await readerModes.first().getAttribute('aria-current'), 'page');
    const next = page.getByRole('navigation', { name: 'Adjacent articles' }).getByRole('link').last();
    assert.equal(await next.getAttribute('href'), '#/system-design/dropbox');
    await page.getByRole('link', { name: '← All articles' }).click();
    await page.getByRole('button', { name: 'Notes', exact: true }).click();
    await page.getByRole('link',{name:'Bitly Notes',exact:true}).click();
    await page.waitForURL(base + '#/system-design/bitly?view=condensed');
    assert.equal(await next.getAttribute('href'), '#/system-design/dropbox?view=condensed');
    const notes=page.locator('[aria-label="Bitly condensed notes"]');
    await notes.waitFor();
    const sourceNotes=fs.readFileSync(path.join(root,'src/data/bitly-condensed.txt'),'utf8');
    assert.equal(await notes.locator('section > ul > li').count(),sourceNotes.split('\n').filter(line=>line.startsWith('- ')).length);
    assert.deepEqual(await notes.locator('h3').allTextContents(),['Understanding the Problem','Functional Requirements','Non-functional Requirements','Core Entities','API','High-Level Design','Deep Dives','Final Design']);
    assert.ok((await notes.locator('li').allTextContents()).every(point=>point.startsWith('-')));
    assert.equal(await notes.locator('strong,table,pre,h1,h2').count(),0);
    assert.equal(await notes.locator('img').count(),8);
    assert.ok(await notes.locator('[data-concept="cache"]').count()>0);
    assert.ok(await notes.locator('[data-concept="gateway"]').count()>0);
    const pointText=(await notes.locator('li').allTextContents()).join('\n');
    const highlightedText=(await notes.locator('li [data-concept]').allTextContents()).join('\n');
    for(const term of ['Redis','PostgreSQL','CDN','API Gateway','Primary Server','Read Service','Write Service','Global Counter','load balancer','database','client']) {
      const pattern=new RegExp('\\b'+term+'\\b','gi');
      const total=[...pointText.matchAll(pattern)].length;
      assert.ok(total>0,term+' appears in the notes');
      assert.equal([...highlightedText.matchAll(pattern)].length,total,'Every '+term+' occurrence is highlighted');
    }
    const componentRoles = {cache:'storage',database:'storage',redis:'storage','object-storage':'storage',cdn:'routing',gateway:'routing','load-balancer':'routing',client:'client',counter:'coordination',queue:'coordination',coordinator:'coordination',worker:'processing',service:'processing'};
    assert.deepEqual(await notes.locator('[data-category-legend]').allTextContents(),['Data & storage','Traffic & routing','Servers & services','Coordination','Clients']);
    const highlights=await notes.locator('[data-concept]').evaluateAll(items=>items.map(e=>({key:e.dataset.concept,category:e.dataset.category,text:e.textContent})));
    for(const highlight of highlights) {
      assert.ok(Object.hasOwn(componentRoles,highlight.key),'Only main components receive color: '+highlight.text);
      assert.equal(highlight.category,componentRoles[highlight.key],highlight.text+' component role');
    }
    for(const term of ['TTL','Base62','INCR','INCRBY','primary key','uniqueness constraint','replication','failover','sharding','302','short_code','authentication']) {
      assert.ok(!new RegExp('\\b'+term+'\\b','i').test(highlightedText),term+' stays plain');
    }
    const diagramFlow=await notes.locator('figure').evaluateAll(figures=>figures.map(f=>({
      file:new URL(f.querySelector('img').src).pathname.split('/').pop(),
      flow:f.closest('[role="group"]')?.getAttribute('aria-label')||null,
    })));
    assert.deepEqual(diagramFlow,[
      {file:'01.svg',flow:null}, {file:'02.svg',flow:null},
      {file:'03.svg',flow:'Create and return a short link process'},
      {file:'04.svg',flow:'Redirect through the database process'},
      {file:'05.svg',flow:'Generate a short code with a hash process'},
      {file:'06.svg',flow:'Generate a short code with a counter process'},
      {file:'07.svg',flow:'Resolve a short link through the cache and database process'},
      {file:'08.svg',flow:null},
    ]);
    assert.deepEqual(await notes.locator('figure').evaluateAll(figures=>figures.map(f=>f.closest('section').querySelector('h3,h4').textContent)),[
      'Non-functional Requirements','Core Entities','1) Create a short URL','2) Redirect to the original URL',
      '1) Generate unique short codes','1) Generate unique short codes','2) Make redirects fast','Final Design',
    ]);
    assert.ok(await notes.locator('li').nth(1).evaluate(e=>parseFloat(getComputedStyle(e).marginTop)<=4));
    assert.equal(await notes.evaluate(e=>getComputedStyle(e).lineHeight),'24px');
    for(const img of await notes.locator('img').all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate(i=>i.decode());
      assert.ok(await img.evaluate(i=>i.naturalWidth>0&&i.getBoundingClientRect().width>0));
    }
    const [diagramPage]=await Promise.all([page.waitForEvent('popup'),notes.locator('figure a').last().click()]);
    await diagramPage.waitForURL('**/notes/bitly/08.svg*');
    await diagramPage.waitForLoadState('domcontentloaded');
    assert.ok(diagramPage.url().includes('notes/bitly/08.svg'));
    await diagramPage.close();
    await page.evaluate(()=>window.scrollTo(0,0));
    if(process.env.QA_SCREENSHOTS)await page.screenshot({path:path.join(process.env.QA_SCREENSHOTS,'bitly-condensed.png')});
    await page.getByRole('link',{name:'Full article',exact:true}).click();
    let frame=await ready();
    assert.equal(await frame.locator('#markdown img').count(),8);
    assert.ok(await frame.getByRole('button',{name:/^Bad Solution:/}).count()>0);
    assert.equal(await frame.getByRole('button',{name:/^Bad Solution:/}).first().getAttribute('aria-expanded'),'false');
    assert.equal(await frame.getByRole('button',{name:/^Great Solution:/}).first().getAttribute('aria-expanded'),'true');
    const scalingReadsLink = await assertPatternHref(frame, 'scaling-reads');
    await scalingReadsLink.click();
    await page.waitForURL(/#\/system-design\/scaling-reads\?view=full$/);
    await ready();
    await page.getByRole('link',{name:'Practice reference · 30',exact:true}).click();
    await page.getByRole('heading',{name:'System Design Reference',exact:true}).waitFor();
    await go('/system-design/not-a-page');
    await page.getByText('Article not found.',{exact:true}).waitFor();
    const broken='**/02-dropbox.html*';
    await page.route(broken,route=>route.fulfill({status:404,contentType:'text/html',body:'<h1>Missing</h1>'}));
    await go('/system-design/dropbox?view=full');
    await page.getByRole('alert').waitFor();
    await page.unroute(broken);
    await page.getByRole('button',{name:'Try again',exact:true}).click();
    frame=await ready();
    // Hello Interview names this pattern "large-blobs"; the app uses "handling-large-blobs".
    const blobsLink = await assertPatternHref(frame, 'handling-large-blobs');
    const [patternPage] = await Promise.all([
      page.context().waitForEvent('page'),
      blobsLink.click({ button: 'middle' }),
    ]);
    await patternPage.waitForURL(new URL('#/system-design/handling-large-blobs?view=full', base).href);
    await patternPage.getByRole('heading', { name: 'Handling Large Blobs', exact: true }).waitFor();
    assert.equal(new URL(page.url()).hash, '#/system-design/dropbox?view=full');
    await patternPage.close();

    // A copied link from the standalone HTML must work without the iframe's click handler.
    await page.goto(new URL('system-design/hello-interview/02-dropbox.html', base).href);
    await assertPatternHref(page, 'handling-large-blobs');
    for(const article of articles) {
      await go(`/system-design/${article.slug}`);
      frame=await ready();
      await page.waitForFunction(()=>[...document.querySelector('iframe').contentDocument.querySelectorAll('#markdown img')].every(i=>i.complete));
      const check=await page.locator('iframe').evaluate(f=>{
        const d=f.contentDocument,r=d.querySelector('#markdown'),imgs=[...r.querySelectorAll('img')];
        const accordionErrors=[...r.querySelectorAll('button[aria-expanded][aria-controls]')].filter(button=>{
          const label=button.textContent.trim(),panel=d.getElementById(button.getAttribute('aria-controls'));
          const expanded=/^(Bad|Good|Great) Solution\b/i.test(label)?/^Great Solution\b/i.test(label):true;
          return !panel || button.getAttribute('aria-expanded')!==String(expanded) || panel.hidden===expanded;
        }).map(button=>button.textContent.trim());
        return {text:r.innerText.length,images:imgs.length,missing:imgs.filter(i=>!i.naturalWidth).length,accordionErrors,
          excluded:[...r.querySelectorAll('h1,h2,h3,h4,h5,h6,p')].some(e=>/^(What is Expected at Each Level|Test Your Knowledge|Try it yourself first|Watch Video Walkthrough)/i.test(e.textContent.trim()))};
      });
      assert.ok(check.text>1000,article.title);
      assert.equal(check.images,article.imageCount,article.title);
      assert.equal(check.missing,0,article.title);
      assert.deepEqual(check.accordionErrors,[],article.title+' accordion defaults');
      const toggleErrors=await page.locator('iframe').evaluate(f=>{
        const d=f.contentDocument;
        return [...d.querySelectorAll('#markdown button[aria-expanded][aria-controls]')].filter(button=>{
          const panel=d.getElementById(button.getAttribute('aria-controls'));
          const before=button.getAttribute('aria-expanded');
          button.click();
          const changed=button.getAttribute('aria-expanded')!==before && panel.hidden===(before==='true');
          button.click();
          return !changed || button.getAttribute('aria-expanded')!==before || panel.hidden!==(before==='false');
        }).map(button=>button.textContent.trim());
      });
      assert.deepEqual(toggleErrors,[],article.title+' accordions toggle both ways');
      assert.equal(check.excluded,false,article.title);
      await page.setViewportSize({width:390,height:844});
      await page.waitForFunction(()=>{const f=document.querySelector('iframe');return f.contentDocument.documentElement.scrollHeight<=f.clientHeight+1;});
      assert.ok(await page.locator('iframe').evaluate(f=>f.contentDocument.documentElement.scrollWidth<=f.clientWidth+1),article.title+' full article mobile');
      await page.setViewportSize({width:1280,height:900});
    }
    let noteImages=0;
    for(const article of articles) {
      await go(`/system-design/${article.slug}?view=condensed`);
      const note=page.locator(`[aria-label="${article.title} condensed notes"]`);
      await note.waitFor();
      const expected=JSON.parse(fs.readFileSync(path.join(root,'src/data/system-design-notes',article.slug+'.json'),'utf8'));
      assert.deepEqual(await note.locator('h3,h4').allTextContents(),expected.sections.map(s=>s.title),article.title);
      assert.deepEqual(await note.locator('li').allTextContents(),expected.sections.flatMap(s=>[
        ...s.points.map(p=>'-'+p),
        ...s.flows.flatMap(flow=>flow.steps.map((step,i)=>`-${i+1}. ${step}`)),
      ]),article.title);
      const flows=expected.sections.flatMap(s=>s.flows);
      assert.ok(flows.length>0,article.title+' has process flows');
      assert.equal(await note.locator('[data-category-legend]').count(),5,article.title+' color key');
      assert.ok(await note.locator('[data-concept]').count()>0,article.title+' component colors');
      const components=await note.locator('[data-concept]').evaluateAll(items=>items.map(e=>({key:e.dataset.concept,category:e.dataset.category,text:e.textContent})));
      for(const component of components)assert.equal(component.category,componentRoles[component.key],article.title+' / '+component.text);
      for(const component of components) {
        if(/^counters?$/i.test(component.text))assert.equal(article.slug,'bitly','Ordinary counter fields stay plain');
        if(/^watcher$/i.test(component.text))assert.equal(article.slug,'job-scheduler','Watcher identifies the scheduler component');
        if(/^agents?$/i.test(component.text))assert.equal(article.slug,'metrics-monitoring','Agent identifies the metrics collector');
      }
      for(const theme of ['light','dark']) {
        await page.evaluate(t=>document.documentElement.classList.toggle('light',t==='light'),theme);
        const mismatches=await note.evaluate(root=>{
          const colors=e=>{const s=getComputedStyle(e);return s.backgroundColor+'/'+s.color;};
          const key=Object.fromEntries([...root.querySelectorAll('[data-category-legend]')].map(e=>[e.dataset.categoryLegend,colors(e)]));
          return [...root.querySelectorAll('[data-concept]')].filter(e=>colors(e)!==key[e.dataset.category]).map(e=>e.textContent);
        });
        assert.deepEqual(mismatches,[],article.title+' '+theme+' colors match the legend');
      }
      assert.equal(await note.getByRole('group').count(),flows.length,article.title);
      for(const flow of flows) {
        const group=note.getByRole('group',{name:flow.title+' process',exact:true});
        assert.deepEqual(await group.locator('li').allTextContents(),flow.steps.map((step,i)=>`-${i+1}. ${step}`),article.title+' / '+flow.title);
        assert.deepEqual(await group.locator('img').evaluateAll(items=>items.map(img=>new URL(img.src).pathname.split('/').pop())),flow.diagramFilenames||[],article.title+' / '+flow.title+' diagrams');
      }
      const download=await page.request.get(new URL(`system-design/notes/${article.slug}.txt`,base).href);
      assert.ok(download.ok(),article.title+' text download');
      const downloadText=await download.text();
      for(const flow of flows) assert.ok(downloadText.includes('Process: '+flow.title),article.title+' downloaded process');
      const images=note.locator('img');
      assert.equal(await images.count(),article.imageCount+(article.slug==='postgresql'?1:0),article.title);
      for(const img of await images.all()) { await img.scrollIntoViewIfNeeded(); await img.evaluate(i=>i.decode()); }
      noteImages+=await images.count();
      await page.setViewportSize({width:390,height:844});
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),article.title+' mobile');
      assert.ok(await images.evaluateAll(items=>items.every(i=>i.getBoundingClientRect().right<=innerWidth+1)),article.title+' diagrams');
      if(process.env.QA_SCREENSHOTS) {
        await page.evaluate(()=>window.scrollTo(0,0));
        await page.screenshot({path:path.join(process.env.QA_SCREENSHOTS,'notes-'+article.slug+'.png')});
      }
      await page.setViewportSize({width:1280,height:900});
    }
    assert.equal(noteImages,497);
    await page.setViewportSize({width:390,height:844});
    await go('/system-design/bitly?view=condensed');
    await page.locator('[aria-label="Bitly condensed notes"]').waitFor();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    for(const img of await page.locator('[aria-label="Bitly condensed notes"] img').all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate(i=>i.decode());
      assert.ok(await img.evaluate(i=>i.getBoundingClientRect().right<=innerWidth+1));
    }
    if(process.env.QA_SCREENSHOTS)await page.screenshot({path:path.join(process.env.QA_SCREENSHOTS,'bitly-final-diagram-mobile.png')});
    await page.evaluate(()=>window.scrollTo(0,0));
    if(process.env.QA_SCREENSHOTS)await page.screenshot({path:path.join(process.env.QA_SCREENSHOTS,'bitly-mobile.png')});
    await go('/system-design');
    await page.getByRole('searchbox').waitFor();
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    await go('/system-design/redis?view=full');
    await ready();
    assert.ok(await page.locator('iframe').evaluate(f=>f.contentDocument.documentElement.scrollWidth<=f.clientWidth+1));
    assert.deepEqual(errors,[]);
    console.log(JSON.stringify({passed:true,articles:articles.length,images:articles.reduce((n,a)=>n+a.imageCount,0),checks:['full article first and selected by default','filters','Numbers to Know reference tables without JavaScript','Numbers to Know flashcard and swipe source passages','plain hyphen notes','full article','internal article links','legacy reference','unknown route','load failure and retry','50 full readers','50 condensed readers','ordered process flows and text downloads','497 note diagrams','component roles and scoped aliases','light and dark color keys','mobile overflow']}));
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
