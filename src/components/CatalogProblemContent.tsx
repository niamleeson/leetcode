import ProblemSolutionTemplate from './ProblemSolutionTemplate';
import ProgrammingLanguageToggle from './ProgrammingLanguageToggle';
import type { LessonStep } from '../data/algo-practice';
import { loadCatalogGuide, type CatalogGuide } from '../data/most-solved/catalog-guide';
import { useEffect, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import 'prismjs';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-go';
import 'prismjs/components/prism-rust';
import 'prismjs/components/prism-csharp';
import 'prismjs/components/prism-markup-templating';
import 'prismjs/components/prism-php';
import 'prismjs/components/prism-kotlin';
import 'prismjs/components/prism-swift';
import 'prismjs/components/prism-ruby';
import 'prismjs/components/prism-scala';
import 'prismjs/components/prism-nim';
import 'prismjs/components/prism-dart';
import { catalogDocumentUrl, type CatalogDocument } from '../data/catalog';
import { useProgrammingLanguage } from '../hooks/useProgrammingLanguage';
import CodeBlock from './CodeBlock';
import MarkdownCodeBlock from './MarkdownCodeBlock';
import './catalogProblemContent.css';

const cache = new Map<number, Promise<CatalogDocument>>();

function loadDocument(id: number) {
  let request = cache.get(id);
  if (!request) {
    request = fetch(catalogDocumentUrl(id)).then(async response => {
      if (!response.ok) throw new Error('The problem could not load. Please retry.');
      const document = await response.json() as CatalogDocument;
      if (document.id !== id || !document.descriptionHtml || !document.explanationMarkdown || !document.solutions?.length) {
        throw new Error('The problem content is incomplete. Please retry.');
      }
      if (id === 2088) {
        // The three pyramid examples in the catalog snapshot use the wrong filename case.
        document.descriptionHtml = document.descriptionHtml.replace(/(\/images\/[123])\.jpg"/g, '$1.JPG"');
      }
      return document;
    }).catch(error => {
      cache.delete(id);
      throw error;
    });
    cache.set(id, request);
  }
  return request;
}

export function RichText({ text, problemTemplate = false }: { text: string; problemTemplate?: boolean }) {
  return <div className="catalog-prose">
    <ReactMarkdown
      remarkPlugins={[remarkGfm, remarkMath]}
      rehypePlugins={[rehypeRaw, rehypeSanitize, rehypeKatex]}
      components={{
        pre: MarkdownCodeBlock,
        a: ({ node, children, ...props }) => <a {...props} target="_blank" rel="noopener noreferrer">{children}</a>,
        img: ({ node, ...props }) => <img {...props} loading="lazy" decoding="async" />,
        div: ({ node, children, ...props }) => {
          // Newer problem statements use a div for each rich example instead of pre.
          const example = problemTemplate && node?.children.some(child =>
            child.type === 'element' && child.tagName === 'p' && child.children.some(label =>
              label.type === 'element' && label.tagName === 'strong' && label.children.some(text =>
                text.type === 'text' && /^Input\s*:/i.test(text.value))));
          return <div {...props} className={example ? 'problem-template-example font-mono' : undefined}>{children}</div>;
        },
      }}
    >{text}</ReactMarkdown>
  </div>;
}

function CatalogAttribution({ document }: { document: CatalogDocument }) {
  return <details className="catalog-attribution">
    <summary>Sources and licenses</summary>
    <p className="mt-3">Problem: <a href={document.originalUrl} target="_blank" rel="noopener noreferrer">LeetCode #{document.id}</a>.</p>
    {document.sources.map(source => <div key={source.id} className="mt-3">
      <a href={source.url} target="_blank" rel="noopener noreferrer">{source.name}</a>
      {' · '}<a href={source.licenseUrl} target="_blank" rel="noopener noreferrer">{source.license}</a>
      {source.modifications && <p className="mt-1">{source.modifications}</p>}
    </div>)}
  </details>;
}

interface CatalogProps {
  id: number;
  descriptionOnly?: boolean;
  ranked?: { topic: string; preparation: NonNullable<LessonStep['preparation']> };
}

export default function CatalogProblemContent(props: CatalogProps) {
  return <DocumentContent key={props.id + '/' + (props.ranked?.topic ?? '')} {...props}/>;
}

function DocumentContent({ id, descriptionOnly = false, ranked }: CatalogProps) {
  const [guide, setGuide] = useState<CatalogGuide>();
  const rankedTopic = ranked?.topic;
  const [language, setLanguage] = useProgrammingLanguage();
  const [document, setDocument] = useState<CatalogDocument>();
  const [error, setError] = useState<string>();
  const [attempt, setAttempt] = useState(0);
  const [selection, setSelection] = useState<{ index: number; preference: typeof language } | null>(null);
  // A nonbinary language belongs to this document. A later shared preference
  // change starts a fresh selection instead of restoring an old local choice.
  useEffect(() => { setSelection(null); }, [language]);
  useEffect(() => {
    let active = true;
    setError(undefined);
    Promise.all([loadDocument(id), rankedTopic ? loadCatalogGuide(rankedTopic, id) : undefined]).then(([data, study]) => {
      if (active) {
        setDocument(data);
        setGuide(study);
      }
    }).catch(reason => {
      if (active) setError(reason instanceof Error ? reason.message : 'The problem could not load.');
    });
    return () => { active = false; };
  }, [id, rankedTopic, attempt]);

  if (!document) return <div className="catalog-loading" role={error ? 'alert' : 'status'}>
    <p>{error ?? 'Loading problem and solution…'}</p>
    {error && <button type="button" onClick={() => setAttempt(value => value + 1)}>Retry</button>}
  </div>;

  const templated = descriptionOnly || !!ranked;
  const description = <section aria-label="Problem description" className={templated ? 'problem-template-description space-y-3' : undefined}>
    <h2 className={templated ? 'text-xs font-semibold text-gray-500 light:text-gray-500 uppercase tracking-wider' : 'catalog-section-title'}>Problem</h2>
    <RichText text={document.descriptionHtml} problemTemplate={templated}/>
  </section>;
  if (descriptionOnly) return <div className="space-y-4">{description}<CatalogAttribution document={document}/></div>;

  // The bank editorial includes a deposit schedule in a shell-formatted block.
  const originals = guide && id === 1716 ? document.solutions.filter(s => s.language !== 'bash') : document.solutions;
  const solutions = guide?.javascript ? [...originals, guide.javascript] : originals;
  const preferredIndex = solutions.findIndex(item => item.language === language);
  const selected = selection?.preference === language
    ? selection.index
    : Math.max(0, preferredIndex);
  const solution = solutions[selected] ?? solutions[0];
  const options = solutions.map((item, index) => ({ item, index }));
  const pythonIndex = options.findIndex(({ item }) => item.language === 'python');
  const javascriptIndex = options.findIndex(({ item }) => item.language === 'javascript');
  if (pythonIndex >= 0 && javascriptIndex > pythonIndex) {
    // Keep the stored indexes and the relative order of every other language.
    options.splice(pythonIndex, 0, options.splice(javascriptIndex, 1)[0]);
  }

  function selectSolution(index: number) {
    const item = solutions[index];
    if (!item) return;
    const binaryLanguage = item.language === 'python' || item.language === 'javascript' ? item.language : null;
    setSelection({ index, preference: binaryLanguage ?? language });
    if (binaryLanguage) setLanguage(binaryLanguage);
  }
  const controls = solutions.length > 1 && <label className="text-xs text-gray-400 light:text-gray-600">
          Language
          <select aria-label="Solution language" value={selected} onChange={event => selectSolution(Number(event.target.value))}
            className="ml-2 rounded border border-gray-700 bg-gray-900 p-2 text-gray-200 light:border-gray-300 light:bg-white light:text-gray-800">
            {options.map(({ item, index }) => <option key={index} value={index}>{item.label}</option>)}
          </select>
        </label>;
  if (ranked && guide) {
    const paragraphs = document.explanationMarkdown.trim().split(/\n\s*\n/);
    const thinking = paragraphs[0]?.startsWith('>') ? paragraphs.shift()!.replace(/^> ?/gm, '').replace(/^\*\*Thinking\*\*\s*/i, '').trim() : '';
    const costs = paragraphs.filter(p => /^(?:The )?(time complexity|space complexity|time and space complexit)/i.test(p));
    const method = paragraphs.filter(p => !costs.includes(p));
    const approach = method.shift() || thinking || document.approachTitle;
    const explanation = method.join('\n\n');
    const title = document.approachTitle?.replace(/^Solution \d+[:\s]*/i, '').trim();
    const decision = ranked.preparation;
    const hasToggle = pythonIndex >= 0 && javascriptIndex >= 0 && (solution.language === 'javascript' || solution.language === 'python');
    const rankedControls = <div className="flex flex-wrap items-center gap-2">
      {hasToggle && <ProgrammingLanguageToggle language={language} setLanguage={lang => selectSolution(solutions.findIndex(s => s.language === lang))}/>}
      {(!hasToggle || options.length > 2) && controls}
    </div>;
    return <div className="space-y-6">
      {description}
      <ProblemSolutionTemplate key={id + '/' + solution.language}
        intuition={approach !== thinking && thinking ? <RichText text={thinking}/> : undefined}
        approach={<RichText text={approach}/>}
        explanation={explanation ? <RichText text={explanation}/> : undefined}
        hints={[]} code={solution.code} language={solution.language}
        languageLabel={solution.label} languageControls={rankedControls} solutionTitle={title}
        pseudocode={guide.pseudocode[solution.language] ?? (solution.language === 'typescript' ? guide.pseudocode.javascript : undefined)}
        walkthroughLabel="Worked decision" walkthroughHeading="Worked decision" walkthroughText={decision.question + '\n\n' + decision.answer}
        complexity={costs.length ? <><h2 className="catalog-section-title">Complexity</h2><RichText text={costs.join('\n\n')}/></> : undefined}
        codeNotice={solution === guide.javascript && <p className="mt-2 text-xs text-gray-400">JavaScript adapted from the credited {guide.adaptedFrom} implementation.</p>}
      />
      <CatalogAttribution document={document}/>
    </div>;
  }
  return <div className="space-y-6">
    {description}
    <section aria-label="Solution explanation">
      <h2 className="catalog-section-title">Explanation</h2>
      {document.approachTitle && <h3 className="mb-3 font-semibold text-gray-200 light:text-gray-800">{document.approachTitle}</h3>}
      <RichText text={document.explanationMarkdown}/>
    </section>
    <section aria-label="Solution implementation">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="catalog-section-title !mb-0">Solution · {solution.label}</h2>
        {controls}
      </div>
      {document.implementationRelationship === 'alternative' && <p className="mb-3 text-xs leading-relaxed text-gray-400 light:text-gray-600">
        This implementation is an alternative approach from {document.sources.find(source => source.id === solution.sourceId)?.name ?? 'the credited source'}. The explanation above presents the approach credited below.
      </p>}
      <CodeBlock code={solution.code} language={solution.language}/>
    </section>
    <CatalogAttribution document={document}/>
  </div>;
}
