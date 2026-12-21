import DailyDiagram from './DailyDiagram';
import { dailyAnimations } from '../../data/daily-questions/animations';
import type { DailyFrame } from '../../data/daily-questions/animations/story';
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import type { DailyQuestionDocument } from '../../data/daily-questions/types';
import { buildRunFrames, runExamples, type RunKind } from '../../data/walkthroughs/dailyRuns';
import { useProgrammingLanguage } from '../../hooks/useProgrammingLanguage';
import ProgrammingLanguageToggle from '../ProgrammingLanguageToggle';
import WalkthroughCode from './WalkthroughCode';
import RunDiagram from './RunDiagram';
import useDailyPlayback from './useDailyPlayback';
import './dailyRunPlayer.css';

const paths = {
  reset: 'M3 10a9 9 0 1 1 2 8 M3 4v6h6',
  expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6',
  close: 'M5 5l14 14M19 5L5 19',
  previous: 'M20 12H4m7-7-7 7 7 7',
  next: 'M4 12h16m-7-7 7 7-7 7',
  play: 'M7 4v16l13-8z',
  listen: 'M3 9h4l5-4v14l-5-4H3zM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14',
  pause: 'M6 5h3v14H6zM15 5h3v14h-3z',
};
function Icon({ name }: {name: keyof typeof paths}) {
  return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24"
    fill={name === 'play' || name === 'pause' ? 'currentColor' : 'none'}
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]}/>
  </svg>;
}

