import { useId } from 'react';
import type { Board, Edge, Graph, Grid, Row } from '../../data/daily-questions/animations/story';
import './dailyDiagram.css';

const has = (indices: Row['hot'], i: number) => (Array.isArray(indices) ? indices.includes(i) : indices === i);
const center = (n: number, i: number, pitch: number) => (i - (n - 1) / 2) * pitch;

function Strip({
  row,
  y,
  height,
  indices,
  paired,
}: {
  row: Row;
  y: number;
  height: number;
  indices: boolean;
  paired?: boolean;
}) {
  const n = Math.max(1, row.slots ?? row.cells.length);
  const space = row.result ? 202 : paired ? 428 : 380;
  const longNumber = n === 1 && String(row.cells[0]).length > 4;
  const pitch = Math.min(paired ? 50 : longNumber ? 148 : 72, space / n);
  const x = (i: number) => (row.result ? 196 : paired ? 260 : 280) + center(n, i + (row.offset ?? 0), pitch);
  const width = pitch - (row.cuts ? 14 : paired && n > 10 ? 4 : 6);
  const { link, band } = row;
  return (
    <g className="strip" transform={`translate(0,${y})`}>
      <text className="strip-label" x={paired ? 36 : 86} y={height / 2 + 5}>
        {row.label}
      </text>
      {row.result && (
        <text className="strip-result" x="386" y={height / 2 + 6}>
          {row.result}
        </text>
      )}
      {indices &&
        Array.from({ length: n }, (_, i) => (
          <text className="index" key={i} x={x(i - (row.offset ?? 0))} y="-10">
            {row.columnLabels?.[i] ?? i}
          </text>
        ))}
      {link && link[0] !== link[1] && (
        <g className="strip-link" key={link.join('-')}>
          <path
            className="jump-path"
            pathLength="1"
            d={`M${x(link[0])} -4 v-6 Q${x(link[0])} -16 ${x(link[0]) + Math.sign(link[1] - link[0]) * 6} -16 H${x(link[1]) - Math.sign(link[1] - link[0]) * 6} Q${x(link[1])} -16 ${x(link[1])} -10 V-4`}
          />
          <path d={`M${x(link[1]) - 5} -9 l5 6 5 -6`} />
        </g>
      )}
      {row.cells.length === 0 && (
        <text className="empty" x={280} y={height / 2 + 6}>
          empty
        </text>
      )}
      {row.cells.map((cell, i) => {
        const color = has(row.bad, i)
          ? 'miss'
          : has(row.hot, i)
            ? 'active'
            : has(row.good, i)
              ? 'win'
              : has(row.read, i)
                ? 'second'
                : band && i >= band[0] && i <= band[1]
                  ? 'first'
                  : '';
        const fontSize = Math.min(height * 0.55, 22, (width - 5) / Math.max(1, String(cell).length * 0.62));
        return (
          <g key={i} className={`array-cell ${color} ${has(row.dim, i) ? 'past' : ''}`}>
            <rect x={x(i) - width / 2} width={width} height={height} rx="6" />
            <text key={cell} className="digit" x={x(i)} y={height / 2 + fontSize * 0.34} style={{ fontSize }}>
              {cell}
            </text>
          </g>
        );
      })}
      {row.cuts?.map((cut) => (
        <path className="slice-cut" key={cut} d={`M${x(cut) - pitch / 2} -1 v${height + 2}`} />
      ))}
      {band && (
        <path
          className="strip-bracket"
          d={`M${x(band[0]) - width / 2} ${height + 3}v4H${x(band[1]) + width / 2}v-4`}
        />
      )}
    </g>
  );
}

