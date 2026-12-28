import { ArrowUpRight } from "lucide-react";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { learningRepos, projects } from "@/data/projects";
import { cn } from "@/lib/cn";

export function Projects() {
  return (
    <Section
      id="projects"
      title="Featured projects"
      intro="AI systems built at TCS, plus personal and freelance work. The small drawing on each card sketches how data moves through that system."
    >
      <ul className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug} className={cn("min-w-0", project.wide && "md:col-span-2")}>
            <Reveal className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="mt-16">
        <h3 className="text-xl font-semibold tracking-tight">Practice repositories</h3>
        <p className="mt-2 text-muted">Where I try things out while learning. Rough edges included.</p>
        <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
          {learningRepos.map(({ name, description, url }) => (
            <li key={url} className="border-t border-line">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 py-4"
              >
                <span className="min-w-0">
                  <span className="block font-medium break-words transition-colors group-hover:text-accent">{name}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">{description}</span>
                </span>
                <ArrowUpRight
                  className="mt-1 size-4 shrink-0 text-muted transition-colors group-hover:text-accent"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
