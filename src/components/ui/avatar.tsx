import Image from "next/image";
import { profile } from "@/data/profile";

/** Shows profile.photo when set, otherwise a monogram placeholder. */
export function Avatar() {
  if (profile.photo) {
    return (
      <Image
        src={profile.photo}
        alt={`Portrait of ${profile.name}`}
        width={144}
        height={144}
        preload
        className="size-16 rounded-2xl border border-line-strong object-cover md:size-[4.5rem]"
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={`${profile.name}, photo placeholder`}
      className="grid size-16 shrink-0 place-items-center rounded-2xl border border-line-strong bg-surface text-xl font-semibold tracking-tight text-accent md:size-[4.5rem]"
    >
      {profile.initials}
    </div>
  );
}
