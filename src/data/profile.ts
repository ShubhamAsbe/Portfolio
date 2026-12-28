export const profile = {
  name: "Shubham Asbe",
  fullName: "Shubham Sunil Asbe",
  initials: "SA",
  title: "Applied AI Engineer",
  titles: ["Applied AI Engineer", "Machine Learning Engineer"],
  location: "Pune, India",
  company: "Tata Consultancy Services",
  companyShort: "TCS",
  email: "asbeshubham143@gmail.com",
  links: {
    github: "https://github.com/ShubhamAsbe",
    linkedin: "https://www.linkedin.com/in/shubham-asbe-346153199/",
  },

  /**
   * Profile photo. Put an image in /public (square, 400px or larger) and set
   * its path here, e.g. "/profile.jpg". While null, a monogram is shown.
   */
  photo: null as string | null,

  /** To update the resume, replace the PDF at this path inside /public. */
  resume: {
    path: "/resume/Shubham_Asbe_Resume.pdf",
    downloadName: "Shubham_Asbe_Resume.pdf",
    updated: "December 2026",
  },

  headline: "Building Intelligent Systems with AI.",
  intro:
    "I'm Shubham Asbe, an Applied AI Engineer focused on building production-ready AI applications, autonomous agents, and intelligent automation systems.",

  about: [
    "I work as an Applied AI Engineer at Tata Consultancy Services, on TwinX, an enterprise digital twin platform. Over about two years I've built LLM agents, document-extraction pipelines and the FastAPI services that put them to use.",
    "Most of that work is agentic. One agent reads documents that mix text, images and signatures and returns validated JSON. Another researches a company across the web and answers with a full profile in a single API call. I build them in Python with LangChain, LangGraph and Google ADK, across OpenAI, Gemini and Gemma models.",
    "I also build the parts around the model: retrieval, preprocessing, training and evaluation pipelines, and the APIs other teams call. What interests me most is making AI systems reliable enough that people can depend on them.",
  ],

  facts: [
    { label: "Role", value: "Applied AI Engineer at TCS" },
    { label: "Experience", value: "About 2 years" },
    { label: "Based in", value: "Pune, India" },
    { label: "Focus", value: "LLM agents, RAG, document AI, ML pipelines" },
    { label: "Recognition", value: "TCS Special Initiative Award, July 2025" },
  ],

  seo: {
    title: "Shubham Asbe | Applied AI Engineer",
    description:
      "Applied AI Engineer in Pune, India, building LLM agents, RAG systems, document intelligence pipelines and FastAPI services at TCS.",
  },
} as const;
