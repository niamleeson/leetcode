import EnglishPseudocode from './EnglishPseudocode';
import CopyableBlock from './CopyableBlock';
import { useState, type ReactNode } from 'react';
import type { ProgrammingLanguage } from '../hooks/useProgrammingLanguage';
import CodeBlock from './CodeBlock';
import GlossaryHighlighter from './GlossaryHighlighter';
import ProgrammingLanguageToggle from './ProgrammingLanguageToggle';

interface ProblemSolutionTemplateProps {
  intuition?: ReactNode;
  approach: ReactNode;
  hints: string[];
  code: string;
  language: string;
  languageLabel?: string;
  languageControls?: ReactNode;
  preferredLanguage?: ProgrammingLanguage;
  setLanguage?: (language: ProgrammingLanguage) => void;
  solutionTitle?: string;
  walkthroughText?: string;
  walkthroughLabel?: string;
  walkthroughHeading?: string;
  pseudocode?: string;
  explanation?: ReactNode;
  complexity?: ReactNode;
  codeNotice?: ReactNode;
  codeWalkthrough?: ReactNode;
}

export default function ProblemSolutionTemplate({
  intuition, approach, hints, code, language, preferredLanguage = language === 'javascript' ? 'javascript' : 'python', languageLabel, languageControls,
  setLanguage, solutionTitle, walkthroughText, walkthroughLabel, walkthroughHeading,
  pseudocode, explanation, complexity, codeNotice, codeWalkthrough,
}: ProblemSolutionTemplateProps) {
  const [revealedHints, setRevealedHints] = useState(0);

  return <div className="problem-solution-template space-y-6 min-w-0">
    {intuition && <section data-solution-section="intuition">
      <h2 className="text-xs font-semibold text-cyan-400 light:text-cyan-700 uppercase tracking-wider mb-2">Intuition</h2>
      <div className="text-sm text-gray-300 light:text-gray-700 leading-relaxed whitespace-pre-line bg-cyan-950/20 light:bg-cyan-50 border border-cyan-900/30 light:border-cyan-200 rounded-md p-4">
        {typeof intuition === 'string' ? <GlossaryHighlighter text={intuition} /> : intuition}
      </div>
    </section>}

    <section data-solution-section="approach">
      <h2 className="text-xs font-semibold text-blue-400 light:text-blue-700 uppercase tracking-wider mb-2">Approach</h2>
      {approach}
    </section>

    {hints.length > 0 && <section data-solution-section="hints" className="space-y-2">
      <h2 className="text-xs font-semibold text-gray-500 light:text-gray-500 uppercase tracking-wider">Hints</h2>
      {hints.map((hint, index) => <div key={index}>
        {index < revealedHints ? <div className="bg-gray-800 light:bg-gray-100 border border-gray-700 light:border-gray-300 rounded-md p-3 text-sm text-gray-300 light:text-gray-700">
          <span className="text-blue-400 light:text-blue-700 font-semibold mr-2">Hint {index + 1}:</span>
          {hint}
        </div> : index === revealedHints ? <button
          type="button"
          onClick={() => setRevealedHints(previous => previous + 1)}
          className="bg-gray-800 light:bg-gray-100 hover:bg-gray-700 light:hover:bg-gray-200 border border-gray-700 light:border-gray-300 rounded-md px-3 py-2 text-sm text-blue-400 light:text-blue-700 transition-colors w-full text-left"
        >Reveal Hint {index + 1}</button> : null}
      </div>)}
    </section>}

    <section data-solution-section="solution">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <h2 className="text-xs font-semibold text-emerald-400 light:text-emerald-700 uppercase tracking-wider">
          {solutionTitle && `${solutionTitle} · `}
          {languageLabel ?? (language === 'javascript' ? 'JavaScript' : 'Python')} Solution
        </h2>
        {languageControls}
        {setLanguage && <ProgrammingLanguageToggle language={preferredLanguage} setLanguage={setLanguage} />}
      </div>
      {codeWalkthrough ?? <CodeBlock code={code} language={language} />}
      {codeNotice}
      {walkthroughText && <section
        aria-label={walkthroughLabel ?? 'Step-by-step walkthrough'}
        className="mt-3 bg-gray-950 light:bg-sky-50 border border-sky-900/30 light:border-sky-200 rounded-md p-4 text-sm leading-relaxed"
      >
        <h3 className="text-xs font-semibold text-sky-400 light:text-sky-700 uppercase tracking-wider mb-3">{walkthroughHeading ?? 'Step-by-Step Walkthrough'}</h3>
        <CopyableBlock text={walkthroughText}><pre className="text-sky-200/90 light:text-sky-700 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed">{walkthroughText}</pre></CopyableBlock>
      </section>}
    </section>

    {pseudocode && <EnglishPseudocode text={pseudocode} />}

    {explanation && <section data-solution-section="explanation">
      <h2 className="text-xs font-semibold text-yellow-400 light:text-yellow-700 uppercase tracking-wider mb-2">Explanation</h2>
      {explanation}
    </section>}

    {complexity && <section data-solution-section="complexity">{complexity}</section>}
  </div>;
}
