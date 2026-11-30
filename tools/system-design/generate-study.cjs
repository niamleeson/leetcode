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
  for (const el of body.querySelectorAll('h1,h2,h3,h4,h5,h6,' + blockSelector)) {
    const text = normalize(el.textContent);
    if (/^H[1-6]$/.test(el.tagName)) {
      const depth = Number(el.tagName.slice(1));
      headings.length = depth - 1;
      headings.push(text);
    } else {
      const sentences = Array.from(segmenter.segment(text), s => s.segment.trim());
      blocks.push({ section: headings.filter(Boolean), text, sentences, tag: el.tagName,
        nested: !!el.querySelector(blockSelector), inCode: el.tagName === 'PRE' });
    }
  }
  dom.window.close();
  return blocks;
}

if (require.main === module) {
  const out = path.join(root, 'src/data/system-design-study/decks');
  if (!process.argv.includes('--check')) fs.mkdirSync(out, { recursive: true });
  let count = 0;
  for (const a of articles) {
    const blocks = readArticle(a);
    const plan = fs.readFileSync(path.join(__dirname, 'study', a.slug + '.txt'), 'utf8');
    const cards = [];
    const questions = new Set();
    const answers = new Set();
    for (const line of plan.trim().split('\n')) {
      // Each editor-selected reference is block.sentence[-end], joined with + for multiple excerpts.
      // The excerpt doubles as the swipe statement unless it needs context to stand on its own.
      const [ref, question, ...statementParts] = line.split('|');
      const statement = statementParts.length ? statementParts.join('|') : undefined;
      if (!question?.endsWith('?') || questions.has(question)) throw Error(a.slug + ': invalid or duplicate question: ' + line);
      const pieces = ref.split('+').map(part => {
        const m = /^(\d+)\.(\d+)(?:-(\d+))?$/.exec(part);
        if (!m) throw Error(a.slug + ': invalid reference: ' + part);
        const i = Number(m[1]);
        const first = Number(m[2]);
        const end = Number(m[3] ?? m[2]);
        const block = blocks[i];
        if (!block || first < 1 || end < first || end > block.sentences.length || block.nested || block.inCode) throw Error(a.slug + ': invalid source passage: ' + part);
        return { i, text: block.sentences.slice(first - 1, end).join(' ') };
      });
      const answer = pieces.map(p => p.text).join('\n\n');
      const point = statement ?? answer;
      if (!point.trim() || point.includes('?')) throw Error(a.slug + ': swipe points must be statements: ' + ref);
      if (answers.has(answer)) throw Error(a.slug + ': duplicate answer: ' + ref);
      questions.add(question);
      answers.add(answer);
      const passages = [...new Set(pieces.map(p => p.i))];
      const section = blocks[pieces[0].i].section.filter(s => s !== a.title && !/^(Approach|Challenges)$/i.test(s));
      cards.push({ id: ref, question, answer, ...(statement ? { statement } : {}), section: section.at(-1) || a.title, passage: passages[0], ...(passages.length > 1 ? { passages } : {}) });
    }
    const file = path.join(out, a.slug + '.json');
    const result = JSON.stringify({ revision: a.revision, cards }) + '\n';
    if (process.argv.includes('--check')) {
      if (fs.readFileSync(file, 'utf8') !== result) throw Error('Stale study deck: ' + a.slug);
    } else fs.writeFileSync(file, result);
    count += cards.length;
  }
  console.log(count + ' cards checked against the source passages in all ' + articles.length + ' full articles.');
}
module.exports = { articles, readArticle };
