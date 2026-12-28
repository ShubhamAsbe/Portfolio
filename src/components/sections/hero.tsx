import { ArrowRight, Download } from "lucide-react";
import { SocialLinks } from "@/components/layout/social-links";
import { SystemTrace, type TraceSystem } from "@/components/sections/system-trace";
import { Avatar } from "@/components/ui/avatar";
import { ButtonLink } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { getProject, heroProjectSlugs } from "@/data/projects";

const systems: TraceSystem[] = heroProjectSlugs.flatMap((slug) => {
  const project = getProject(slug);
  const flow = project?.architecture?.flows.at(-1);
  if (!project || !flow) return [];
  return [{ slug, label: project.kind, title: project.title, flow, outcome: project.outcomes[0] }];
});

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate scroll-mt-16 overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="hero-grid absolute inset-0" />
        <div className="hero-glow absolute -top-40 right-[-10%] size-[46rem]" />
      </div>

      <div className="container-page grid items-center gap-14 py-16 md:py-24 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16 lg:py-16">
        <div>
          <div className="flex items-center gap-4">
            <Avatar />
            <div>
              <p className="text-lg font-semibold tracking-tight">{profile.name}</p>
              <p className="text-[0.95rem] leading-snug text-muted">{profile.titles.join(" | ")}</p>
            </div>
          </div>

          <h1
            id="hero-title"
            className="mt-9 text-[clamp(2.6rem,7.2vw,4.5rem)] leading-[1.03] font-semibold tracking-[-0.035em]"
          >
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.intro}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="/#projects">
              View Projects <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={profile.resume.path}
              download={profile.resume.downloadName}
              variant="secondary"
            >
              <Download className="size-4" aria-hidden="true" /> Download Resume
            </ButtonLink>
            <ButtonLink href="/#contact" variant="ghost">
              Contact Me
            </ButtonLink>
          </div>
          <SocialLinks className="mt-5 -ml-3" />
        </div>

        <SystemTrace systems={systems} />
      </div>
    </section>
  );
}
