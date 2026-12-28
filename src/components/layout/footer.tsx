import { SocialLinks } from "@/components/layout/social-links";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-wrap items-center justify-between gap-4 py-8 text-sm text-muted">
        <p>
          {profile.fullName}, {profile.title} in {profile.location}
        </p>
        <SocialLinks className="-mr-2.5" />
      </div>
    </footer>
  );
}
