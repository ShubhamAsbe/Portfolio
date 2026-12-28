import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { skillGroups, type SkillGroup as Group } from "@/data/skills";
import { cn } from "@/lib/cn";

function SkillGroup({ title, skills }: Group) {
  return (
    <div className="grid gap-4 border-b border-line py-6 first:pt-0 last:border-0 last:pb-0 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
      <h3 className="font-medium sm:pt-1">{title}</h3>
      <ul className="flex flex-wrap gap-2">
        {skills.map(({ name, atWork }) => (
          <li
            key={name}
            className={cn(
              "rounded-md border px-3 py-1.5 text-sm",
              atWork ? "border-transparent bg-accent-soft text-accent" : "border-line text-muted",
            )}
          >
            {name}
            {atWork && <span className="sr-only"> (used at work)</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      layout="split"
      intro="Highlighted skills are ones I use in my work at TCS. The others come from my own projects, study and earlier roles."
    >
      <Reveal>
        {skillGroups.map((group) => (
          <SkillGroup key={group.title} {...group} />
        ))}
      </Reveal>
    </Section>
  );
}
