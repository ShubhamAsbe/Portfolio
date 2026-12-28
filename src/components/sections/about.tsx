import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { profile } from "@/data/profile";

export function About() {
  const [lead, ...rest] = profile.about;
  return (
    <Section id="about" title="About me">
      <Reveal className="grid gap-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <p className="text-xl leading-relaxed md:text-2xl md:leading-[1.5]">{lead}</p>
          {rest.map((paragraph) => (
            <p key={paragraph} className="mt-6 max-w-[65ch] leading-relaxed text-muted">
              {paragraph}
            </p>
          ))}
        </div>
        <dl className="self-start">
          {profile.facts.map(({ label, value }) => (
            <div key={label} className="border-b border-line py-4 first:pt-0 last:border-0">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="mt-1 font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
