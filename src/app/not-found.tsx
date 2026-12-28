import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[70svh] flex-col items-start justify-center py-20">
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">This page doesn&apos;t exist</h1>
      <p className="mt-4 text-lg text-muted">The link may be old or mistyped.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Go to the home page</ButtonLink>
        <ButtonLink href="/#projects" variant="secondary">
          View Projects
        </ButtonLink>
      </div>
    </div>
  );
}
