const { JSDOM } = require('jsdom');

const absolute = /^[a-z][a-z\d+.-]*:/i;
const urlAttributes = ['href', 'src', 'poster', 'action', 'formaction', 'cite', 'background', 'longdesc', 'data', 'data-src', 'xlink:href'];
const escapeAttribute = text => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const blockSelector = '.mdx-p, li, pre';
const sectionAliases = new Map([
  ['dynamodb#global-secondary-indexes', 'secondary-indexes'],
  ['redis#redis-for-pubsub', 'redis-for-pub-sub'],
  ['fb-live-comments#2-viewers-can-see-all-comments-in-near-real-time-as-they-are-posted', '1-how-can-we-ensure-comments-are-broadcasted-to-viewers-in-real-time'],
]);

// Match each reference to the relevant section or list item in Numbers to Know.
const numbersSections = new Map([
  ['scaling-reads', 'database-reads'],
  ['scaling-writes', 'modern-hardware-limits'],
  ['payment-system', 'broker-throughput'],
  ['youtube-top-k', 'database-writes'],
]);

function sourcePath(address) {
  return address.origin + address.pathname.replace(/\/+$/, '');
}

function indexArticleTargets(documents) {
  const targets = new Map();
  for (const { article, sourceHtml } of documents) {
    const dom = new JSDOM(sourceHtml);
    try {
      const body = dom.window.document.querySelector('#markdown');
      if (!body) throw Error(`Missing article content in ${article.filename}`);
      // The reader appends tables after its paragraph, list and code passage IDs.
      const blocks = [...body.querySelectorAll(blockSelector), ...body.querySelectorAll('table')];
      const passages = new Map();
      for (const section of body.querySelectorAll('[id]')) {
        const first = section.closest(blockSelector) || section.querySelector(blockSelector) ||
          blocks.find(block => section.compareDocumentPosition(block) & dom.window.Node.DOCUMENT_POSITION_FOLLOWING);
        const index = blocks.indexOf(first);
        if (index >= 0 && !passages.has(section.id)) passages.set(section.id, index);
      }
      const route = `../../#/system-design/${article.slug}?view=full`;
      const target = { article, passages, route };
      targets.set(sourcePath(new URL(article.sourceUrl)), target);
      if (article.slug === 'numbers-to-know') {
        targets.set('https://www.hellointerview.com/learn/system-design/deep-dives/numbers-to-know', target);
      }
    } finally {
      dom.window.close();
    }
  }
  return targets;
}

function articleRoute(address, target, fromSlug) {
  if (address.search) return;
  const { route } = target;
  if (target.article.slug === 'numbers-to-know' &&
      (!address.hash || (fromSlug === 'youtube-top-k' && address.hash === '#databases'))) {
    const section = numbersSections.get(fromSlug);
    if (section) {
      const passage = target.passages.get(section);
      if (passage === undefined) throw Error('Missing Numbers to Know section: ' + section);
      return `${route}&passage=${passage}`;
    }
  }
  if (!address.hash) return route;
  let section;
  try {
    section = decodeURIComponent(address.hash.slice(1));
  } catch {
    return;
  }
  const passage = target.passages.get(section) ??
    target.passages.get(sectionAliases.get(`${target.article.slug}#${section}`));
  if (passage !== undefined) return `${route}&passage=${passage}`;
}

function localizeArticleLinks(html, article, targets) {
  const dom = new JSDOM(html, { url: article.sourceUrl, includeNodeLocations: true });
  try {
    const doc = dom.window.document;
    const localLinks = new Set();
    const edits = [];
    function replaceAttribute(element, name, value) {
      const location = dom.nodeLocation(element).attrs[name];
      edits.push({ ...location, text: `${name}="${escapeAttribute(value)}"` });
    }
    for (const anchor of doc.querySelectorAll('a')) {
      const href = anchor.getAttribute('href');
      const isLocal = href?.startsWith('../../#/system-design/');
      const address = href && URL.canParse(href, doc.baseURI) ? new URL(href, doc.baseURI) : null;
      const target = address && targets.get(sourcePath(address));
      const route = target && articleRoute(address, target, article.slug);
      const isPatternCta = anchor.textContent.replace(/\s+/g, ' ').trim().toLowerCase() === 'learn this pattern';
      const localPattern = isLocal && isPatternCta && [...targets.values()].some(item =>
        item.route === href && item.article.category === 'Patterns');
      if (isPatternCta && !localPattern && (!route || target.article.category !== 'Patterns')) {
        throw Error(`Unknown Learn This Pattern destination in ${article.filename}: ${href}`);
      }
      if (route && !isLocal) replaceAttribute(anchor, 'href', route);
      if (route || isLocal) localLinks.add(anchor);
    }
    if (!localLinks.size) return html;

    // The export's remote base would send a relative app link to Hello Interview.
    // Keep other relative references pointing at their original destinations.
    const base = doc.querySelector('base[href]');
    if (base) {
      const baseUrl = doc.baseURI;
      for (const el of doc.querySelectorAll('*')) {
        if (el.tagName === 'BASE') continue;
        for (const name of urlAttributes) {
          if (!el.hasAttribute(name) || (name === 'href' && localLinks.has(el)) ||
              (name === 'data' && el.tagName !== 'OBJECT')) continue;
          const reference = el.getAttribute(name);
          if (!absolute.test(reference.trim())) replaceAttribute(el, name, new URL(reference, baseUrl).href);
        }
        // These verified, self-contained exports embed their images and styles.
        // Reject new compound relative references rather than silently changing their base.
        for (const name of ['srcset', 'imagesrcset']) {
          if (el.hasAttribute(name) && !el.getAttribute(name).split(/\s*,\s*/).every(part => absolute.test(part.trim()))) {
            throw Error(`Check relative ${name} before removing the source base in ${article.filename}`);
          }
        }
        const css = el.tagName === 'STYLE' ? el.textContent : el.getAttribute('style');
        if (css) {
          for (const match of css.matchAll(/url\(\s*["']?([^"'\s)]+)|@import\s+["']([^"']+)["']/gi)) {
            if (!absolute.test(match[1] ?? match[2])) {
              throw Error(`Check relative CSS URL before removing the source base in ${article.filename}`);
            }
          }
        }
      }
      for (const node of doc.querySelectorAll('base[href]')) {
        const location = dom.nodeLocation(node);
        edits.push({ ...(node.attributes.length === 1 ? location : location.attrs.href), text: '' });
      }
    }
    // Keep the original body, inline diagrams and passage boundaries byte-for-byte.
    for (const edit of edits.sort((a, b) => b.startOffset - a.startOffset)) {
      html = html.slice(0, edit.startOffset) + edit.text + html.slice(edit.endOffset);
    }
    return html;
  } finally {
    dom.window.close();
  }
}

module.exports = { indexArticleTargets, localizeArticleLinks };
