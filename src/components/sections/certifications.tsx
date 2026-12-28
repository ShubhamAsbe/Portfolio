import { ArrowUpRight, BadgeCheck } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { certifications, type Certification } from "@/data/certifications";

const fullName = ({ name, level }: Certification) => (level ? `${name} - ${level}` : name);
const meta = ({ issuer, issued }: Certification) => (issued ? `${issuer}, ${issued}` : issuer);

function FeaturedCertification({ item }: { item: Certification }) {
  return (
    <article className="flex h-full flex-col items-start gap-6 rounded-2xl border border-line bg-surface p-6 sm:flex-row sm:items-center md:p-8">
      {item.badge && (
        <Image src={item.badge} alt={`${fullName(item)} badge`} width={128} height={128} className="size-28 md:size-32" />
      )}
      <div>
        <h3 className="text-2xl leading-tight font-semibold tracking-tight">{fullName(item)}</h3>
        <p className="mt-2 text-muted">{meta(item)}</p>
        {item.credentialUrl && (
          <ButtonLink href={item.credentialUrl} variant="secondary" className="mt-5">
            Verify credential <ArrowUpRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        )}
      </div>
    </article>
  );
}

function CertificationRow({ item }: { item: Certification }) {
  return (
    <li className="flex items-center gap-4 border-t border-line py-4">
      {item.badge ? (
        <Image src={item.badge} alt="" width={48} height={48} className="size-12 shrink-0" />
      ) : (
        <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-raised text-accent">
          <BadgeCheck className="size-5" aria-hidden="true" />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <h3 className="leading-snug font-medium">{fullName(item)}</h3>
        <p className="mt-0.5 text-sm text-muted">{meta(item)}</p>
      </div>
      {item.credentialUrl && (
        <a
          href={item.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Verify ${fullName(item)}`}
          className="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm font-medium text-accent hover:underline"
        >
          Verify <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      )}
    </li>
  );
}

export function Certifications() {
  const featured = certifications.filter((item) => item.featured);
  const others = certifications.filter((item) => !item.featured);

  return (
    <Section id="certifications" title="Certifications">
      <Reveal>
        <div className="grid gap-5 lg:grid-cols-2">
          {featured.map((item) => (
            <FeaturedCertification key={fullName(item)} item={item} />
          ))}
        </div>
        <ul className="mt-10 grid gap-x-10 md:grid-cols-2">
          {others.map((item) => (
            <CertificationRow key={fullName(item)} item={item} />
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
