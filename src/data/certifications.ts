export type Certification = {
  name: string;
  level?: string;
  issuer: string;
  issued?: string;
  /** Public verification page. Leave out until you have the real link. */
  credentialUrl?: string;
  /** Badge image inside /public/badges. */
  badge?: string;
  featured?: boolean;
  summary?: string;
};

export const certifications: Certification[] = [
  {
    name: "Claude Certified Developer",
    level: "Professional",
    issuer: "Anthropic",
    badge: "/badges/claude-certified-developer-professional.png",
    featured: true,
    // Add the Credly link here to show a "Verify credential" button:
    // credentialUrl: "https://www.credly.com/badges/...",
  },
  {
    name: "Claude Certified Architect",
    level: "Professional",
    issuer: "Anthropic",
    badge: "/badges/claude-certified-architect-professional.png",
    featured: true,
    // credentialUrl: "https://www.credly.com/badges/...",
  },
  {
    name: "Claude Certified Developer",
    level: "Foundations",
    issuer: "Anthropic",
    issued: "Aug 2026",
    badge: "/badges/claude-certified-developer-foundations.png",
    credentialUrl: "https://www.credly.com/badges/2be92ca0-de93-4710-8fc6-82fb4930862b",
  },
  {
    name: "Claude Certified Associate",
    level: "Foundations",
    issuer: "Anthropic",
    issued: "Aug 2026",
    badge: "/badges/claude-certified-associate-foundations.png",
    credentialUrl: "https://www.credly.com/badges/5997d106-2539-445f-bec3-d06e22696326",
  },
  {
    name: "Claude Certified Architect",
    level: "Foundations",
    issuer: "Anthropic",
  },
  {
    name: "Introduction to LangGraph",
    issuer: "LangChain Academy",
    issued: "Aug 2026",
    credentialUrl: "https://academy.langchain.com/certificates/cjshmzuxyd",
  },
  {
    name: "Introduction to LangChain",
    issuer: "LangChain Academy",
  },
];
