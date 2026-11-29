import type { CSSProperties } from 'react';
import './englishPseudocode.css';
import CopyableBlock from './CopyableBlock';

export function PseudocodeBlock({ text, label = 'Plain-English pseudocode' }: { text: string; label?: string }) {
  const lines = text.split('\n');
  return <CopyableBlock text={text}>
    <pre tabIndex={0} aria-label={label} className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-purple-200 light:text-purple-800 bg-gray-950 light:bg-purple-50 border border-purple-900/30 light:border-purple-200 rounded-md p-4"><code>{lines.map((line, index) => {
      const indent = line.match(/^ */)![0];
      return <span key={index} className="pseudocode-line" style={{ '--indent': indent.length } as CSSProperties}><span className="pseudocode-indent">{indent}</span>{line.slice(indent.length)}{index < lines.length - 1 ? '\n' : ''}</span>;
    })}</code></pre>
  </CopyableBlock>;
}

export default function EnglishPseudocode({ text }: { text: string }) {
  return <section data-solution-section="pseudocode">
    <h2 className="text-xs font-semibold text-purple-400 light:text-purple-700 uppercase tracking-wider mb-2">Pseudocode</h2>
    <PseudocodeBlock text={text} />
  </section>;
}