function Field({ grid, height }: { grid: Grid; height: number }) {
  const cols = grid.cells[0].length;
  const side = Math.min(59, 415 / cols, (height - 24) / grid.cells.length);
  const x = (c: number) => 250 + center(cols, c, side);
  const y = (r: number) => height / 2 + 10 + center(grid.cells.length, r, side);
  return (
    <g>
      {grid.cells[0].map((_, c) => (
        <text className="index" key={c} x={x(c)} y={y(0) - side / 2 - 6}>
          {c}
        </text>
      ))}
      {grid.cells.map((cells, r) => (
        <g key={r}>
          <text className="index" x={x(0) - side / 2 - 14} y={y(r) + 6}>
            {r}
          </text>
          {cells.map((cell, c) => {
            const inside = ([a, b]: Edge) => a === r && b === c;
            const active = grid.focus && inside(grid.focus);
            const color = active
              ? 'active'
              : grid.region?.some(inside)
                ? 'first'
                : grid.found?.some(inside)
                  ? 'win'
                  : grid.isolate
                    ? 'past'
                    : cell
                      ? 'second'
                      : 'past';
            const value = grid.heights?.[r]?.[c] ?? cell;
            return (
              <g key={c} className={color}>
                <rect x={x(c) - side / 2 + 2} y={y(r) - side / 2 + 2} width={side - 4} height={side - 4} rx="5" />
                <text key={value} className="digit" x={x(c)} y={y(r) + 7}>
                  {value}
                </text>
              </g>
            );
          })}
        </g>
      ))}
    </g>
  );
}

