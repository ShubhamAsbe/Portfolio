/**
 * Every project on the site comes from this file. Adding an entry creates its
 * card, its detail page, its diagram, its social image and its sitemap entry.
 * See README.md, "Add or edit a project".
 */

export type FlowNode = { title: string; detail?: string };

/** One step of a diagram. Several nodes in a step are drawn as alternatives. */
export type FlowStep = FlowNode[];

export type Flow = { name: string; steps: FlowStep[] };

export type Outcome = { value: string; label: string };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  period?: string;
  /** Unpublished projects are drafts: they appear nowhere on the site. */
  published: boolean;
  /** Takes the full width of the project grid. */
  wide?: boolean;
  summary: string;
  problem: string;
  approach: string;
  stack: string[];
  outcomes: Outcome[];
  repo?: string;
  /** Explains why there is no repository link. */
  codeNote?: string;
  details: { heading: string; points: string[] }[];
  architecture?: { note?: string; flows: Flow[] };
};

const ENTERPRISE_NOTE =
  "A conceptual view drawn from public-level information. Internal architecture, client data and code belong to TCS and are left out.";
const ENTERPRISE_CODE = "Built at TCS, so the code is private.";

const allProjects: Project[] = [
  {
    slug: "tcs-twinx",
    title: "TCS TwinX",
    kind: "AI-driven digital twin platform",
    period: "Jan 2025 – Present",
    published: true,
    wide: true,
    summary:
      "LLM services, agent workflows and ML pipelines for an enterprise digital twin platform.",
    problem:
      "Digital twin work involves a lot of querying, modelling and repeated experiments. Done by hand, each round takes time away from the analysis itself.",
    approach:
      "I build the AI layer: agents in LangChain, LangGraph and Google ADK, services over several LLM providers, and pipelines that take models from preprocessing to deployment.",
    stack: ["Python", "FastAPI", "LangChain", "LangGraph", "Google ADK", "Gemini", "OpenAI", "Gemma"],
    outcomes: [
      { value: "500K+", label: "multi-industry records analysed for predictive features" },
      { value: "Award", label: "TCS Special Initiative Award, July 2025" },
    ],
    codeNote: ENTERPRISE_CODE,
    details: [
      {
        heading: "What I built",
        points: [
          "LLM services for querying and experimentation in enterprise digital twin workflows.",
          "Modular agent workflows that work across several LLM providers and enterprise systems.",
          "Automated ML pipelines for preprocessing, model training, evaluation and deployment.",
        ],
      },
      {
        heading: "Data and evaluation",
        points: [
          "Exploratory analysis over more than 500,000 records from several industries, to find the features that carry predictive signal.",
          "Prompt and response tuning to make LLM output more relevant and consistent for business users.",
        ],
      },
    ],
    architecture: {
      note: ENTERPRISE_NOTE,
      flows: [
        {
          name: "Querying and agents",
          steps: [
            [{ title: "User request" }],
            [{ title: "FastAPI service" }],
            [{ title: "Agent workflow", detail: "LangChain, LangGraph, Google ADK" }],
            [{ title: "Gemini" }, { title: "OpenAI" }, { title: "Gemma" }],
            [{ title: "Response" }],
          ],
        },
        {
          name: "ML pipeline",
          steps: [
            [{ title: "Preprocessing" }],
            [{ title: "Training" }],
            [{ title: "Evaluation" }],
            [{ title: "Deployment" }],
          ],
        },
      ],
    },
  },
  {
    slug: "document-intelligence",
    title: "AI Document Intelligence Pipeline",
    kind: "Document agent",
    period: "Nov 2025 – Feb 2026",
    published: true,
    summary:
      "An agent that reads documents containing text, images and signatures and returns validated JSON.",
    problem:
      "Mixed documents are slow to review by hand, because the facts sit in running text, scanned images and signatures all at once.",
    approach:
      "OCR and multimodal models read each page, LLM extraction turns the content into structured JSON, and verification steps check the fields and signatures.",
    stack: ["Python", "LangChain", "Gemini", "OpenAI", "OCR", "FastAPI"],
    outcomes: [
      { value: "70%", label: "less manual review effort" },
      { value: "~95%", label: "extraction and validation accuracy" },
    ],
    codeNote: ENTERPRISE_CODE,
    details: [
      {
        heading: "Extraction",
        points: [
          "LLM pipelines convert unstructured content into validated JSON across document types.",
          "OCR and multimodal processing cover both the written and the visual parts of a page.",
        ],
      },
      {
        heading: "Verification",
        points: [
          "Dedicated workflows handle document verification and signature validation.",
          "Extraction and validation accuracy reached about 95% across document types.",
        ],
      },
      {
        heading: "Delivery",
        points: [
          "The agent is exposed through FastAPI endpoints.",
          "A 10 to 15 page PDF is processed in about 60 seconds.",
        ],
      },
    ],
    architecture: {
      note: ENTERPRISE_NOTE,
      flows: [
        {
          name: "From PDF to validated JSON",
          steps: [
            [{ title: "PDF in", detail: "FastAPI endpoint" }],
            [
              { title: "OCR", detail: "Printed and scanned text" },
              { title: "Multimodal model", detail: "Images and signatures" },
            ],
            [{ title: "LLM extraction", detail: "Gemini, OpenAI" }],
            [{ title: "Verification", detail: "Fields and signatures" }],
            [{ title: "Validated JSON" }],
          ],
        },
      ],
    },
  },
  {
    slug: "web-research-agent",
    title: "Autonomous Web Research Agent",
    kind: "Research agent",
    period: "Jun 2025 – Oct 2025",
    published: true,
    summary:
      "An agent that researches a company across the web and returns one structured profile.",
    problem:
      "Company research is scattered. Financials, credit indicators and recent news live on different sites, in different formats.",
    approach:
      "The agent gathers content from several web sources, cleans it, and uses LLM summarisation to merge everything into a single structured output.",
    stack: ["Python", "LangChain", "LLMs", "Web scraping", "APIs"],
    outcomes: [
      { value: "~30 s", label: "for a complete company profile" },
      { value: "1 call", label: "to the API returns everything" },
    ],
    codeNote: ENTERPRISE_CODE,
    details: [
      {
        heading: "Gathering",
        points: [
          "Collects company financials, credit indicators and recent news from multiple web sources.",
          "Handles both structured and unstructured pages.",
        ],
      },
      {
        heading: "Merging",
        points: [
          "Extraction and preprocessing steps clean the content before it reaches a model.",
          "LLM summarisation consolidates the findings into one structured output.",
        ],
      },
      {
        heading: "The result",
        points: [
          "A profile with headquarters, employee count, financials, credit data and latest news, from one API call in about 30 seconds.",
        ],
      },
    ],
    architecture: {
      note: ENTERPRISE_NOTE,
      flows: [
        {
          name: "From company name to profile",
          steps: [
            [{ title: "Company name", detail: "One API call" }],
            [{ title: "Financials" }, { title: "Credit indicators" }, { title: "Recent news" }],
            [{ title: "Extract and clean" }],
            [{ title: "LLM summarisation" }],
            [{ title: "Company profile", detail: "Structured output" }],
          ],
        },
      ],
    },
  },
  {
    slug: "multi-provider-llm-services",
    title: "Multi-Provider LLM Services",
    kind: "Inference microservices",
    published: true,
    summary:
      "FastAPI microservices for testing LLMs, evaluating prompts and plugging models into workflows.",
    problem:
      "Comparing models and prompts is slow when every experiment needs its own integration.",
    approach:
      "Inference microservices put Gemini, OpenAI and Gemma behind FastAPI, so testing, prompt evaluation and workflow integration share the same services.",
    stack: ["Python", "FastAPI", "Gemini", "OpenAI", "Gemma", "LangChain"],
    outcomes: [{ value: "60%", label: "shorter experimentation turnaround" }],
    codeNote: ENTERPRISE_CODE,
    details: [
      {
        heading: "What the services do",
        points: [
          "Run LLM tests and prompt evaluations.",
          "Connect models to AI workflows on the TwinX platform.",
          "Support hosted models from Gemini and OpenAI as well as Gemma, an open-weight model.",
        ],
      },
      {
        heading: "Impact",
        points: ["Experimentation turnaround time dropped by 60%."],
      },
    ],
    architecture: {
      note: ENTERPRISE_NOTE,
      flows: [
        {
          name: "One service layer, several models",
          steps: [
            [{ title: "LLM testing" }, { title: "Prompt evaluation" }, { title: "AI workflows" }],
            [{ title: "FastAPI microservices" }],
            [{ title: "Gemini" }, { title: "OpenAI" }, { title: "Gemma" }],
          ],
        },
      ],
    },
  },
  {
    slug: "youtube-conversational-ai",
    title: "YouTube Conversational AI",
    kind: "RAG chatbot",
    period: "Jan 2026 – Apr 2026",
    published: true,
    summary:
      "Ask questions about a YouTube video and get answers grounded in its transcript, from a model running locally.",
    problem:
      "Finding one answer in a long video usually means scrubbing through all of it.",
    approach:
      "The transcript is split into overlapping chunks and stored in ChromaDB. Each question retrieves the most relevant, least repetitive chunks, and a local Llama 3.2 answers only from those.",
    stack: ["Python", "LangChain", "ChromaDB", "Ollama", "Llama 3.2", "Streamlit"],
    outcomes: [
      { value: "Local", label: "embeddings and LLM both run on Ollama" },
      { value: "Indexed once", label: "videos already in the store are not embedded again" },
    ],
    repo: "https://github.com/ShubhamAsbe/LLM-Youtube-chatbot",
    details: [
      {
        heading: "Indexing",
        points: [
          "Transcripts are split into 500-character chunks with a 100-character overlap, so less meaning is lost where a chunk ends.",
          "Chunks are embedded with nomic-embed-text and stored in ChromaDB, tagged with the video ID.",
          "Before indexing, the app checks for that video ID and skips videos it already knows.",
        ],
      },
      {
        heading: "Retrieval",
        points: [
          "Maximal marginal relevance picks 3 chunks from 10 candidates, trading a little similarity for less repetition.",
          "A metadata filter keeps answers inside the video being discussed.",
        ],
      },
      {
        heading: "Answering",
        points: [
          "The prompt allows only the retrieved context, and defines a fixed reply for questions the video doesn't cover.",
          "Chat history is passed separately, only to resolve follow-ups such as “what did they mean by that?”",
          "Replies stream into the Streamlit interface as the model writes them.",
        ],
      },
    ],
    architecture: {
      flows: [
        {
          name: "Indexing a video",
          steps: [
            [{ title: "YouTube URL" }],
            [{ title: "Transcript", detail: "Skipped if already indexed" }],
            [{ title: "Chunking", detail: "500 characters, 100 overlap" }],
            [{ title: "Embeddings", detail: "nomic-embed-text" }],
            [{ title: "ChromaDB" }],
          ],
        },
        {
          name: "Answering a question",
          steps: [
            [{ title: "Question", detail: "Streamlit chat" }],
            [{ title: "MMR retrieval", detail: "3 of 10, filtered by video" }],
            [{ title: "Prompt", detail: "Context and chat history" }],
            [{ title: "Llama 3.2", detail: "Ollama" }],
            [{ title: "Streamed answer" }],
          ],
        },
      ],
    },
  },
  {
    slug: "map-loader",
    title: "Map Loader",
    kind: "Freelance full-stack geospatial platform",
    period: "Jul 2024 – Dec 2024",
    published: true,
    wide: true,
    summary:
      "A web platform for managing and viewing geo-referenced datasets on an interactive map.",
    problem:
      "Raster and geotagged images are hard to explore as loose files. They make sense once they're placed on a map.",
    approach:
      "A React and Leaflet front end shows the data, while a Node.js and Express API handles accounts and keeps the imagery in AWS S3.",
    stack: ["React", "Node.js", "Express.js", "MongoDB", "Leaflet", "AWS S3"],
    outcomes: [
      { value: "S3", label: "storage for raster and geotagged imagery" },
      { value: "JWT", label: "authentication for access to the platform" },
    ],
    codeNote: "Built for a freelance client, so the code is private.",
    details: [
      {
        heading: "What I built",
        points: [
          "A full-stack platform for visualising and managing geo-referenced datasets.",
          "JWT-based authentication.",
          "Storage for raster and geotagged imagery, backed by AWS S3.",
        ],
      },
    ],
    architecture: {
      flows: [
        {
          name: "Main components",
          steps: [
            [{ title: "Map interface", detail: "React, Leaflet" }],
            [{ title: "API", detail: "Node.js, Express.js, JWT" }],
            [
              { title: "MongoDB", detail: "Application data" },
              { title: "AWS S3", detail: "Raster and geotagged imagery" },
            ],
          ],
        },
      ],
    },
  },
  {
    // Draft. The resume and the public repositories don't describe this project,
    // so it stays unpublished. Fill in the empty fields, then set published: true.
    slug: "rag-recommendation-api",
    title: "RAG-Based Recommendation API",
    kind: "",
    published: false,
    summary: "",
    problem: "",
    approach: "",
    stack: [],
    outcomes: [],
    details: [],
  },
];

export const projects = allProjects.filter((project) => project.published);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** Flows shown in the hero, by project slug. The first flow of each is used. */
export const heroProjectSlugs = [
  "document-intelligence",
  "web-research-agent",
  "youtube-conversational-ai",
];

/** Public practice repositories, listed below the featured projects. */
export const learningRepos = [
  {
    name: "Langgraph_playground",
    description: "LangGraph notebooks covering persistence, tools, human-in-the-loop, subgraphs and RAG",
    url: "https://github.com/ShubhamAsbe/Langgraph_playground",
  },
  {
    name: "MCP",
    description: "Model Context Protocol practice, with an expense-tracker server and clients",
    url: "https://github.com/ShubhamAsbe/MCP",
  },
  {
    name: "Langchain_playground",
    description: "LangChain exercises, from prompts and chains to tools and agents",
    url: "https://github.com/ShubhamAsbe/Langchain_playground",
  },
  {
    name: "Retrieval-Augmented-Generation",
    description: "A minimal local RAG setup with ChromaDB and Ollama",
    url: "https://github.com/ShubhamAsbe/Retrieval-Augmented-Generation",
  },
];
