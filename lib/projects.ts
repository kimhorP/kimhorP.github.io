import { withBase } from "@/lib/utils"

export const projectFilters = ["All", "AI / ML", "Data Engineering", "Bots & Automation", "Full Stack"] as const

export type ProjectFilter = (typeof projectFilters)[number]
export type ProjectCategory = Exclude<ProjectFilter, "All">
export type ProjectStatus = "Live App" | "Bot / CLI" | "ML / Research" | "Data / BI" | "Watch App"

export type Project = {
  title: string
  description: string
  status: ProjectStatus
  category: ProjectCategory
  tags: string[]
  stack: string[]
  flow: string[]
  overview: string
  codeLink: string
  liveLink: string | null
  liveLabel?: string
  image?: string
  imageAlt?: string
  imageFit?: "cover" | "contain"
}

export const projects: Project[] = [
  {
    title: "Lek AI",
    description:
      "Khmer handwritten digit recognition with a BiGRU trained in PyTorch, exported to ONNX, and run fully in the browser.",
    status: "Live App",
    category: "AI / ML",
    tags: ["PyTorch", "ONNX", "Khmer OCR"],
    stack: ["PyTorch", "ONNX Runtime Web", "TypeScript", "Next.js"],
    flow: [
      "Collect and label handwritten Khmer digit samples",
      "Train a bidirectional GRU classifier in PyTorch",
      "Export the trained model to ONNX",
      "Run inference in the browser with ONNX Runtime Web",
    ],
    overview:
      "A browser-based Khmer handwritten digit recognizer. A bidirectional GRU trained in PyTorch is exported to ONNX and runs client-side with ONNX Runtime Web, so drawings never leave the device.",
    codeLink: "https://github.com/kimhorP/lek-ai",
    liveLink: "https://lek-ai.phoeurnkimhor.workers.dev/",
    image: withBase("/projects/lek-ai.png"),
    imageAlt: "Lek AI digit drawing app interface",
  },
  {
    title: "Khmer PII",
    description: "Redacts and pseudonymizes Khmer and mixed-script PII before text reaches an LLM or agent.",
    status: "Bot / CLI",
    category: "AI / ML",
    tags: ["Python", "NLP", "Privacy"],
    stack: ["Python", "Phonenumbers", "Local vault", "CLI"],
    flow: [
      "Detect Khmer and mixed-script PII with Khmer-specific recognizers",
      "Redact one-way or pseudonymize into a local vault",
      "Send sanitized text to an LLM or agent",
      "Optionally rehydrate the response from the vault",
    ],
    overview:
      "A self-contained Python library and CLI that detects Cambodian phone numbers, national IDs, bank accounts, passports, addresses, Khmer names, emails, and dates of birth, then redacts or reversibly pseudonymizes them locally. Detection and rehydration make no network calls.",
    codeLink: "https://github.com/kimhorP/khmer-pii",
    liveLink: "https://pypi.org/project/khmer-pii/",
    liveLabel: "PyPI Package",
    image: withBase("/projects/khmer-pii.jpg"),
    imageAlt: "Khmer PII GitHub repository card",
    imageFit: "contain",
  },
  {
    title: "EduMind",
    description:
      "Retrieval-augmented assistant answering ITC course, curriculum, and regulation questions from source documents.",
    status: "ML / Research",
    category: "AI / ML",
    tags: ["RAG", "ChromaDB", "LLM"],
    stack: ["ChromaDB", "PostgreSQL", "Object storage", "Groq LLM"],
    flow: [
      "Ingest ITC course, curriculum, and regulation documents",
      "Embed and index chunks in ChromaDB",
      "Store file metadata in PostgreSQL and object storage",
      "Retrieve passages, tag intent, and generate grounded answers",
    ],
    overview:
      "A retrieval-augmented generation assistant for ITC courses, curriculum, and regulations. Answers are grounded in source documents, tagged by intent (general information or document request), and paired with downloadable file links.",
    codeLink: "https://github.com/kimhorP/edumind",
    liveLink: null,
    image: withBase("/projects/edumind.jpg"),
    imageAlt: "EduMind GitHub repository card",
    imageFit: "contain",
  },
  {
    title: "Credit Risk EDA",
    description: "Exploratory analysis of 32,581 consumer loans and the drivers of default.",
    status: "ML / Research",
    category: "AI / ML",
    tags: ["EDA", "Credit Risk", "Plotly"],
    stack: ["Python", "Pandas", "Plotly", "Seaborn"],
    flow: [
      "Load the OpenML credit risk dataset (32,581 loans, 12 features)",
      "Profile missing values and feature distributions",
      "Analyze default rates by borrower and loan attributes",
      "Visualize relationships with Plotly, Matplotlib, and Seaborn",
    ],
    overview:
      "An exploratory data analysis of the OpenML credit risk dataset covering missing data, borrower attributes, loan characteristics, and how they relate to default outcomes.",
    codeLink: "https://github.com/kimhorP/credit-risk-eda",
    liveLink: "https://phoeurnkimhor.github.io/credit-risk-eda/",
    liveLabel: "Live Report",
    image: withBase("/projects/credit-risk-eda.jpg"),
    imageAlt: "Credit Risk EDA GitHub repository card",
    imageFit: "contain",
  },
  {
    title: "Khmer Text Style Transfer",
    description: "Transformer model transforming everyday Khmer into the formal Royal register (Reacheasap) and back.",
    status: "ML / Research",
    category: "AI / ML",
    tags: ["PyTorch", "Transformer", "NLP"],
    stack: ["PyTorch", "PyTorch Lightning", "Seq2Seq", "NLP"],
    flow: [
      "Pair everyday Khmer with Royal register (Reacheasap) text",
      "Train a seq2seq transformer on register pairs",
      "Generate formal or everyday variants",
      "Evaluate register accuracy and meaning preservation",
    ],
    overview:
      "An NLP model that transforms everyday Khmer into Reacheasap, the formal Royal register used for the monarchy, clergy, and classical literature, and back again.",
    codeLink: "https://github.com/kimhorP/khmer-text-style-transfer",
    liveLink: null,
    image: withBase("/projects/khmer-text-style-transfer.jpg"),
    imageAlt: "Khmer Text Style Transfer GitHub repository card",
    imageFit: "contain",
  },
  {
    title: "ETL Superstore",
    description: "PostgreSQL star-schema warehouse with Pentaho ETL and Power BI sales dashboards.",
    status: "Data / BI",
    category: "Data Engineering",
    tags: ["PostgreSQL", "Pentaho", "Power BI"],
    stack: ["PostgreSQL", "Pentaho PDI", "Power BI", "Star schema"],
    flow: [
      "Extract Superstore source files",
      "Transform and load them with Pentaho PDI",
      "Model facts and dimensions in a PostgreSQL star schema",
      "Visualize sales trends and product performance in Power BI",
    ],
    overview:
      "An end-to-end BI solution built on a star-schema warehouse in PostgreSQL, with Pentaho PDI pipelines and Power BI dashboards for sales trends, product performance, and regional breakdowns.",
    codeLink: "https://github.com/kimhorP/etl-superstore",
    liveLink: null,
    image: withBase("/projects/etl-superstore.jpg"),
    imageAlt: "Power BI dashboard for Superstore sales",
    imageFit: "contain",
  },
  {
    title: "BurnScan",
    description:
      "Cambodia fire activity explorer with MODIS and VIIRS hotspot maps, activity dashboards, calendars, and CSV exports.",
    status: "Live App",
    category: "Full Stack",
    tags: ["React", "Leaflet", "Data Visualization"],
    stack: ["React", "Leaflet", "MODIS / VIIRS", "Data Visualization"],
    flow: [
      "Ingest MODIS and VIIRS satellite hotspot data",
      "Aggregate fire activity by date and area",
      "Render Leaflet maps, calendars, and dashboards",
      "Export filtered hotspots and activity data as CSV",
    ],
    overview:
      "A web app for exploring fire activity across Cambodia. NASA MODIS and VIIRS satellite hotspot feeds are combined into interactive maps, activity dashboards, calendars, and downloadable CSV extracts.",
    codeLink: "https://github.com/BurnScan/BurnScan",
    liveLink: "https://burnscan.vercel.app/",
    image: withBase("/projects/burnscan.png"),
    imageAlt: "BurnScan logo",
    imageFit: "contain",
  },
  {
    title: "Khmer Text Generation",
    description: "Full-stack app that generates Khmer text with an LSTM model behind a FastAPI backend.",
    status: "ML / Research",
    category: "AI / ML",
    tags: ["PyTorch", "FastAPI", "Next.js"],
    stack: ["PyTorch", "FastAPI", "Next.js", "PostgreSQL", "Docker"],
    flow: [
      "Train an LSTM language model on Khmer text",
      "Serve text generation through FastAPI",
      "Render prompts and results in Next.js",
      "Persist generated content in PostgreSQL",
    ],
    overview:
      "A full-stack Khmer text generation app. An LSTM language model served by FastAPI generates text in real time, with a Next.js front end, PostgreSQL persistence, and Docker packaging.",
    codeLink: "https://github.com/kimhorP/khmer-textgen-web",
    liveLink: null,
    image: withBase("/projects/khmer-text-generation.jpg"),
    imageAlt: "Khmer Text Generation GitHub repository card",
    imageFit: "contain",
  },
  {
    title: "Khmer Text Summarization",
    description: "Transformer-based automatic summarization of Khmer text.",
    status: "ML / Research",
    category: "AI / ML",
    tags: ["PyTorch", "Transformers", "NLP"],
    stack: ["PyTorch", "Hugging Face Transformers", "Khmer"],
    flow: [
      "Clean and segment Khmer source documents",
      "Tokenize article and summary pairs",
      "Fine-tune a transformer summarizer",
      "Evaluate generated summaries against references",
    ],
    overview:
      "An automatic Khmer text summarization system built with PyTorch and Hugging Face Transformers, covering preprocessing, model training, and evaluation.",
    codeLink: "https://github.com/kimhorP/khmer-text-summarization",
    liveLink: null,
    image: withBase("/projects/khmer-text-summarization.jpg"),
    imageAlt: "Khmer Text Summarization GitHub repository card",
    imageFit: "contain",
  },
  {
    title: "AML System",
    description: "Random Forest classifier and FastAPI service that flags suspicious transactions.",
    status: "ML / Research",
    category: "AI / ML",
    tags: ["Random Forest", "FastAPI", "Scikit-learn"],
    stack: ["Python", "Scikit-learn", "FastAPI", "Joblib"],
    flow: [
      "Clean and preprocess transaction data",
      "Train a Random Forest classifier for suspicious activity",
      "Serve predictions through a FastAPI REST endpoint",
      "Review flagged transactions in a web interface",
    ],
    overview:
      "A full-stack anti-money laundering detection system. A Random Forest classifier trained on transaction data scores suspicious activity, exposed through a FastAPI service and a lightweight web interface.",
    codeLink: "https://github.com/kimhorP/aml-system",
    liveLink: null,
    image: withBase("/projects/aml-system.jpg"),
    imageAlt: "AML System GitHub repository card",
    imageFit: "contain",
  },
  {
    title: "Cambodia Inflation Forecasting",
    description: "ARMA/ARIMA time series forecasting of Cambodia's inflation rate.",
    status: "ML / Research",
    category: "AI / ML",
    tags: ["ARIMA", "Time Series", "Statistics"],
    stack: ["Python", "Statsmodels", "ARIMA"],
    flow: [
      "Collect Cambodia inflation time series data",
      "Test stationarity and choose differencing",
      "Fit and compare ARMA and ARIMA models",
      "Forecast inflation with confidence intervals",
    ],
    overview:
      "A time series analysis and forecasting project for Cambodia's inflation rate, comparing ARMA and ARIMA models with diagnostics, residual checks, and forecasts.",
    codeLink: "https://github.com/kimhorP/cambodia-inflation-rate-forecasting",
    liveLink: null,
    image: withBase("/projects/cambodia-inflation-rate-forecasting.jpg"),
    imageAlt: "Cambodia Inflation Forecasting GitHub repository card",
    imageFit: "contain",
  },

]
