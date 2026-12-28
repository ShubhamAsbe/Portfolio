import type { Flow } from "@/data/projects";

const GAP_X = 56;
const GAP_Y = 22;
const HEIGHT = 72;

/** A small drawing of a project's flow: one column per step, one dot per node. */
export function FlowGlyph({ flow, className }: { flow: Flow; className?: string }) {
  const columns = flow.steps.map((nodes, x) =>
    nodes.map((_, y) => ({
      x: 10 + x * GAP_X,
      y: HEIGHT / 2 + (y - (nodes.length - 1) / 2) * GAP_Y,
    })),
  );
  const width = 20 + (columns.length - 1) * GAP_X;

  return (
    <svg viewBox={`0 0 ${width} ${HEIGHT}`} width={width} height={HEIGHT} aria-hidden="true" className={className}>
      {columns.slice(1).flatMap((column, index) =>
        columns[index].flatMap((from) =>
          column.map((to) => (
            <path
              key={`${from.x}-${from.y}-${to.y}`}
              d={`M${from.x} ${from.y} C${from.x + GAP_X / 2} ${from.y} ${to.x - GAP_X / 2} ${to.y} ${to.x} ${to.y}`}
              fill="none"
              className="stroke-line-strong transition-colors duration-500 group-hover:stroke-accent"
            />
          )),
        ),
      )}
      {columns.flat().map(({ x, y }) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={5} className="fill-surface stroke-accent" strokeWidth={1.5} />
      ))}
    </svg>
  );
}