export default function DailyRunPlayer({ kind, daily, openAtPlayer }: {
  kind?: RunKind; daily: DailyQuestionDocument; openAtPlayer?: boolean;
}) {
  const lesson = dailyAnimations[daily.id];
  const solution = daily.solutions[lesson?.solutionIndex ?? 0];
  const examples = kind ? runExamples[kind] : lesson?.examples;
  const [example, setExample] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [language, setLanguage] = useProgrammingLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const codePane = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!openAtPlayer) return;
    const id = requestAnimationFrame(() => {
      body.current?.focus({ preventScroll: true });
      body.current?.scrollIntoView({ block: 'start' });
    });
    return () => cancelAnimationFrame(id);
  }, [openAtPlayer, daily.date]);
  const toggle = useRef<HTMLButtonElement>(null);
  const nums = kind ? runExamples[kind][example].nums : undefined;
  const frames = useMemo<DailyFrame[]>(() => kind && nums
    ? buildRunFrames(kind, nums)
    : lesson?.examples[example].make().frames ?? [], [kind, nums, lesson, example]);
  const ideaIndex = frames.findIndex(step => step.keyStep);
  const { index, last, frame, speed, setSpeed, seek, play, playing,
    canListen, listening, toggleVoice, speaking, voiceError } = useDailyPlayback(frames);
  const lines = frame?.lines[language];
  const source = language === 'python' ? (solution.pythonCode ?? lesson?.python) : solution.code;
  const title = lesson?.title ?? (kind === 'arithmetic' ? 'Join arithmetic runs' : 'Join non-decreasing runs');

  useLayoutEffect(() => {
    if (expanded) dialog.current?.showModal();
  }, [expanded]);

  // Follow the active lines inside the code pane without moving the article.
  useLayoutEffect(() => {
    const player = body.current;
    const pane = codePane.current;
    const pre = pane?.querySelector('pre');
    if (!player || !pane || !pre) return;
    const follow = () => {
      const active = pre.querySelectorAll<HTMLElement>('[aria-current="step"]');
      if (!active.length) return;
      const first = active[0].getBoundingClientRect();
      const end = active[active.length - 1].getBoundingClientRect();
      // Size the stacked pane relative to the player, independent of article scrolling.
      const above = pre.getBoundingClientRect().top - player.getBoundingClientRect().top;
      pane.style.setProperty('--run-above-code', Math.ceil(above) + 'px');
      pane.style.setProperty('--run-lines', Math.ceil(end.bottom - first.top + 16) + 'px');
      const box = pre.getBoundingClientRect();
      if (first.top < box.top + 12 || end.bottom > box.bottom - 12 || index === 0) {
        pre.scrollTop += (first.top + end.bottom - box.top - box.bottom) / 2;
      }
    };
    follow();
    if (typeof ResizeObserver === 'undefined') return;
    const resize = new ResizeObserver(follow);
    resize.observe(pre);
    resize.observe(player);
    return () => resize.disconnect();
  }, [lines, expanded, index]);

  function keys(e: KeyboardEvent) {
    if (e.altKey || e.metaKey || e.ctrlKey || (e.target as Element).closest('input, select, pre')) return;
    if (e.key === 'ArrowLeft') seek(index - 1);
    else if (e.key === 'ArrowRight') seek(index + 1);
    else if (e.key === 'Home') seek(0);
    else if (e.key === 'End') seek(last);
    else if (e.key === ' ' && !(e.target as Element).closest('button, summary')) play();
    else return;
    e.preventDefault();
  }

  if (!frame || !examples || !source) return null;
  const content = <div className="run-player" ref={body} tabIndex={0} onKeyDown={keys}>
    <header className="run-header">
      <div><span className="run-kicker">Step by step</span><h2>{title}</h2></div>
      {canListen && <button type="button" className="run-listen" aria-pressed={listening}
        title={listening ? 'Turn off narration' : 'Read each question and explanation aloud'}
        onClick={toggleVoice}><Icon name="listen"/>Listen</button>}
      {ideaIndex >= 0 && <button type="button" className="run-idea" title="Jump to key idea"
        aria-label="Jump to key idea" aria-current={index === ideaIndex ? 'step' : undefined}
        onClick={() => seek(ideaIndex)}>Key idea</button>}
      <div className="run-tools">
        <select aria-label="Walkthrough example" value={example} onChange={e => {
          setExample(Number(e.target.value));
          seek(0);
        }}>
          {examples.map(({ label }, i) => <option key={i} value={i}>{label}</option>)}
        </select>
        <button type="button" className="run-icon" title="Reset" aria-label="Reset walkthrough" onClick={() => seek(0)}><Icon name="reset"/></button>
        <button type="button" className="run-icon" ref={toggle} title={expanded ? 'Exit full screen' : 'Full screen'}
          aria-label={expanded ? 'Exit full screen' : 'Full screen'}
          onClick={() => expanded ? dialog.current?.close() : setExpanded(true)}>
          <Icon name={expanded ? 'close' : 'expand'}/>
        </button>
      </div>
    </header>
    {voiceError && <p className="run-voice-error" role="status">Voice unavailable. Follow the text or try Listen again.</p>}
    <div className="run-layout">
      <div className="run-stage" data-speaking={speaking}>
        <div className="run-phase">
          <h3>{frame.title}</h3>
          {(frame.longest ?? frame.best) !== undefined && <span className="run-metric">
            {frame.best !== undefined ? 'best so far' : 'longest'} = <b key={frame.best ?? frame.longest}>{frame.best ?? frame.longest}</b>
          </span>}
        </div>
        {kind && nums && <RunDiagram kind={kind} nums={nums} frame={frame}/>}
        {frame.board && <DailyDiagram board={frame.board}/>}
        <div className="run-caption" aria-live={playing || listening ? 'off' : 'polite'} aria-atomic="true">
          <div key={index} className="run-text">
            <span className="sr-only">{frame.title}</span>
            <strong>{frame.formula}</strong>
            <p>{frame.caption}</p>
          </div>
        </div>
        <div className="run-timeline">
          <input type="range" min={0} max={last} value={index} aria-label="Walkthrough step"
            aria-valuetext={`Step ${index + 1} of ${last + 1}`} onChange={e => seek(Number(e.target.value))}/>
          <div className="run-controls">
            <button type="button" className="run-icon" title="Previous step" aria-label="Previous step"
              disabled={!index} onClick={() => seek(index - 1)}><Icon name="previous"/></button>
            <button type="button" className="run-play" onClick={play}>
              <Icon name={playing ? 'pause' : index === last ? 'reset' : 'play'}/>
              {playing ? 'Pause' : index === last ? 'Replay' : 'Play'}
            </button>
            <span className="run-step"><span>Step </span>{index + 1} / {last + 1}</span>
            <select aria-label="Playback speed" value={speed} onChange={e => setSpeed(Number(e.target.value))}>
              {[0.5, 1, 1.5, 2].map(s => <option key={s} value={s}>{s}×</option>)}
            </select>
            <button type="button" className="run-icon" title="Next step" aria-label="Next step"
              disabled={index === last} onClick={() => seek(index + 1)}><Icon name="next"/></button>
          </div>
        </div>
      </div>
      <div className="run-code" ref={codePane}>
        <ProgrammingLanguageToggle language={language} setLanguage={setLanguage}/>
        {language === 'python' && !solution.pythonCode && <span className="run-translation">Python translation</span>}
        <WalkthroughCode language={language} code={source} lines={lines} enabled/>
      </div>
    </div>
    <details className="run-transcript">
      <summary>All steps as text</summary>
      <ol>{frames.map((item, i) => <li key={i}>
        <button type="button" aria-current={i === index ? 'step' : undefined} onClick={() => {
          seek(i);
          body.current?.focus({ preventScroll: true });
          body.current?.scrollIntoView({ block: 'start' });
        }}>
          <b>{i + 1}. {item.keyStep && 'Key idea · '}{item.title}</b> · {item.formula}<br/>{item.caption}
        </button>
      </li>)}</ol>
    </details>
  </div>;

  return <section aria-label="Animated walkthrough" className="run-shell">
    {expanded
      ? <dialog className="run-modal" ref={dialog} aria-label={title} onClose={() => {
        setExpanded(false);
        requestAnimationFrame(() => toggle.current?.focus({ preventScroll: true }));
      }}>{content}</dialog>
      : content}
  </section>;
}
