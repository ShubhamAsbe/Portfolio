import { ArrowRight, Lock } from "lucide-react";
import { FlowGlyph } from "@/components/projects/flow-glyph";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button";
import { TagList } from "@/components/ui/tag-list";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/cn";

export function ProjectCard({ project }: { project: Project }) {
  const { slug, title, kind, summary, problem, approach, stack, outcomes, repo, codeNote, wide } = project;
  const flow = project.architecture?.flows[0];

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong md:p-8">
      <div className={cn("flex-1", wide && "lg:grid lg:grid-cols-2 lg:gap-14")}>
        <div>
          {flow && <FlowGlyph flow={flow} className="mb-6 h-auto max-w-full" />}
          <h3 className={cn("font-semibold tracking-tight", wide ? "text-2xl md:text-3xl" : "text-2xl")}>{title}</h3>
          <p className="mt-1.5 text-sm text-accent">{kind}</p>
          <p className="mt-4 text-[1.0625rem] leading-relaxed">{summary}</p>
          {wide && <TagList items={stack} className="mt-6" />}
        </div>

        <div className={cn(wide && "lg:pt-1")}>
          <dl className={cn("mt-6 space-y-4 text-[0.95rem] leading-relaxed", wide && "lg:mt-0")}>
            <div>
              <dt className="font-medium">Problem</dt>
              <dd className="mt-1 text-muted">{problem}</dd>
            </div>
            <div>
              <dt className="font-medium">Approach</dt>
              <dd className="mt-1 text-muted">{approach}</dd>
            </div>
          </dl>

          <ul aria-label="Outcomes" className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5">
            {outcomes.map(({ value, label }) => (
              <li key={label}>
                <span className="block text-xl font-semibold tracking-tight">{value}</span>
                <span className="mt-1 block text-sm leading-snug text-muted">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {!wide && <TagList items={stack} className="mt-6" />}

      <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-3">
        <ButtonLink href={`/projects/${slug}`} variant="secondary" aria-label={`View details of ${title}`}>
          View Details <ArrowRight className="size-4" aria-hidden="true" />
        </ButtonLink>
        {repo && (
          <ButtonLink href={repo} variant="ghost" aria-label={`${title} on GitHub`}>
            <GitHubIcon className="size-4" /> GitHub
          </ButtonLink>
        )}
        {!repo && codeNote && (
          <p className="flex items-center gap-2 text-sm text-muted">
            <Lock className="size-3.5 shrink-0" aria-hidden="true" /> {codeNote}
          </p>
        )}
      </div>
    </article>
  );
}
