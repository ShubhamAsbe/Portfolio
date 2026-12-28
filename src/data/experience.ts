export type Achievement = {
  /** Short figure shown beside the text. Only use numbers from the resume. */
  metric?: string;
  text: string;
};

export type Role = {
  company: string;
  title: string;
  location: string;
  period: string;
  context?: string;
  achievements: Achievement[];
  responsibilities: string[];
  stack: string[];
  award?: string;
};

export const experience: Role[] = [
  {
    company: "Tata Consultancy Services (TCS)",
    title: "System Engineer, working as AI/ML Engineer",
    location: "Pune, India",
    period: "Jan 2025 – Present",
    context: "TCS TwinX, an AI-driven digital twin platform for enterprises.",
    award: "Special Initiative Award, July 2025",
    achievements: [
      {
        metric: "70%",
        text: "less manual review effort with a document intelligence agent, at about 95% extraction and validation accuracy.",
      },
      {
        metric: "60%",
        text: "faster experimentation turnaround with FastAPI inference microservices for LLM testing and prompt evaluation.",
      },
      {
        metric: "~30 s",
        text: "to return a complete company profile from an autonomous web research agent, through one API call.",
      },
      {
        metric: "500K+",
        text: "multi-industry records analysed to identify predictive features.",
      },
    ],
    responsibilities: [
      "Build LLM services on Gemini, OpenAI and Gemma for querying and experimentation in digital twin workflows.",
      "Develop agent workflows with LangChain, LangGraph and Google ADK across several LLM providers and enterprise systems.",
      "Automate ML pipelines for preprocessing, model training, evaluation and deployment.",
    ],
    stack: ["Python", "FastAPI", "LangChain", "LangGraph", "Google ADK", "OpenAI", "Gemini", "Gemma", "OCR"],
  },
  {
    company: "AI Unika Private Limited",
    title: "Frontend Developer",
    location: "Pune, India",
    period: "Jan 2024 – Jun 2024",
    achievements: [],
    responsibilities: [
      "Built responsive web apps and contributed to a road monitoring platform with Mapbox-based maps.",
    ],
    stack: ["React", "Redux", "Tailwind CSS", "Mapbox"],
  },
];

export type Milestone = { title: string; place: string; period: string; detail: string };

export const education: Milestone[] = [
  {
    title: "B.Tech, Computer Engineering",
    place: "JSPM's Rajarshi Shahu College of Engineering, Pune",
    period: "2021 – 2024",
    detail: "CGPA 9.40",
  },
  {
    title: "Diploma, Computer Engineering",
    place: "JSPM's RSCOE Polytechnic, Pune",
    period: "2018 – 2021",
    detail: "97.37%",
  },
];

export const leadership: Milestone[] = [
  {
    title: "Executive Producer",
    place: "TEDxJSPMRSCOE",
    period: "Sep 2022 – Apr 2024",
    detail: "Led speakers, logistics, sponsorship and marketing",
  },
  {
    title: "Chairman",
    place: "JSPM RSCOE ACM Student Chapter",
    period: "Jan 2022 – Feb 2023",
    detail: "Won ACM India's Emerging Student Chapter award",
  },
];
