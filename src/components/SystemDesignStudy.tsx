import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

type Mode = 'flashcards' | 'swipe';
type Source = { passage: number; passages?: number[] };
type Card = Source & { id: string; question: string; answer: string };
type SwipePoint = Source & { id: string; statement: string };
type SwipeDeck = { revision: string; points: SwipePoint[] };
type Deck = { revision: string; cards: Card[] };
type StudyProps = { slug: string; title: string; mode: Mode };
type SessionProps<T> = { slug: string; deck: T; storageKey: string };

const loadDecks = import.meta.glob<Deck>('../data/system-design-study/decks/*.json', { import: 'default' });
const loadSwipeDecks = import.meta.glob<SwipeDeck>('../data/system-design-study/swipe/*.json', { import: 'default' });
const panel = 'overflow-hidden rounded-xl border border-gray-700 bg-gray-900 light:border-gray-300 light:bg-white';
const muted = 'text-sm text-gray-400 light:text-gray-600';
const heading = 'break-words text-xl font-semibold leading-snug text-white sm:text-2xl light:text-gray-900';
const button = 'min-h-11 flex-1 rounded-lg px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400';
const primary = button + ' bg-blue-600 text-white hover:bg-blue-700';
const secondary = button + ' border border-gray-600 text-gray-200 hover:bg-gray-800 disabled:cursor-default disabled:opacity-40 light:border-gray-300 light:text-gray-800 light:hover:bg-gray-100';

function readSaved(key: string): unknown {
  try { return JSON.parse(window.localStorage.getItem(key) || 'null'); }
  catch { return null; }
}

function save(key: string, value: unknown) {
  try { window.localStorage.setItem(key, JSON.stringify(value)); }
  catch { /* Continue the session in memory if browser storage is unavailable. */ }
}

function SourceLinks({ card, slug, linkTabIndex }: { card: Source; slug: string; linkTabIndex?: number }) {
  const passages = card.passages ?? [card.passage];
  return <div className="flex flex-wrap items-center gap-x-4">
    {passages.map((passage, i) => <Link key={passage} tabIndex={linkTabIndex}
      to={`/system-design/${slug}?view=full&passage=${passage}`}
      aria-label={i ? `Read source passage ${i + 1}` : undefined}
      className="inline-block py-1 text-sm font-medium text-blue-400 underline decoration-blue-400/50 underline-offset-4 hover:decoration-current light:text-blue-700">
      {i ? `Passage ${i + 1}` : 'Read source passage'}
    </Link>)}
  </div>;
}

type Review = { ids: string[]; queue: string[]; revealed: boolean };

function restoreReview(key: string, ids: string[]): Review {
  const fresh = { ids, queue: ids, revealed: false };
  const stored = readSaved(key);
  if (!stored || typeof stored !== 'object') return fresh;
  const data = stored as Partial<Review>;
  const queue = data.queue;
  const previousIds = data.ids;
  if (!Array.isArray(queue) || !Array.isArray(previousIds) || typeof data.revealed !== 'boolean') return fresh;
  const valid = new Set(ids);
  if (new Set(queue).size !== queue.length || !previousIds.every(id => typeof id === 'string') ||
      !queue.every(id => typeof id === 'string' && previousIds.includes(id))) return fresh;
  // Keep the pending order, and offer newly added source points even after a completed session.
  const pending = queue.filter(id => valid.has(id));
  const updated = [...pending, ...ids.filter(id => !previousIds.includes(id))];
  return { ids, queue: updated, revealed: !!updated[0] && updated[0] === queue[0] && data.revealed };
}

function Flashcards({ slug, deck, storageKey }: SessionProps<Deck>) {
  const [review, setReview] = useState(() => restoreReview(storageKey, deck.cards.map(card => card.id)));
  const card = deck.cards.find(item => item.id === review.queue[0]);
  const question = useRef<HTMLHeadingElement>(null);
  const answer = useRef<HTMLDivElement>(null);
  const focusNext = useRef<'question' | 'answer' | null>(null);

  useEffect(() => { save(storageKey, review); }, [storageKey, review]);
  useLayoutEffect(() => {
    if (focusNext.current) {
      const target = focusNext.current === 'answer' ? answer.current : question.current;
      target?.focus({ preventScroll: true });
      focusNext.current = null;
    }
  }, [review]);

  function grade(again: boolean) {
    focusNext.current = 'question';
    setReview(current => {
      if (!current.revealed || !current.queue.length) return current;
      const [first, ...remaining] = current.queue;
      if (again) remaining.push(first);
      return { ...current, queue: remaining, revealed: false };
    });
  }

  if (!card) return <div className={panel + ' space-y-5 p-6 sm:p-8'}>
    <h3 ref={question} tabIndex={-1} className={heading}>Deck complete</h3>
    <p className={muted}>You marked all {deck.cards.length} cards as learned.</p>
    <button type="button" className={primary} onClick={() => {
      focusNext.current = 'question';
      setReview({ ...review, queue: review.ids, revealed: false });
    }}>Study again</button>
  </div>;

  return <section aria-label="Flashcards" className={panel + ' flex min-h-72 flex-col gap-5 p-5 sm:p-8'}>
    <p role="status" className={muted}>{review.queue.length} to review · {review.ids.length} cards</p>
    <h3 tabIndex={-1} ref={question} className={heading}>{card.question}</h3>
    {review.revealed && <div ref={answer} tabIndex={-1} role="group" aria-label="Answer" className="space-y-4">
      <p className="whitespace-pre-line break-words text-base leading-relaxed text-gray-200 light:text-gray-800">{card.answer}</p>
      <SourceLinks slug={slug} card={card} />
    </div>}
    <div className="mt-auto flex gap-3 pt-3">
      {review.revealed ? <>
        <button type="button" className={secondary} onClick={() => grade(true)}>Again</button>
        <button type="button" className={primary} onClick={() => grade(false)}>Got it</button>
      </> : <button type="button" className={primary} onClick={() => {
        focusNext.current = 'answer';
        setReview(current => ({ ...current, revealed: true }));
      }}>Show answer</button>}
    </div>
  </section>;
}

