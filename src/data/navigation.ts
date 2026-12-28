export type NavItem = { label: string; id: string };

/** Each id matches a section on the home page. */
export const navigation: NavItem[] = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Certifications", id: "certifications" },
  { label: "Resume", id: "resume" },
  { label: "Contact", id: "contact" },
];
