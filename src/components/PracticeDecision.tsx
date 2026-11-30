import { Link } from 'react-router-dom';
import { rankedTrackKey, stepUrl, type LessonStep, type Track } from '../data/algo-practice';

type Preparation = NonNullable<LessonStep['preparation']>;
const linkStyle = 'text-blue-400 hover:underline light:text-blue-700';

export default function PracticeDecision({ preparation, course, topic, reviewOnly }: { preparation: Preparation; course?: Track; topic?: string; reviewOnly?: boolean }) {
  const steps = course?.chapters.flatMap(chapter => chapter.steps);
  return <div className="space-y-2 px-2 py-2 text-sm leading-relaxed text-gray-300 light:text-gray-700">
    {!reviewOnly && <details>
      <summary className="cursor-pointer py-1">{preparation.question}</summary>
      <p className="mt-1 border-l-2 border-cyan-600 pl-3">{preparation.answer}</p>
    </details>}
    {steps && topic && <details>
      <summary className="cursor-pointer py-1 text-gray-400 light:text-gray-600">Review the lessons for this problem</summary>
      <ol className="list-decimal space-y-1 py-2 pl-6">{preparation.warmups.map(source => {
        const lesson = steps.find(s => s.slug === source);
        return lesson && <li key={source}><Link className={linkStyle} to={stepUrl(topic, lesson)}>{lesson.title}</Link></li>;
      })}</ol>
      {preparation.earlier.length > 0 && <div className="space-y-1">
        <h2 className="font-semibold">Earlier LeetCode problems</h2>
        <ul>{preparation.earlier.map(p => <li key={p.id}><Link className={linkStyle}
          to={'/problem/' + p.id + '?algo=' + rankedTrackKey(p.topic)}>#{p.id} {p.title}</Link></li>)}</ul>
      </div>}
    </details>}
  </div>;
}
