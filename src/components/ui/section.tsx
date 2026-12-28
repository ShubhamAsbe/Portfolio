import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionProps = {
  id: string;
  title: string;
  intro?: string;
  /** "split" puts the heading beside the content on large screens. */
  layout?: "stack" | "split";
  children: ReactNode;
};

export function Section({ id, title, intro, layout = "stack", children }: SectionProps) {
  const split = layout === "split";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-16 border-t border-line py-20 md:py-28"
    >
      <div className={cn("container-page", split && "lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16")}>
        <div className={cn("mb-10 md:mb-12", split && "lg:sticky lg:top-28 lg:mb-0 lg:self-start")}>
          <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight md:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-4 max-w-xl leading-relaxed text-muted">{intro}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
