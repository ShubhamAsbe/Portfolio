import { Download, ExternalLink } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { profile } from "@/data/profile";

export function Resume() {
  const { path, downloadName, updated } = profile.resume;
  return (
    <Section id="resume" title="Resume" layout="split" intro={`One page, in PDF format. Updated ${updated}.`}>
      <div className="flex flex-wrap gap-3">
        <ButtonLink href={path} download={downloadName}>
          <Download className="size-4" aria-hidden="true" /> Download Resume
        </ButtonLink>
        <ButtonLink href={path} target="_blank" rel="noopener" variant="secondary">
          <ExternalLink className="size-4" aria-hidden="true" /> View Resume
        </ButtonLink>
      </div>
      {/* Phone browsers can't show PDFs inside a page, so they get the buttons only. */}
      <iframe
        src={`${path}#view=FitH&navpanes=0`}
        title={`Resume of ${profile.fullName} (PDF)`}
        loading="lazy"
        className="mt-8 hidden h-[46rem] w-full rounded-xl border border-line bg-surface md:block"
      />
    </Section>
  );
}
