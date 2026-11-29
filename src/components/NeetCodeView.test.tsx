import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { NeetCodeTopic, neetcodeTopics } from '../data/neetcode250';
import NeetCodeView from './NeetCodeView';
import patternEnglish from '../data/pattern-pseudocode.json';
import { solutionMap } from '../data/solutions';

const topics: NeetCodeTopic[] = ['Arrays', 'Trees'].map(name => ({
  name,
  problems: [],
  templates: [{
    id: name === 'Arrays' ? 'hashmap-counter' : 'dfs-recurse',
    name: `${name} template`,
    mnemonic: `${name} pattern`,
    python: `${name} Python code`,
    javascript: `${name} JavaScript code`,
    problemIds: [],
  }],
}));

function showPage(storagePrefix = 'nc250') {
  return render(
    <MemoryRouter>
      <NeetCodeView topics={topics} storagePrefix={storagePrefix} title="NeetCode" description="Templates" />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal('fetch', vi.fn(async (url: string) => {
    const filename = String(url).match(/\/solutions\/([^/]+\.json)$/)?.[1];
    if (!filename) throw new Error(`Unexpected request: ${url}`);
    return new Response(readFileSync(`public/solutions/${filename}`, 'utf8'));
  }));
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

it('requests only the selected solution after expansion and reuses it after collapse', async () => {
  const problem = neetcodeTopics.flatMap(topic => topic.problems).find(problem => problem.id === 1)!;
  const topic: NeetCodeTopic = { name: 'Arrays', problems: [problem], templates: [{ ...topics[0].templates[0], problemIds: [1] }] };
  render(<MemoryRouter><NeetCodeView topics={[topic]} storagePrefix="nc250" title="NeetCode" description="Templates" /></MemoryRouter>);
  expect(fetch).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: /^Arrays 1 template/ }));
  expect(fetch).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole('button', { name: 'Expand solution' }));
  await screen.findByRole('slider', { name: 'Two Sum step' });
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(vi.mocked(fetch).mock.calls[0][0]).toMatch(/\/solutions\/1-[a-f\d]+\.json$/);
  fireEvent.click(screen.getByRole('button', { name: 'Collapse solution' }));
  fireEvent.click(screen.getByRole('button', { name: 'Expand solution' }));
  await screen.findByRole('slider', { name: 'Two Sum step' });
  expect(fetch).toHaveBeenCalledTimes(1);
});

it('switches the Kth Largest Stream constructor analysis with the selected code language', async () => {
  const problem = neetcodeTopics.flatMap(topic => topic.problems).find(problem => problem.id === 703)!;
  const topic: NeetCodeTopic = { name: 'Heaps', problems: [problem], templates: [{ ...topics[0].templates[0], problemIds: [703] }] };
  render(<MemoryRouter><NeetCodeView topics={[topic]} storagePrefix="nc250" title="NeetCode" description="Templates" /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: /^Heaps 1 template/ }));
  fireEvent.click(screen.getByRole('button', { name: 'Expand solution' }));
  await waitFor(() => expect(document.querySelectorAll('.complexity-equation')).toHaveLength(2));
  expect(screen.getByText('Constructor')).toBeTruthy();
  expect(screen.getByText('add', { selector: 'p' })).toBeTruthy();
  expect(screen.getByText(/Call add for every initial value/)).toBeTruthy();
  expect(screen.queryByText(/Heapify all initial values/)).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Python' }));
  expect(document.querySelectorAll('.complexity-equation')).toHaveLength(2);
  expect(screen.getByText(/Heapify all initial values/)).toBeTruthy();
  expect(screen.queryByText(/Call add for every initial value/)).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'JavaScript' }));
  expect(screen.getByText(/Call add for every initial value/)).toBeTruthy();
});

