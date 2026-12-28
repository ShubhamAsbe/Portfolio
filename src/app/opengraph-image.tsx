import { profile } from "@/data/profile";
import { createSocialImage, socialImageSize } from "@/lib/social-image";

export const alt = profile.seo.title;
export const size = socialImageSize;
export const contentType = "image/png";

export default function Image() {
  return createSocialImage(profile.headline, `${profile.titles.join(" | ")}, ${profile.location}`);
}
