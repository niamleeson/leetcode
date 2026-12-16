const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const root = path.resolve(__dirname, '../..');
const manifest = fs.readFileSync(path.join(root, 'src/data/system-design-articles.ts'), 'utf8');
const articles = JSON.parse(manifest.slice(manifest.indexOf('=') + 1, manifest.lastIndexOf('as const')));
// Keep these block indices in sync with the full-article reader’s source links.
const blockSelector = '.mdx-p, li, pre';
const normalize = s => s.replace(/\s+/gu, ' ').trim();
const segmenter = new Intl.Segmenter('en', { granularity: 'sentence' });

function readArticle(article) {
  const html = fs.readFileSync(path.join(root, 'public/system-design/hello-interview', article.filename), 'utf8');
  const dom = new JSDOM(html);
  const body = dom.window.document.querySelector('#markdown');
  const headings = [];
  const blocks = [];
  const tables = [];
  for (const el of body.querySelectorAll('h1,h2,h3,h4,h5,h6,table,' + blockSelector)) {
    const text = normalize(el.textContent);
    if (/^H[1-6]$/.test(el.tagName)) {
      const depth = Number(el.tagName.slice(1));
      headings.length = depth - 1;
      headings.push(text);
    } else if (el.tagName === 'TABLE') {
      // Rows are addressable, with one readable cell separator even when the source HTML has no whitespace.
      const sentences = Array.from(el.rows, row => Array.from(row.cells, cell => normalize(cell.textContent)).join(' | '));
      tables.push({ section: headings.filter(Boolean), text: sentences.join(' '), sentences,
        tag: el.tagName, nested: false, inCode: false, order: blocks.length + tables.length });
    } else {
      const sentences = Array.from(segmenter.segment(text), s => s.segment.trim());
      blocks.push({ section: headings.filter(Boolean), text, sentences, tag: el.tagName,
        nested: !!el.querySelector(blockSelector), inCode: el.tagName === 'PRE', order: blocks.length + tables.length });
    }
  }
  dom.window.close();
  // Append tables so adding them never shifts an existing paragraph, list, or code passage ID.
  return blocks.concat(tables);
}

// References are block.sentence[-end], joined with + for points supported by multiple excerpts.
function sourceFor(ref, blocks, slug, allowStructured = false) {
  const pieces = ref.split('+').map(part => {
    const match = /^(\d+)\.(\d+)(?:-(\d+))?$/.exec(part);
    if (!match) throw Error(slug + ': invalid reference: ' + part);
    const i = Number(match[1]);
    const first = Number(match[2]);
    const end = Number(match[3] ?? match[2]);
    const block = blocks[i];
    if (!block || first < 1 || end < first || end > block.sentences.length || block.nested || ((block.inCode || block.tag === 'TABLE') && !allowStructured)) {
      throw Error(slug + ': invalid source passage: ' + part);
    }
    return { i, first, end, text: block.sentences.slice(first - 1, end).join(' ') };
  });
  const passages = [...new Set(pieces.map(p => p.i))];
  const sentences = new Set();
  for (const { i, first, end } of pieces) {
    for (let j = first; j <= end; j++) sentences.add(`${i}.${j}`);
  }
  return {
    excerpt: pieces.map(p => p.text).join('\n\n'),
    sourceKey: [...sentences].sort().join('+'),
    firstSentence: pieces[0].first,
    links: { passage: passages[0], ...(passages.length > 1 ? { passages } : {}) },
  };
}

function planLines(plan) {
  return plan.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
}

function makeDecks(article, blocks, flashPlan, swipePlan) {
  const cards = [];
  const ordered = [];
  const sources = new Set();
  const statements = new Set();
  const questions = new Set();
  const answers = new Set();
  const { slug, title } = article;

  function addPoint(id, statement, source) {
    if (!statement.trim() || statement.includes('?')) throw Error(slug + ': swipe points must be statements: ' + id);
    const normalized = normalize(statement).toLowerCase();
    if (statements.has(normalized)) throw Error(slug + ': duplicate swipe statement: ' + id);
    if (sources.has(source.sourceKey)) throw Error(slug + ': duplicate swipe source: ' + id);
    statements.add(normalized);
    sources.add(source.sourceKey);
    ordered.push({ point: { id, statement, ...source.links }, sentence: source.firstSentence });
  }

  for (const line of planLines(flashPlan)) {
    const [ref, question, ...statementParts] = line.split('|');
    const statement = statementParts.length ? statementParts.join('|') : undefined;
    if (!question?.endsWith('?') || questions.has(question)) throw Error(slug + ': invalid or duplicate question: ' + line);
    const source = sourceFor(ref, blocks, slug);
    const answer = source.excerpt;
    if (answers.has(answer)) throw Error(slug + ': duplicate answer: ' + ref);
    questions.add(question);
    answers.add(answer);
    const sections = blocks[source.links.passage].section.filter(s => s !== title && !/^(Approach|Challenges)$/i.test(s));
    cards.push({ id: ref, question, answer, ...(statement ? { statement } : {}), section: sections.at(-1) || title, ...source.links });
    addPoint(ref, statement ?? answer, source);
  }
  const supplements = planLines(swipePlan);
  if (!cards.length || !supplements.length) throw Error(slug + ': empty study plan');
  for (const line of supplements) {
    const [ref, ...statementParts] = line.split('|');
    const source = sourceFor(ref, blocks, slug, statementParts.length > 0);
    addPoint('swipe:' + ref, statementParts.length ? statementParts.join('|') : source.excerpt, source);
  }
  ordered.sort((a, b) => blocks[a.point.passage].order - blocks[b.point.passage].order || a.sentence - b.sentence);
  return { cards, points: ordered.map(entry => entry.point) };
}

if (require.main === module) {
  const out = path.join(root, 'src/data/system-design-study');
  const check = process.argv.includes('--check');
  const files = new Map();
  let cardCount = 0;
  let pointCount = 0;
  for (const article of articles) {
    const { slug } = article;
    // Saved study progress uses the original article revision. Local link edits keep that progress.
    const revision = article.sourceRevision ?? article.revision;
    const readPlan = folder => fs.readFileSync(path.join(__dirname, folder, slug + '.txt'), 'utf8');
    const { cards, points } = makeDecks(article, readArticle(article), readPlan('study'), readPlan('swipe'));
    files.set(path.join(out, 'decks', slug + '.json'), JSON.stringify({ revision, cards }) + '\n');
    files.set(path.join(out, 'swipe', slug + '.json'), JSON.stringify({ revision, points }) + '\n');
    cardCount += cards.length;
    pointCount += points.length;
  }
  for (const folder of ['decks', 'swipe']) {
    const dir = path.join(out, folder);
    if (!check) fs.mkdirSync(dir, { recursive: true });
    for (const filename of fs.readdirSync(dir)) {
      if (filename.endsWith('.json') && !files.has(path.join(dir, filename))) throw Error('Obsolete study deck: ' + path.join(dir, filename));
    }
  }
  for (const [file, result] of files) {
    if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === result) continue;
    if (check) throw Error('Missing or stale study deck: ' + file);
    fs.writeFileSync(file, result);
  }
  console.log(`${cardCount} flashcards and ${pointCount} swipe points checked against ${articles.length} full articles.`);
}
module.exports = { articles, readArticle, makeDecks };