it('renders separate operation equations for both stack-using-queue versions', async () => {
  const problem = neetcodeTopics.flatMap(topic => topic.problems).find(problem => problem.id === 225)!;
  const topic: NeetCodeTopic = { name: 'Stack', problems: [problem], templates: [{ ...topics[0].templates[0], problemIds: [225] }] };
  localStorage.setItem('nc250-language', JSON.stringify('python'));
  render(<MemoryRouter><NeetCodeView topics={[topic]} storagePrefix="nc250" title="NeetCode" description="Templates" /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: /^Stack 1 template/ }));
  fireEvent.click(screen.getByRole('button', { name: 'Expand solution' }));
  await waitFor(() => expect(document.querySelectorAll('.solution-complexity')).toHaveLength(2));
  expect(document.querySelectorAll('.complexity-equation')).toHaveLength(6);
  expect(screen.getByText(/Move the n previous values to the helper queue/)).toBeTruthy();
  expect(screen.getByText(/Rotate the n previous values/)).toBeTruthy();
  expect(screen.getAllByText('pop / top / empty')).toHaveLength(2);
});

it('shows the Accounts Merge sum and simplification for BFS, with a separate union-find derivation in either language', async () => {
  const problem = neetcodeTopics.flatMap(topic => topic.problems).find(problem => problem.id === 721)!;
  const topic: NeetCodeTopic = { name: 'Graphs', problems: [problem], templates: [{ ...topics[0].templates[0], problemIds: [721] }] };
  render(<MemoryRouter><NeetCodeView topics={[topic]} storagePrefix="nc250" title="NeetCode" description="Templates" /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: /^Graphs 1 template/ }));
  fireEvent.click(screen.getByRole('button', { name: 'Expand solution' }));
  const equations = () => [...document.querySelectorAll('.complexity-equation')].map(element => element.textContent);
  await waitFor(() => expect(equations()).toHaveLength(2));
  expect(equations()[0]).toBe('O(T) + O(U + T) + O(U log U) + O(U)\n= O(T) + O(T) + O(U log U) + O(U)\n= O(T + U log U)');
  expect(equations()[1]).toContain('O(T log U)');
  expect(equations()[1]).not.toContain('O(U + T)');
  const javascript = equations();
  fireEvent.click(screen.getByRole('button', { name: 'Python' }));
  expect(equations()).toEqual(javascript);
});

it('shows one heap-based Dijkstra example while preserving the other tabs and every problem',()=>{
  const topic=neetcodeTopics.find(topic=>topic.name==='Advanced Graphs')!;
  const template=topic.templates.find(template=>template.id==='dijkstra')!;
  localStorage.setItem('nc250-template-tab',JSON.stringify('code'));
  render(<MemoryRouter><NeetCodeView topics={[topic]} storagePrefix="nc250" title="NeetCode" description="Templates"/></MemoryRouter>);
  fireEvent.click(screen.getByRole('button',{name:/^Advanced Graphs 1 template/}));
  const code=()=>[...document.querySelectorAll('pre code')].map(element=>element.textContent);
  expect(code().filter(text=>text?.includes('function dijkstra('))).toEqual([template.javascript]);
  expect(code()).toContain(template.reference!.usage);
  expect(code().join('\n')).not.toMatch(/heap\.sort|heap\.shift/);
  expect(screen.getAllByRole('button',{name:'Expand solution'})).toHaveLength(topic.problems.length);
  fireEvent.click(screen.getByRole('button',{name:'Pseudocode'}));
  expect(screen.getByLabelText('Template pseudocode').textContent).toBe(patternEnglish[template.id as keyof typeof patternEnglish].javascript);
  expect(screen.queryByRole('region',{name:template.reference!.title})).toBeNull();
  fireEvent.click(screen.getByRole('button',{name:'Python'}));
  fireEvent.click(screen.getByRole('button',{name:'Python',pressed:false}));
  expect(code()).toEqual([template.python]);
  expect(screen.getAllByRole('button',{name:'Expand solution'})).toHaveLength(topic.problems.length);
});

