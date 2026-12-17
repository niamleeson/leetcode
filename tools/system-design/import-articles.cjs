const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { indexArticleTargets, localizeArticleLinks } = require('./localize-article-links.cjs');

const source = process.argv[2];
if (!source) throw new Error('Usage: node tools/system-design/import-articles.cjs <export-directory>');
const root = path.resolve(__dirname, '../..');
const manifest = JSON.parse(fs.readFileSync(path.join(source, 'verification.json'), 'utf8'));
const output = path.join(root, 'public/system-design/hello-interview');
const revisionOf = contents => crypto.createHash('sha256').update(contents).digest('hex').slice(0, 12);
const pages = manifest.pages.filter(page => page.name !== 'Numbers to Know');
const numbers = manifest.pages.filter(page => page.name === 'Numbers to Know');
if (pages.length !== 49 || numbers.length > 1) throw Error('Expected 49 base articles and at most one Numbers to Know export.');
const articles = [...pages, ...numbers].map((page, index) => {
  const check = page.audit;
  if (!check.textMatchesSource || check.missingImages.length || check.excludedSectionsRemaining.length || check.closedAccordions) {
    throw new Error(`Source verification failed: ${page.name}`);
  }
  return {
    slug: page.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    title: page.name,
    category: page.name === 'Numbers to Know' ? 'Core concepts' : index < 32 ? 'Question breakdowns' : index < 39 ? 'Patterns' : 'Key technologies',
    filename: page.filename,
    sourceUrl: page.url,
    imageCount: check.imageCount,
  };
});
if (new Set(articles.map(a => a.slug)).size !== articles.length) throw Error('Duplicate article slug.');

const sources = articles.map(article => ({
  article, sourceHtml: fs.readFileSync(path.join(source, article.filename), 'utf8'),
}));
// The original 49-page export predates the separate Core concepts export.
const registry = path.join(root, 'src/data/system-design-articles.ts');
if (!numbers.length) {
  const data = fs.readFileSync(registry, 'utf8');
  const current = JSON.parse(data.slice(data.indexOf('=') + 1, data.lastIndexOf('as const')));
  const { revision, ...article } = current.find(item => item.slug === 'numbers-to-know');
  const sourceHtml = fs.readFileSync(path.join(output, article.filename), 'utf8');
  if (revisionOf(sourceHtml) !== revision) throw Error('Unexpected change to the Numbers to Know export.');
  sources.unshift({ article, sourceHtml });
} else {
  sources.unshift(sources.pop());
}
const targets = indexArticleTargets(sources);
const documents = sources.map(({ article, sourceHtml }) => {
  const html = localizeArticleLinks(sourceHtml, article, targets);
  const { imageCount, ...metadata } = article;
  const sourceRevision = html === sourceHtml ? {} : { sourceRevision: revisionOf(sourceHtml) };
  return { html, article: { ...metadata, ...sourceRevision, revision: revisionOf(html), imageCount } };
});

fs.mkdirSync(output, { recursive: true });
for (const { article, html } of documents) fs.writeFileSync(path.join(output, article.filename), html);
fs.writeFileSync(registry, 'export const systemDesignArticles = ' + JSON.stringify(documents.map(doc => doc.article), null, 2) + ' as const;\n');
fs.copyFileSync(path.join(root, 'src/data/bitly-condensed.txt'), path.join(root, 'public/system-design/bitly-condensed.txt'));
require('./extract-bitly-diagrams.cjs').extractBitlyDiagrams();
console.log(`Imported ${documents.length} articles with ${documents.reduce((n, d) => n + d.article.imageCount, 0)} embedded images.`);
