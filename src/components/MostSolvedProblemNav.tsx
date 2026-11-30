import PracticeNavigation from './PracticeNavigation';
import { listUrl, problems, startUrl, targetLabel, unitUrl } from '../data/most-solved';

export default function MostSolvedProblemNav({ id }: { id: number }) {
  const pos = problems.findIndex(p => p.id === id);
  if (pos < 0) return null;
  const next = problems[pos + 1];
  return <PracticeNavigation backUrl={listUrl(id)}
    previous={{ title: 'Preparation for ' + targetLabel(problems[pos]), url: unitUrl(id) }}
    next={next && { title: 'Prepare for ' + targetLabel(next), url: startUrl(next) }}/>;
}
