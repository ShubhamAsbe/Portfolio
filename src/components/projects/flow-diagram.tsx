import { ArrowDown, ArrowRight } from "lucide-react";
import type { Flow } from "@/data/projects";

/** Architecture diagram: left to right on large screens, top to bottom on small. */
export function FlowDiagram({ flow }: { flow: Flow }) {
  return (
    <figure className="rounded-2xl border border-line bg-surface p-5 md:p-8">
      <figcaption className="mb-6 font-medium">{flow.name}</figcaption>
      <ol className="flex flex-col lg:flex-row lg:items-stretch">
        {flow.steps.map((nodes, index) => (
          <li key={nodes[0].title} className="flex min-w-0 flex-col lg:flex-1 lg:flex-row lg:items-center">
            {index > 0 && (
              <span aria-hidden="true" className="grid shrink-0 place-items-center py-2 text-accent lg:px-2 lg:py-0">
                <ArrowDown className="size-4 lg:hidden" />
                <ArrowRight className="hidden size-4 lg:block" />
              </span>
            )}
            <ul className="grid min-w-0 flex-1 gap-2 sm:auto-cols-fr sm:grid-flow-col lg:grid-flow-row lg:auto-cols-auto">
              {nodes.map(({ title, detail }) => (
                <li
                  key={title}
                  className="flex min-w-0 flex-col justify-center rounded-lg border border-line-strong bg-raised px-3.5 py-3 text-center lg:min-h-16"
                >
                  <span className="text-[0.95rem] leading-snug font-medium">{title}</span>
                  {detail && <span className="mt-1 text-[0.8125rem] leading-snug text-muted">{detail}</span>}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </figure>
  );
}
