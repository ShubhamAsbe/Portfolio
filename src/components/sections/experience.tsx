import { Award } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { TagList } from "@/components/ui/tag-list";
import { education, experience, leadership, type Milestone, type Role } from "@/data/experience";

function TimelineRole({ role }: { role: Role }) {
  return (
    <li className="relative border-l border-line-strong pb-14 pl-7 last:pb-0 md:pl-10">
      <span
        aria-hidden="true"
        className="absolute top-2 -left-[0.4rem] size-3 rounded-full border-2 border-accent bg-bg"
      />
      <p className="text-sm text-muted">
        {role.period}, {role.location}
      </p>
      <h3 className="mt-1.5 text-2xl font-semibold tracking-tight">{role.company}</h3>
      <p className="mt-1 text-lg text-accent">{role.title}</p>
      {role.context && <p className="mt-3 text-muted">{role.context}</p>}
      {role.award && (
        <p className="mt-4 inline-flex items-center gap-2 rounded-md bg-accent-soft px-3 py-1.5 text-sm text-accent">
          <Award className="size-4 shrink-0" aria-hidden="true" /> {role.award}
        </p>
      )}

      {role.achievements.length > 0 && (
        <ul aria-label="Achievements" className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {role.achievements.map(({ metric, text }) => (
            <li key={text}>
              {metric && <span className="block text-3xl font-semibold tracking-tight">{metric}</span>}
              <span className="mt-1.5 block text-[0.95rem] leading-relaxed text-muted">{text}</span>
            </li>
          ))}
        </ul>
      )}

      <ul aria-label="Responsibilities" className="mt-7 max-w-[65ch] list-disc space-y-2.5 pl-5 leading-relaxed text-muted marker:text-line-strong">
        {role.responsibilities.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <TagList items={role.stack} className="mt-6" />
    </li>
  );
}

function Milestones({ title, items }: { title: string; items: Milestone[] }) {
  return (
    <div>
      <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
      <ul className="mt-5 space-y-6">
        {items.map((item) => (
          <li key={item.title + item.place}>
            <p className="font-medium">{item.title}</p>
            <p className="mt-1 text-[0.95rem] text-muted">{item.place}</p>
            <p className="mt-1 text-[0.95rem] text-muted">{item.period}</p>
            <p className="mt-1 text-[0.95rem] text-accent">{item.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      title="Experience"
      layout="split"
      intro="What I've worked on, and what changed because of it."
    >
      <ol>
        {experience.map((role) => (
          <TimelineRole key={role.company} role={role} />
        ))}
      </ol>
      <Reveal className="mt-16 grid gap-12 border-t border-line pt-12 sm:grid-cols-2">
        <Milestones title="Education" items={education} />
        <Milestones title="Leadership" items={leadership} />
      </Reveal>
    </Section>
  );
}
