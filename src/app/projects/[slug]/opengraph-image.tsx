import { getProject, projects } from "@/data/projects";
import { createSocialImage, socialImageSize } from "@/lib/social-image";

export const alt = "Project by Shubham Asbe";
export const size = socialImageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  return createSocialImage(project?.title ?? "Project", project?.summary ?? "");
}
