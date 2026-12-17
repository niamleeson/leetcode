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
const articles = manifest.pages.map((page, index) => {
  const check = page.audit;
  if (!check.textMatchesSource || check.missingImages.length || check.excludedSectionsRemaining.length || check.closedAccordions) {
    throw new Error(`Source verification failed: ${page.name}`);
  }
  return {
    slug: page.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    title: page.name,
    category: index < 32 ? 'Question breakdowns' : index < 39 ? 'Patterns' : 'Key technologies',
    filename: page.filename,
    sourceUrl: page.url,
    imageCount: check.imageCount,
  };
});
if (articles.length !== 49 || new Set(articles.map(a => a.slug)).size !== 49) throw new Error('Expected 49 unique articles.');

const sources = articles.map(article => ({
  article, sourceHtml: fs.readFileSync(path.join(source, article.filename), 'utf8'),
}));
// This locally authored study guide is maintained independently of the 49 verified exports.
const numbersGuide = {
  slug: 'numbers-to-know',
  title: 'Numbers to Know',
  category: 'Core concepts',
  filename: '50-numbers-to-know.html',
  sourceUrl: 'https://www.hellointerview.com/learn/system-design/core-concepts/numbers-to-know',
  imageCount: 0,
};
sources.unshift({ article: numbersGuide, sourceHtml: fs.readFileSync(path.join(output, numbersGuide.filename), 'utf8') });
const targets = indexArticleTargets(sources);
const documents = sources.map(({ article, sourceHtml }) => {
  const html = localizeArticleLinks(sourceHtml, article, targets);
  const { imageCount, ...metadata } = article;
  const sourceRevision = html === sourceHtml ? {} : { sourceRevision: revisionOf(sourceHtml) };
  return { html, article: { ...metadata, ...sourceRevision, revision: revisionOf(html), imageCount } };
});

fs.mkdirSync(output, { recursive: true });
for (const { article, html } of documents) fs.writeFileSync(path.join(output, article.filename), html);
fs.writeFileSync(path.join(root, 'src/data/system-design-articles.ts'), 'export const systemDesignArticles = ' + JSON.stringify(documents.map(doc => doc.article), null, 2) + ' as const;\n');
fs.copyFileSync(path.join(root, 'src/data/bitly-condensed.txt'), path.join(root, 'public/system-design/bitly-condensed.txt'));
require('./extract-bitly-diagrams.cjs').extractBitlyDiagrams();
console.log(`Imported ${articles.length} articles plus the local study guide with ${articles.reduce((n, a) => n + a.imageCount, 0)} embedded images.`);
