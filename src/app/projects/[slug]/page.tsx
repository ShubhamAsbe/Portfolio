import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FlowDiagram } from "@/components/projects/flow-diagram";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { TagList } from "@/components/ui/tag-list";
import { getProject, projects } from "@/data/projects";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const url = `/projects/${project.slug}`;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", title: project.title, description: project.summary, url },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const { architecture } = project;

  return (
    <article className="container-page py-10 md:py-16">
      <Link
        href="/#projects"
        className="-ml-1 inline-flex min-h-11 items-center gap-2 rounded-md px-1 text-muted transition-colors hover:text-text"
      >
        <ArrowLeft className="size-4" aria-hidden="true" /> All projects
      </Link>

      <header className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h1 className="text-[clamp(2.25rem,5.5vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-muted">{project.summary}</p>
          <div className="mt-8">
            {project.repo ? (
              <ButtonLink href={project.repo}>
                <GitHubIcon className="size-4" /> View code on GitHub
              </ButtonLink>
            ) : (
              <p className="flex items-center gap-2 text-sm text-muted">
                <Lock className="size-3.5 shrink-0" aria-hidden="true" /> {project.codeNote}
              </p>
            )}
          </div>
        </div>
        <dl className="space-y-5 self-end">
          <div>
            <dt className="text-sm text-muted">Type</dt>
            <dd className="mt-1 font-medium">{project.kind}</dd>
          </div>
          {project.period && (
            <div>
              <dt className="text-sm text-muted">Period</dt>
              <dd className="mt-1 font-medium">{project.period}</dd>
            </div>
          )}
          <div>
            <dt className="text-sm text-muted">Stack</dt>
            <dd className="mt-2">
              <TagList items={project.stack} />
            </dd>
          </div>
        </dl>
      </header>

      <ul aria-label="Outcomes" className="mt-14 grid gap-8 border-y border-line py-8 sm:grid-cols-2">
        {project.outcomes.map(({ value, label }) => (
          <li key={label}>
            <span className="block text-4xl font-semibold tracking-tight text-accent">{value}</span>
            <span className="mt-2 block text-muted">{label}</span>
          </li>
        ))}
      </ul>

      <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-16">
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Problem</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{project.problem}</p>
        </section>
        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Approach</h2>
          <p className="mt-4 text-lg leading-relaxed text-muted">{project.approach}</p>
        </section>
      </div>

      {architecture && (
        <Reveal className="mt-20">
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">Architecture</h2>
            {architecture.note && (
              <p className="mt-3 max-w-[65ch] leading-relaxed text-muted">{architecture.note}</p>
            )}
            <div className="mt-8 space-y-5">
              {architecture.flows.map((flow) => (
                <FlowDiagram key={flow.name} flow={flow} />
              ))}
            </div>
          </section>
        </Reveal>
      )}

      <div className="mt-20 border-b border-line">
        {project.details.map(({ heading, points }) => (
          <section
            key={heading}
            className="grid gap-4 border-t border-line py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-10"
          >
            <h2 className="text-xl font-semibold tracking-tight">{heading}</h2>
            <ul className="max-w-[65ch] list-disc space-y-3 pl-5 leading-relaxed text-muted marker:text-line-strong">
              {points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <Link href={`/projects/${next.slug}`} className="group mt-10 flex items-center justify-between gap-6 py-4">
        <span>
          <span className="block text-sm text-muted">Next project</span>
          <span className="mt-1 block text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent">
            {next.title}
          </span>
        </span>
        <ArrowRight
          className="size-6 shrink-0 text-muted transition-all group-hover:translate-x-1 group-hover:text-accent"
          aria-hidden="true"
        />
      </Link>
    </article>
  );
}
