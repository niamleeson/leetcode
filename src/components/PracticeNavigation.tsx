import { Link } from 'react-router-dom';

interface LessonLink { title: string; url: string }
export interface PracticeNavigationProps {
  previous?: LessonLink;
  next?: LessonLink;
  backUrl: string;
}

const style = 'text-sm text-blue-400 hover:underline light:text-blue-700';

export default function PracticeNavigation({ previous, next, backUrl }: PracticeNavigationProps) {
  return <nav aria-label="Adjacent practice lessons" className="flex justify-between gap-4 border-t border-gray-800 pt-4 light:border-gray-200">
    {previous ? <Link className={style} to={previous.url}>← {previous.title}</Link> : <span />}
    {next ? <Link className={style + ' text-right'} to={next.url}>{next.title} →</Link> : <Link className={style} to={backUrl}>All lessons →</Link>}
  </nav>;
}