it.each([323,684,721,1462,1489,1584,2709])('shows BFS first for #%i and loads the later version independently in both languages',async id=>{
  const problem=neetcodeTopics.flatMap(topic=>topic.problems).find(problem=>problem.id===id)!;
  const solution=solutionMap[id],alternative=solution.followUp!;
  const topic:NeetCodeTopic={name:'Graphs',problems:[problem],templates:[{...topics[0].templates[0],problemIds:[id]}]};
  render(<MemoryRouter><NeetCodeView topics={[topic]} storagePrefix="nc250" title="NeetCode" description="Templates"/></MemoryRouter>);
  fireEvent.click(screen.getByRole('button',{name:/^Graphs 1 template/}));
  fireEvent.click(screen.getByRole('button',{name:'Expand solution'}));
  const firstHeading=await screen.findByRole('heading',{name:`${solution.solutionTitle} · JavaScript Solution`});
  const secondHeading=screen.getByRole('heading',{name:`${alternative.label}: ${alternative.title}`});
  expect(firstHeading.compareDocumentPosition(secondHeading)&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  await screen.findByRole('slider',{name:`${problem.title} step`});
  await screen.findByRole('slider',{name:`${problem.title} · ${alternative.title} step`});
  const first=screen.getByRole('region',{name:`${problem.title} walkthrough`});
  const second=screen.getByRole('region',{name:`${problem.title} · ${alternative.title} walkthrough`});
  for(const [panel,code] of [[first,solution.jsCode!],[second,alternative.jsCode!]] as const) {
    expect([...panel.querySelectorAll('.traversal-line-content')].map(line=>line.textContent).join('\n')).toBe(code);
  }
  fireEvent.click(within(second).getByRole('button',{name:'Next →'}));
  expect((within(first).getByRole('slider') as HTMLInputElement).value).toBe('0');
  expect((within(second).getByRole('slider') as HTMLInputElement).value).toBe('1');
  fireEvent.click(within(first).getByRole('checkbox',{name:'Highlight code'}));
  for(const panel of [first,second])expect((within(panel).getByRole('checkbox') as HTMLInputElement).checked).toBe(false);
  fireEvent.click(screen.getByRole('button',{name:'Python'}));
  expect(screen.getByRole('heading',{name:`${solution.solutionTitle} · Python Solution`})).toBeTruthy();
  expect(screen.getByRole('heading',{name:`${alternative.label}: ${alternative.title}`})).toBeTruthy();
  expect(screen.queryByLabelText('Walkthrough JavaScript code')).toBeNull();
  await screen.findByRole('slider',{name:`${problem.title} step`});
  await screen.findByRole('slider',{name:`${problem.title} · ${alternative.title} step`});
  const pythonFirst=screen.getByRole('region',{name:`${problem.title} walkthrough`});
  const pythonSecond=screen.getByRole('region',{name:`${problem.title} · ${alternative.title} walkthrough`});
  for(const [panel,code] of [[pythonFirst,solution.code],[pythonSecond,alternative.code]] as const) {
    expect([...panel.querySelectorAll('.traversal-line-content')].map(line=>line.textContent).join('\n')).toBe(code);
    expect((within(panel).getByRole('slider') as HTMLInputElement).value).toBe('0');
    expect(within(panel).getByRole('region',{name:'Debugger variables'})).toBeTruthy();
  }
  fireEvent.click(within(pythonSecond).getByRole('button',{name:'Next →'}));
  expect((within(pythonFirst).getByRole('slider') as HTMLInputElement).value).toBe('0');
  expect((within(pythonSecond).getByRole('slider') as HTMLInputElement).value).toBe('1');
});

it('shows both island solutions, loads independent players, and shares the highlight preference',async()=>{
  const problem=neetcodeTopics.flatMap(topic=>topic.problems).find(problem=>problem.id===200)!;
  const islandTopic:NeetCodeTopic={name:'Graphs',problems:[problem],templates:[{...topics[0].templates[0],problemIds:[200]}]};
  render(<MemoryRouter><NeetCodeView topics={[islandTopic]} storagePrefix="nc250" title="NeetCode" description="Templates"/></MemoryRouter>);
  fireEvent.click(screen.getByRole('button',{name:/^Graphs 1 template/}));
  fireEvent.click(screen.getByRole('button',{name:'Expand solution'}));
  expect(await screen.findByRole('heading',{name:'Recursive DFS · JavaScript Solution'})).toBeTruthy();
  expect(screen.getByRole('heading',{name:'Alternative: Iterative DFS (explicit stack)'})).toBeTruthy();
  await screen.findByRole('slider',{name:/Number of Islands · Iterative DFS/});
  await screen.findByRole('slider',{name:'Number of Islands step'});
  const recursive=screen.getByRole('region',{name:'Number of Islands walkthrough'});
  const iterative=screen.getByRole('region',{name:'Number of Islands · Iterative DFS (explicit stack) walkthrough'});
  fireEvent.click(within(iterative).getByRole('checkbox',{name:'Highlight code'}));
  for(const panel of [recursive,iterative])expect((within(panel).getByRole('checkbox') as HTMLInputElement).checked).toBe(false);
  fireEvent.click(within(iterative).getByRole('button',{name:'Next →'}));
  expect((within(iterative).getByRole('slider') as HTMLInputElement).value).toBe('1');
  expect((within(recursive).getByRole('slider') as HTMLInputElement).value).toBe('0');
  fireEvent.click(screen.getByRole('button',{name:'Python'}));
  expect(screen.queryByLabelText('Walkthrough JavaScript code')).toBeNull();
  await screen.findByRole('slider',{name:'Number of Islands step'});
  await screen.findByRole('slider',{name:/Number of Islands · Iterative DFS/});
  expect(screen.getAllByLabelText('Walkthrough Python code')).toHaveLength(2);
  expect(screen.getByRole('heading',{name:'Recursive DFS · Python Solution'})).toBeTruthy();
  expect(screen.getByRole('heading',{name:'Alternative: Iterative DFS (explicit stack)'})).toBeTruthy();
  expect(document.body.textContent).toContain('stack.append((nr, nc))');
});

describe('shared template tab preference', () => {
  const selectedTemplateButtons = (name: string) => screen.getAllByRole('button', { name, pressed: true }).filter(button => button.closest('.neetcode-template'));
  it('syncs open and newly opened topics, survives remounting, and follows the chosen language', () => {
    let page = showPage();
    fireEvent.click(screen.getByRole('button', { name: /^Arrays 1 template/ }));
    fireEvent.click(screen.getByRole('button', { name: 'JavaScript', pressed: false }));
    expect(JSON.parse(localStorage.getItem('nc250-template-tab')!)).toBe('code');

    fireEvent.click(screen.getByRole('button', { name: /^Trees 1 template/ }));
    expect(selectedTemplateButtons('JavaScript')).toHaveLength(2);

    page.unmount();
    page = showPage();
    expect(selectedTemplateButtons('JavaScript')).toHaveLength(2);
    fireEvent.click(screen.getByRole('button', { name: 'Python' }));
    expect(selectedTemplateButtons('Python')).toHaveLength(2);

    fireEvent.click(screen.getAllByRole('button', { name: 'Pseudocode' })[1]);
    expect(screen.getAllByRole('button', { name: 'Pseudocode', pressed: true })).toHaveLength(2);
    expect(JSON.parse(localStorage.getItem('nc250-template-tab')!)).toBe('pseudocode');
    page.unmount();
    showPage();
    expect(screen.getAllByRole('button', { name: 'Pseudocode', pressed: true })).toHaveLength(2);
  });

  it('keeps the preference scoped to its page', () => {
    localStorage.setItem('nc250-template-tab', JSON.stringify('code'));
    showPage('nc150');
    fireEvent.click(screen.getByRole('button', { name: /^Arrays 1 template/ }));
    expect(screen.getByRole('button', { name: 'Pseudocode', pressed: true })).toBeTruthy();
    expect(JSON.parse(localStorage.getItem('nc250-template-tab')!)).toBe('code');
  });
});