function Network({ graph, height }: { graph: Graph; height: number }) {
  const { nodes, edges, levels, directed, active, focus, groups, blocked } = graph;
  const marker = useId().replace(/:/g, '');
  const radius = levels ? 18 : nodes.length >= 8 ? 17 : 20;
  const positions = nodes.map((_, i) => {
    if (levels) {
      const r = levels.findIndex((level) => level.includes(i));
      const level = levels[r];
      return [
        240 + center(level.length, level.indexOf(i), Math.min(125, 440 / level.length)),
        22 + ((height - 44) * r) / Math.max(1, levels.length - 1),
      ];
    }
    const angle = ((i + 0.5) * 2 * Math.PI) / nodes.length;
    return [240 - Math.sin(angle) * 163, height / 2 - Math.cos(angle) * (height / 2 - 26)];
  });
  function draw([a, b]: Edge, key: number, highlight = false) {
    const [x, y] = positions[a],
      [u, v] = positions[b];
    const dx = u - x,
      dy = v - y,
      len = Math.hypot(dx, dy);
    const bend = directed && edges.some(([s, t]) => s === b && t === a) ? 26 : 0;
    const cx = (x + u) / 2 - (dy * bend) / len,
      cy = (y + v) / 2 + (dx * bend) / len;
    const stop = Math.hypot(cx - u, cy - v);
    const t = (radius + (directed ? 5 : 0)) / stop;
    const d = `M${x} ${y}Q${cx} ${cy} ${u + (cx - u) * t} ${v + (cy - v) * t}`;
    return (
      <path
        key={highlight ? `focus-${a}-${b}` : key}
        className={!highlight ? 'edge' : 'jump-path ' + (blocked ? 'blocked' : 'joining')}
        pathLength="1"
        d={d}
        markerEnd={directed ? `url(#${marker})` : undefined}
      />
    );
  }
  return (
    <g>
      <defs>
        <marker id={marker} markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
          <polygon points="0,0 5,3 0,6" fill="var(--run-outline)" />
        </marker>
      </defs>
      {edges.map((e, i) => draw(e, i))}
      {focus && focus[0] !== focus[1] && draw(focus, -1, true)}
      {nodes.map((node, i) => {
        const color =
          active === i
            ? 'active'
            : focus?.includes(i)
              ? blocked
                ? 'miss'
                : 'second'
              : graph.visited?.includes(i)
                ? 'win'
                : groups
                  ? ['first', 'second', 'win', ''][groups[i] % 4]
                  : '';
        return (
          <g
            key={i}
            className={`vertex ${color}`}
            style={{ transform: `translate(${positions[i][0]}px, ${positions[i][1]}px)` }}
          >
            <rect x={-radius} y={-radius} rx={graph.square ? 5 : radius} width={2 * radius} height={2 * radius} />
            <text className="digit" style={{ fontSize: String(node).length > 1 ? 16 : 21 }} y="6">
              {node}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function describeRow(r: Row) {
  const offset = r.offset ?? 0;
  const marks = (['bad', 'hot', 'good', 'read'] as const).flatMap((key) => {
    const indices = r.cells.flatMap((_, i) => (has(r[key], i) ? [i + offset] : []));
    const labels = { bad: 'Rejected', hot: 'Current', good: 'Accepted', read: 'Referenced' };
    return indices.length ? [labels[key] + ' at ' + indices.join(', ')] : [];
  });
  return [
    r.label + ' ' + (r.cells.join(' ') || 'empty'),
    offset ? 'Starts at index ' + offset : undefined,
    r.band && 'Span ' + r.band.join(' to '),
    r.link && 'Link ' + r.link.join(' to '),
    ...marks,
  ];
}

export default function DailyDiagram({ board }: { board: Board }) {
  const { rows, graph, grid, note, bounds, pairHeadings } = board;
  const compact = graph || grid || bounds;
  const top = graph || grid ? 244 - rows.length * 48 : bounds ? 92 : 0;
  const showIndices = !compact && !rows[0]?.link;
  const count = rows.length;
  const available = 254 - top - (note ? 30 : 0) - (showIndices ? 21 : 0);
  const pitch = Math.min(78, available / Math.max(1, count));
  const height = Math.min(49, pitch - (rows.some((r) => r.link) ? 25 : rows[0]?.result ? 10 : 14));
  const start = top + (showIndices ? 21 : 0) + (available - pitch * count) / 2 + pitch - height - 7;
  const alt = [
    bounds && `Low ${bounds[0]}, midpoint ${bounds[1]}, high ${bounds[2]}`,
    graph && 'Nodes ' + graph.nodes.join(', '),
    graph &&
      graph.edges.length > 0 &&
      'Edges ' + graph.edges.map(([a, b]) => graph.nodes[a] + ' to ' + graph.nodes[b]).join(', '),
    graph?.focus &&
      (graph.blocked ? 'Blocked ' : 'Selected ') + graph.focus.map((i) => graph.nodes[i]).join(' to '),
    grid?.focus && `Row ${grid.focus[0]}, column ${grid.focus[1]}`,
    grid?.region?.length &&
      (grid.isolate ? 'Base at ' : 'Selected cells ') + grid.region.map((p) => p.join(', ')).join(' and '),
    grid &&
      (grid.heights ? 'Heights ' : 'Grid ') + (grid.heights ?? grid.cells).map((r) => r.join(' ')).join(', '),
    ...rows.flatMap((r, i) => [
      i % 2 === 0 && pairHeadings?.[i / 2],
      r.columnLabels?.join(', '),
      ...describeRow(r),
      r.cuts?.length ? 'Cut before index ' + r.cuts.join(' and ') : undefined,
      r.result,
    ]),
    note,
  ]
    .filter(Boolean)
    .join('. ');
  return (
    <svg
      className="run-diagram daily-board"
      viewBox="0 0 480 260"
      role="img"
      aria-label={alt}
      data-paired={pairHeadings ? '' : undefined}
      data-results={rows[0]?.result ? '' : undefined}
    >
      {grid && <Field grid={grid} height={top - 4} />}
      {graph && <Network graph={graph} height={top - 5} />}
      {bounds && (
        <g>
          <path className="edge" d="M40 63 H440" />
          {bounds.map((v, i) => (
            <g key={i} className={i === 1 ? 'active' : 'first'}>
              <text className="strip-label" style={{ textAnchor: 'middle' }} x={80 + i * 160} y="26">
                {['low', 'mid', 'high'][i]}
              </text>
              <rect width="145" height="42" rx="6" x={7 + i * 160} y="39" />
              <text className="digit" key={v} style={{ fontSize: 19 }} x={80 + i * 160} y="66">
                {v}
              </text>
            </g>
          ))}
        </g>
      )}
      {pairHeadings?.map((heading, i) => (
        <text key={i} className="pair-heading" x="240" y={18 + 114 * i}>
          {heading}
        </text>
      ))}
      {rows.map((r, i) => (
        <Strip
          key={i + r.label}
          row={r}
          paired={!!pairHeadings}
          y={pairHeadings ? 26 + Math.floor(i / 2) * 114 + (i % 2) * 41 : start + i * pitch}
          height={pairHeadings ? 34 : height}
          indices={!pairHeadings && i === 0 && showIndices}
        />
      ))}
      {note && (
        <text className="strip-note" x="240" y="250">
          {note}
        </text>
      )}
    </svg>
  );
}
