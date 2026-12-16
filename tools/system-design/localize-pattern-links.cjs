const { JSDOM } = require('jsdom');

const absolute = /^[a-z][a-z\d+.-]*:/i;
const urlAttributes = ['href', 'src', 'poster', 'action', 'formaction', 'cite', 'background', 'longdesc', 'data', 'data-src', 'xlink:href'];
const escapeAttribute = text => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

function sourcePath(url) {
  const address = new URL(url);
  return address.origin + address.pathname.replace(/\/+$/, '');
}

function localizePatternLinks(html, article, articles) {
  const targets = new Map(articles.filter(item => item.category === 'Patterns').map(item =>
    [sourcePath(item.sourceUrl), `../../#/system-design/${item.slug}?view=full`]));
  const dom = new JSDOM(html, { url: article.sourceUrl, includeNodeLocations: true });
  try {
    const doc = dom.window.document;
    const ctas = [...doc.querySelectorAll('a')].filter(anchor =>
      anchor.textContent.replace(/\s+/g, ' ').trim().toLowerCase() === 'learn this pattern');
    if (!ctas.length) return html;
    const edits = [];
    function replaceAttribute(element, name, value) {
      const location = dom.nodeLocation(element).attrs[name];
      edits.push({ ...location, text: `${name}="${escapeAttribute(value)}"` });
    }
    const localLinks = new Set(targets.values());
    for (const cta of ctas) {
      const href = cta.getAttribute('href');
      if (localLinks.has(href)) continue;
      const target = href && targets.get(sourcePath(new URL(href, doc.baseURI)));
      if (!target) throw Error(`Unknown Learn This Pattern destination in ${article.filename}: ${href}`);
      replaceAttribute(cta, 'href', target);
    }

    // The export's remote base would send a relative app link to Hello Interview.
    // Keep other relative references pointing at their original destinations.
    const base = doc.querySelector('base[href]');
    if (base) {
      const baseUrl = doc.baseURI;
      const ctaSet = new Set(ctas);
      for (const el of doc.querySelectorAll('*')) {
        if (el.tagName === 'BASE') continue;
        for (const name of urlAttributes) {
          if (!el.hasAttribute(name) || (name === 'href' && ctaSet.has(el)) ||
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

module.exports = { localizePatternLinks };
