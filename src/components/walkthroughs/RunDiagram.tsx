import type { RunFrame, RunKind } from '../../data/walkthroughs/dailyRuns';

export default function RunDiagram({ kind, nums, frame }: {
  kind: RunKind; nums: number[]; frame: RunFrame;
}) {
  const { edit, jumps, focus, bands, tables, result, rejected } = frame;
  const hasRows = kind === 'arithmetic' && !!tables;
  const margin = hasRows ? 84 : 12;
  const pitch = Math.min(68, (480 - margin - 12) / nums.length);
  const x = (i: number) => (480 + margin - 12) / 2 + (i - (nums.length - 1) / 2) * pitch;
  const width = pitch - 8;
  const value = (i: number) => i === frame.blank ? '?' : i === edit?.index ? edit.value : nums[i];
  const alt = [
    'Values ' + nums.map((_, i) => value(i)).join(', '),
    frame.blank !== undefined && `Open slot at index ${frame.blank}, originally ${nums[frame.blank]}`,
    edit && `Index ${edit.index} changes from ${nums[edit.index]} to ${edit.value}`,
    ...(jumps ?? []).map(([a, b, label]) => `Index ${a} to ${b}, ${label}`),
    ...((bands ?? []).map(([a, b]) => `Run from index ${a} to ${b}`)),
    tables && `Original ending lengths ${tables.ending.join(', ')}. Starting lengths ${tables.starting.join(', ')}`,
  ].filter(Boolean).join('. ');

  return <svg className="run-diagram" viewBox="0 0 480 258" role="img" aria-label={alt} focusable="false">
    <g className={bands || tables || edit || frame.blank !== undefined ? 'run-track' : 'run-track intro'}>
      {jumps?.map(([a, b, label]) => {
        const color = result ? 'win' : rejected || label === '>' ? 'miss' : 'ink';
        const start = x(a) + 5, end = x(b) - 5;
        return <g key={`${a}-${b}-${label}`} className={'jump ' + color}>
          <text x={(start + end) / 2} y="20">{label}</text>
          <path className="jump-path" pathLength="1" d={`M${start} 49 Q${(start + end) / 2} 10 ${end} 49`} />
          <path d={`M${end - 8} 48 L${end} 49 l-2 -8`} />
        </g>;
      })}
      {hasRows && <text className="row-label" x="6" y="104">nums</text>}
      {nums.map((_, i) => {
        const active = focus?.includes(i) || edit?.index === i || frame.blank === i;
        const band = bands?.findIndex(([a, b]) => a <= i && i <= b) ?? -1;
        const color = active ? (rejected ? 'miss' : 'active') : band < 0 ? '' : result ? 'win' : band ? 'second' : 'first';
        return <g key={i} className={'array-cell ' + color} transform={`translate(${x(i)},0)`}>
          <text className="index" y="66">{hasRows && focus?.includes(i) ? 'i=' + i : i}</text>
          <rect x={-width / 2} y="76" width={width} height="48" rx="6"/>
          <text className="digit" key={value(i)} y="107">{value(i)}</text>
        </g>;
      })}
      {bands?.map(([a, b], j) => {
        const left = x(a) - width / 2 + 2, right = x(b) + width / 2 - 2;
        const y = hasRows ? 128 : 153;
        const count = b - a + 1;
        return <g key={j} className={'run-span ' + (result ? 'win' : j ? 'second' : 'first')}>
          <path d={`M${left} ${y} v6 H${right} v-6`}/>
          {!hasRows && <text x={(left + right) / 2} y="183">{count === 1 ? 1 : 'length ' + count}</text>}
        </g>;
      })}
      {edit && <text className="was" x={x(edit.index)} y="148" key={edit.index + '-' + edit.value}>{nums[edit.index]}→{edit.value}</text>}
      {!hasRows && bands?.map(([a, b], i) => a === b ? null :
        <text className="range-label" key={i} x={(x(a) + x(b)) / 2} y="208">index {a}–{b}</text>)}
      {tables && <text x="240" y="250" className="range-label">Run lengths before any change</text>}
      {tables && (['ending', 'starting'] as const).map((row, k) =>
        <g key={row} transform={`translate(0,${155 + k * 41})`}>
          <text className="row-label" x="6" y="22">{row}</text>
          {tables[row].map((count, i) => {
            const active = frame.write?.[0] === row && frame.write[1] === i;
            const read = frame.read?.[row] === i;
            return <g key={i} className={'count-cell ' + (active ? 'active' : read ? k ? 'second' : 'first' : '')}>
              <rect x={x(i) - width / 2} width={width} height="33" rx="5" />
              <text key={count} className="digit" x={x(i)} y="23">{count}</text>
            </g>;
          })}
        </g>)}
    </g>
  </svg>;
}
