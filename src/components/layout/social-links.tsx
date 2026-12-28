import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";

const links = [
  { label: "GitHub profile", href: profile.links.github, Icon: GitHubIcon },
  { label: "LinkedIn profile", href: profile.links.linkedin, Icon: LinkedInIcon },
];

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center", className)}>
      {links.map(({ label, href, Icon }) => (
        <li key={href}>
          <a
            href={href}
            target="_blank"
            rel="me noopener noreferrer"
            aria-label={label}
            className="grid size-11 place-items-center rounded-lg text-muted transition-colors hover:bg-raised hover:text-text"
          >
            <Icon className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