function SwipeReview({ slug, deck, storageKey }: SessionProps<SwipeDeck>) {
  const [index, setIndex] = useState(() => {
    const saved = readSaved(storageKey);
    return Math.max(0, deck.points.findIndex(card => card.id === saved));
  });
  const initial = useRef(index);
  const panelRef = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const pages = useRef<(HTMLElement | null)[]>([]);
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const sizePanel = () => {
      // Leave the thumb controls in view below the article toolbar, including when its links wrap.
      panel.style.setProperty('--study-panel-top', Math.max(0, panel.getBoundingClientRect().top) + 'px');
    };
    sizePanel();
    const frame = requestAnimationFrame(sizePanel);
    window.addEventListener('resize', sizePanel);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', sizePanel);
    };
  }, []);
  useLayoutEffect(() => {
    const page = pages.current[initial.current];
    if (viewport.current && page) viewport.current.scrollTop = page.offsetTop;
  }, []);
  useEffect(() => { save(storageKey, deck.points[index].id); }, [storageKey, index, deck]);

  function goTo(position: number) {
    const next = Math.max(0, Math.min(position, deck.points.length - 1));
    const page = pages.current[next];
    if (page && viewport.current) {
      viewport.current.scrollTop = page.offsetTop;
      setIndex(next);
    }
  }

  function trackScroll() {
    const area = viewport.current;
    if (!area) return;
    // A long point can exceed one screen. Count it until the next point occupies the middle.
    const middle = area.scrollTop + area.clientHeight / 2;
    const next = pages.current.findIndex(page => page && page.offsetTop > middle);
    setIndex(next === -1 ? deck.points.length - 1 : Math.max(0, next - 1));
  }

  return <section ref={panelRef} aria-label="Swipe review" className={panel + ' flex h-[clamp(15rem,calc(100svh_-_var(--study-panel-top,16rem)_-_max(1rem,env(safe-area-inset-bottom))),36rem)] flex-col sm:h-auto'}>
    <div className="flex shrink-0 flex-wrap items-center justify-between gap-x-3 gap-y-1 px-5 pt-4 sm:px-8">
      <p aria-live="polite" className={muted}>Point {index + 1} of {deck.points.length}</p>
      <p className={muted}>Swipe up for the next point</p>
    </div>
    <div ref={viewport} tabIndex={0} role="region" aria-label="Study points" onScroll={trackScroll}
      onKeyDown={event => {
        if (event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
          event.preventDefault();
          goTo(index + (event.key === 'ArrowDown' ? 1 : -1));
        }
      }}
      className="relative mt-3 min-h-0 flex-1 snap-y snap-mandatory overflow-y-auto overscroll-y-contain outline-offset-[-2px] focus-visible:outline-blue-400 sm:h-[clamp(14rem,50svh,30rem)] sm:flex-none">
      {deck.points.map((card, i) => <article key={card.id} ref={element => { pages.current[i] = element; }}
        aria-label={`Point ${i + 1}`} className="min-h-full snap-start snap-always space-y-4 px-5 py-3 sm:px-8">
        <p className="whitespace-pre-line break-words text-xl leading-relaxed text-white sm:text-2xl light:text-gray-900">{card.statement}</p>
        <SourceLinks slug={slug} card={card} linkTabIndex={i === index ? 0 : -1} />
      </article>)}
    </div>
    <div className="flex shrink-0 gap-3 border-t border-gray-800 p-4 sm:px-8 light:border-gray-200">
      <button type="button" className={secondary} disabled={index === 0} onClick={() => goTo(index - 1)}>Previous</button>
      {index < deck.points.length - 1
        ? <button type="button" className={primary} onClick={() => goTo(index + 1)}>Next point</button>
        : <button type="button" className={primary} onClick={() => goTo(0)}>Back to first point</button>}
    </div>
  </section>;
}

function ArticleDeck({ slug, title, mode }: StudyProps) {
  const [deck, setDeck] = useState<Deck | SwipeDeck | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    const load = mode === 'swipe'
      ? loadSwipeDecks[`../data/system-design-study/swipe/${slug}.json`]
      : loadDecks[`../data/system-design-study/decks/${slug}.json`];
    async function open() {
      try {
        const data = await load();
        if (!('points' in data ? data.points : data.cards).length) throw new Error('Empty study deck');
        if (active) setDeck(data);
      } catch {
        if (active) setFailed(true);
      }
    }
    void open();
    return () => { active = false; };
  }, [slug, mode, attempt]);

  if (failed) return <div className="space-y-3">
    <p role="alert">The study cards for {title} could not be loaded.</p>
    <button type="button" className={secondary} onClick={() => { setFailed(false); setAttempt(value => value + 1); }}>Try again</button>
  </div>;
  if (!deck) return <p role="status" className={muted}>Loading study cards…</p>;
  const storageKey = `system-design-study:v1:${slug}:${deck.revision}:${mode}`;
  return <div className="max-w-3xl">
    {'cards' in deck
      ? <Flashcards slug={slug} deck={deck} storageKey={storageKey} />
      : <SwipeReview slug={slug} deck={deck} storageKey={storageKey} />}
  </div>;
}

export default function SystemDesignStudy(props: StudyProps) {
  return <ArticleDeck key={`${props.slug}:${props.mode}`} {...props} />;
}
