import { useLayoutEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import readerStyles from './systemDesignNotebook.css?inline';

const route = '/system-design/notebook';
const file = import.meta.env.BASE_URL + 'system-design/notebook';
const linkTo = (id: string) => id === 'contents' ? route : route + '?lesson=' + encodeURIComponent(id);

function jump(doc: Document, id: string) {
  const heading = doc.getElementById(id) ?? doc.getElementById('contents');
  if (!heading) return;
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: 'start' });
}

export default function SystemDesignNotebook() {
  const [query] = useSearchParams();
  const lesson = query.get('lesson') || 'contents';
  const navigate = useNavigate();
  const [book, setBook] = useState<Document | null>(null);
  const [failed, setFailed] = useState(false);

  // Keep the exported document's layout, diagram controls and print styles intact.
  // Only the frame scrolls. Its links belong to the app's history, not a second hash router.
  useLayoutEffect(() => {
    if (!book) return;
    const style = book.createElement('style');
    style.textContent = readerStyles;
    book.head.append(style);
    const syncTheme = () => book.documentElement.classList.toggle('dark', document.documentElement.classList.contains('dark'));
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    const links = book.querySelectorAll<HTMLAnchorElement>('a[href^="#"]');
    links.forEach(link => {
      const id = link.hash.slice(1);
      link.dataset.lesson = id;
      link.href = new URL('#' + linkTo(id), window.location.href).href;
      link.target = '_top';
    });
    return () => {
      observer.disconnect();
      style.remove();
      links.forEach(link => {
        link.setAttribute('href', '#' + link.dataset.lesson);
        link.removeAttribute('target');
        delete link.dataset.lesson;
      });
    };
  }, [book]);

  useLayoutEffect(() => {
    if (!book) return;
    jump(book, lesson);
    const select = (event: MouseEvent) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const id = (event.target as Element).closest<HTMLAnchorElement>('a[data-lesson]')?.dataset.lesson;
      if (!id) return;
      event.preventDefault();
      if (id === lesson) jump(book, id);
      else navigate(linkTo(id));
    };
    book.addEventListener('click', select);
    return () => book.removeEventListener('click', select);
  }, [book, lesson, navigate]);

  const action = 'flex min-h-10 items-center gap-1.5 rounded px-1.5 hover:text-white focus-visible:outline light:hover:text-gray-950';
  return (
    <section aria-label="System design notebook" className="fixed inset-0 z-30 flex flex-col bg-gray-950 light:bg-white">
      <nav aria-label="Notebook navigation" className="shrink-0 border-b border-gray-800 pl-14 pr-2 text-[13px] text-gray-300 sm:pr-14 sm:text-sm light:border-gray-200 light:text-gray-700">
        <div className="mx-auto flex h-16 max-w-[916px] items-center gap-1 sm:gap-3">
          <Link to="/system-design" className={action + ' mr-auto'}>
            <span aria-hidden="true">←</span> System Design
          </Link>
          <Link to={route} className={action} onClick={() => { if (book && lesson === 'contents') jump(book, 'contents'); }}>Contents</Link>
          <a href={file + '.pdf'} download="System-Design-Notebook.pdf" aria-label="Download notebook PDF" className={action}>
            <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 2v11m-4-4 4 4 4-4M3 13v4h14v-4"/>
            </svg>
            PDF
          </a>
        </div>
      </nav>
      {failed ? (
        <p role="alert" className="p-6 text-center">The notebook couldn't load. <a className="underline" href={file + '.html'}>Open the standalone page</a></p>
      ) : (
        <iframe
          title="System design lessons"
          className="min-h-0 w-full flex-1 border-0"
          src={file + '.html'}
          onLoad={event => {
            const doc = event.currentTarget.contentDocument;
            if (!doc?.querySelector('#contents nav')) setFailed(true);
            else setBook(doc);
          }}
        />
      )}
    </section>
  );
}
