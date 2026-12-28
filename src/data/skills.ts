export type Skill = {
  name: string;
  /** Used in professional work at TCS, per the resume. Shown with emphasis. */
  atWork?: boolean;
};

export type SkillGroup = { title: string; skills: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "LLM engineering",
    skills: [
      { name: "LangChain", atWork: true },
      { name: "LangGraph", atWork: true },
      { name: "Google ADK", atWork: true },
      { name: "OpenAI", atWork: true },
      { name: "Gemini", atWork: true },
      { name: "Gemma", atWork: true },
      { name: "Prompt engineering", atWork: true },
      { name: "Structured JSON output", atWork: true },
      { name: "Claude" },
      { name: "Ollama" },
      { name: "LangSmith" },
      { name: "Multi-agent workflows" },
      { name: "Model Context Protocol" },
    ],
  },
  {
    title: "RAG and document AI",
    skills: [
      { name: "OCR", atWork: true },
      { name: "Multimodal processing", atWork: true },
      { name: "Retrieval-Augmented Generation" },
      { name: "ChromaDB" },
      { name: "Vector embeddings" },
      { name: "Chunking" },
    ],
  },
  {
    title: "Machine learning",
    skills: [
      { name: "ML pipelines", atWork: true },
      { name: "Feature engineering", atWork: true },
      { name: "Model evaluation", atWork: true },
      { name: "scikit-learn" },
      { name: "XGBoost" },
      { name: "pandas" },
      { name: "NumPy" },
      { name: "Deep learning" },
    ],
  },
  {
    title: "Programming and backend",
    skills: [
      { name: "Python", atWork: true },
      { name: "FastAPI", atWork: true },
      { name: "REST APIs", atWork: true },
      { name: "Microservices", atWork: true },
      { name: "SQL" },
      { name: "JavaScript" },
      { name: "Node.js" },
      { name: "Express.js" },
    ],
  },
  {
    title: "Databases",
    skills: [{ name: "MySQL" }, { name: "MongoDB" }, { name: "ChromaDB (vector)" }],
  },
  {
    title: "Cloud and tools",
    skills: [
      { name: "Docker" },
      { name: "AWS" },
      { name: "GCP" },
      { name: "Git" },
      { name: "GitHub" },
      { name: "Claude Code" },
    ],
  },
  {
    title: "Frontend",
    skills: [{ name: "React" }, { name: "Redux" }, { name: "Tailwind CSS" }],
  },
];
