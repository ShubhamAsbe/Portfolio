import { Mail } from "lucide-react";
import { ContactForm } from "@/components/sections/contact-form";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { Section } from "@/components/ui/section";
import { profile } from "@/data/profile";

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
  { label: "LinkedIn", value: "shubham-asbe", href: profile.links.linkedin, Icon: LinkedInIcon },
  { label: "GitHub", value: "ShubhamAsbe", href: profile.links.github, Icon: GitHubIcon },
];

export function Contact() {
  return (
    <Section
      id="contact"
      title="Get in touch"
      intro="Hiring for an AI engineering role, or working on something with LLMs? I'd like to hear about it."
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-20">
        <ul className="self-start">
          {channels.map(({ label, value, href, Icon }) => (
            <li key={label} className="border-b border-line last:border-0">
              <a
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center gap-4 py-4"
              >
                <Icon className="size-5 shrink-0 text-accent" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm text-muted">{label}</span>
                  <span className="block font-medium break-words transition-colors group-hover:text-accent">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <ContactForm />
      </div>
    </Section>
  );
}
