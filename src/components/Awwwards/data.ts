/* Resolve a file in /public so it works both at "/" and under a
   GitHub Pages sub-path like "/HarshithaVenkatesh/". */
const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`;

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location: string;
  logo: string;
  kind?: "Research" | "Industry";
  points: string[];
}

/* Ordered most-recent start first. */
export const experiences: ExperienceItem[] = [
  {
    company: "Catalyst Brands (JCPenney)",
    role: "Data Scientist",
    duration: "Apr 2026 - Present",
    location: "Bengaluru, India",
    logo: asset("history/catalyst.png"),
    kind: "Industry",
    points: [
      "Lead two R&D initiatives: an LLM-generated insights prototype on Amazon Bedrock that turns weekly store-performance data into store, district, region, and executive summaries, and a store-grade optimization pilot for Store x Department-Class inventory grades.",
      "Measure the business impact of size-curve changes across portfolio brands with difference-in-differences causal analysis, and build dashboards that convert results into inventory-allocation recommendations for merchandising leadership.",
      "Build an internal RAG assistant on Amazon Bedrock that connects enterprise documents through vector search to LLM responses, plus a gamified GenAI learning tool that pairs prompt challenges with automated feedback to support enterprise AI adoption.",
    ],
  },
  {
    company: "Applied ML & NLP Research",
    role: "Independent Researcher",
    duration: "Sep 2025 - Present",
    location: "Remote",
    logo: "",
    kind: "Research",
    points: [
      "NumGate, Number Faithfulness in LLM-Written Business Notes: built an open, reproducible harness that measures unsupported numbers and wrong entity, metric, or period bindings in LLM-written executive notes, using 60 weekly report tables from UCI Online Retail II, four generation strategies, and a two-level automatic gate with bootstrap confidence intervals (manuscript in preparation).",
      "In a Claude Opus pilot (48 notes, 1,625 checked numbers), direct writing left only 0.6% of numbers unsupported; showed the first gate overstated errors ~16x and still raised false alarms on 6.2% of correct numbers, evidence that checker accuracy, not model accuracy, dominates measurement at low error rates.",
      "Architected an offline biomedical QA RAG pipeline grounding LLM answers in a curated corpus with PubMedBERT embeddings and cosine top-k retrieval (evaluated with ROUGE and BERTScore), and analyzed attention behavior in the MinDALL-E text-to-image transformer.",
    ],
  },
  {
    company: "Outlier AI",
    role: "AI Engineer",
    duration: "Jun 2025 - Feb 2026",
    location: "Remote",
    logo: asset("history/outlier.jpeg"),
    kind: "Industry",
    points: [
      "Benchmarked GPT-4, Claude Opus, and Gemini against task-specific scoring rubrics, transforming underspecified seed prompts into structured, constraint-compliant inputs to identify the most accurate generation per query.",
      "Diagnosed systematic LLM failure modes (hallucination, instruction drift, and formatting violations) and designed prompt-level mitigations that improved output reliability for production release.",
      "Built responsive React, TypeScript, and Next.js interfaces exposing evaluation pipelines and model comparisons, tightening the human-in-the-loop prompt-iteration cycle.",
    ],
  },
  {
    company: "PathVu (PA-RTF Fellowship)",
    role: "Data Science Research Intern",
    duration: "Aug 2024 - Nov 2024",
    location: "Pittsburgh, PA",
    logo: asset("history/pathVU.jpeg"),
    kind: "Research",
    points: [
      "Processed large-scale 3D LiDAR point clouds in Python, extracting geospatial coordinates and per-segment slope gradients to generate ADA-aligned urban accessibility metrics.",
      "Trained a PointNet model with transfer learning for five-class slope categorization on raw point-cloud data, defining per-class precision, recall, and F1 and conducting failure-mode analysis.",
      "Built automated geometric detection of non-compliant ramp gradients across kilometers of sidewalk data, replacing manual surveys, and co-authored a research report for infrastructure stakeholders.",
    ],
  },
  {
    company: "Accenture",
    role: "Data and Business Intelligence Engineer",
    duration: "Jul 2021 - Jul 2023",
    location: "Bengaluru, India",
    logo: asset("history/accenture.jpg"),
    kind: "Industry",
    points: [
      "Designed scalable Python and SQL ETL pipelines for business-critical banking dashboards, restructuring ingestion workflows to cut end-to-end processing time for financial-operations stakeholders.",
      "Operated AWS S3 and RDS infrastructure for secure, high-availability storage of operational and financial datasets while enforcing data-quality, lineage, and governance controls.",
      "Built interactive React and Node.js dashboards on JSON-based KPIs and ran A/B tests on UI variants via statistical hypothesis testing; earned early promotion within the first year.",
    ],
  },
  {
    company: "Capgemini",
    role: "Data Engineering Intern",
    duration: "Jan 2021 - Apr 2021",
    location: "Bengaluru, India",
    logo: asset("history/capgemini.png"),
    kind: "Industry",
    points: [
      "Designed relational database schemas for banking systems covering customer, account, and transaction data, and developed RESTful APIs for account management, fund transfers, and loan-processing workflows.",
    ],
  },
];

/* Total experience = union of all role date ranges (overlaps counted once),
   rounded to the nearest year. */
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const toMonthIndex = (s: string) => {
  if (/present/i.test(s)) {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  }
  const [mon, year] = s.trim().split(/\s+/);
  return Number(year) * 12 + MONTHS.indexOf(mon.slice(0, 3).toLowerCase());
};
const yearsOfExperience = () => {
  const ranges = experiences
    .map((x) => x.duration.split(" - ").map(toMonthIndex) as [number, number])
    .sort((a, b) => a[0] - b[0]);
  let months = 0;
  let [curStart, curEnd] = ranges[0];
  for (const [s, e] of ranges.slice(1)) {
    if (s <= curEnd) curEnd = Math.max(curEnd, e);
    else {
      months += curEnd - curStart;
      [curStart, curEnd] = [s, e];
    }
  }
  months += curEnd - curStart;
  return Math.round(months / 12);
};

const years = yearsOfExperience();

export const profile = {
  name: "Harshitha Venkatesh",
  first: "Harshitha",
  last: "Venkatesh",
  title: "Data Scientist",
  email: "harshita.venkatesh01@gmail.com",
  linkedin: "https://www.linkedin.com/in/harshitha-venkatesh",
  github: "https://github.com/harshitha-venkatesh-2204",
  /* Drop a PDF into public/assets/ and set e.g. asset("Harshitha_Venkatesh_Resume.pdf")
     to show a "Résumé" button in the hero and contact sections. */
  resume: "",
  location: "Bengaluru, India",
  years: String(years),
  portrait: asset("portrait.webp"),
  about: [
    `I'm a data scientist and applied ML researcher with about ${years} years across industry and research: causal analysis and GenAI tools at Catalyst Brands today, LLM evaluation at Outlier AI, applied ML research on accessibility at PathVu, and BI pipelines for banking operations at Accenture.`,
    "Alongside that, I run independent research on the trustworthiness of large language models, most recently NumGate, an open harness for measuring number faithfulness in LLM-written business notes, plus retrieval-grounded question answering for high-stakes domains like biomedicine.",
    "My work sits where statistics, machine learning, and engineering meet: designing experiments and causal analyses that answer real business questions, training models on messy real-world data, and shipping LLM applications with retrieval and rigorous evaluation built in.",
  ],
  researchInterests:
    "Trustworthy, human-centered machine learning: the faithfulness and evaluation of LLM outputs, retrieval-grounded generation for high-stakes domains such as biomedicine, and AI systems that support health and accessibility. My broader aim is domain-grounded systems whose outputs people can verify and rely on, spanning NLP, HCI, and biomedical informatics.",
  expertise: [
    "LLM Faithfulness & Evaluation",
    "Retrieval-Augmented Generation",
    "Causal Inference & A/B Testing",
    "Machine Learning",
    "Deep Learning",
    "Data Engineering & BI",
  ],
};

export interface ProjectItem {
  name: string;
  description: string;
  image: string;
  url: string;
  tags: string[];
}

/* Ordered strongest / most relevant first. */
export const projects: ProjectItem[] = [
  {
    name: "NumGate: Number Faithfulness in LLM Notes",
    description:
      "An open, reproducible harness that measures number faithfulness in LLM-written business notes, flagging unsupported numbers and wrong entity, metric, or period bindings across four generation strategies with a two-level automatic gate and bootstrap confidence intervals. Manuscript in preparation.",
    image: asset("projects/numgate.svg"),
    url: "https://github.com/harshitha-venkatesh-2204",
    tags: ["LLM Evaluation", "Faithfulness", "Python", "Bootstrap CI"],
  },
  {
    name: "Offline Biomedical QA with RAG",
    description:
      "End-to-end offline RAG system that answers biomedical questions by grounding LLM responses in a curated PDF corpus: PubMedBERT dense embeddings with cosine top-k retrieval in Qdrant and a quantized Meditron-7B generator, evaluated separately on retrieval and generation with ROUGE and BERTScore.",
    image: asset("projects/RAG.webp"),
    url: "https://github.com/harshitha-venkatesh-2204/Biomedical-Chatbot-using-RAG",
    tags: ["RAG", "PubMedBERT", "Qdrant", "ROUGE / BERTScore"],
  },
  {
    name: "Breast Cancer Detection with DenseNet121",
    description:
      "DenseNet121 fine-tuned with transfer learning and class-weighted augmentation for three-class breast-ultrasound diagnosis, reaching 92% validation accuracy with per-class ROC-AUC, sensitivity, and specificity, served behind a Streamlit interface for practitioner exploration.",
    image: asset("projects/BreastCancer.webp"),
    url: "https://github.com/harshitha-venkatesh-2204/Breast-Cancer-Detection.git",
    tags: ["DenseNet121", "Transfer Learning", "Medical Imaging", "Streamlit"],
  },
  {
    name: "Decoding Attention in MinDALL-E",
    description:
      "A study of attention behavior in MinDALL-E, a lightweight transformer-based text-to-image model, decoding how attention heads shape generation to make the model's behavior more interpretable. Manuscript in preparation.",
    image: asset("projects/mindalle.svg"),
    url: "https://github.com/harshitha-venkatesh-2204",
    tags: ["Transformers", "Text-to-Image", "Interpretability", "PyTorch"],
  },
  {
    name: "E-Commerce Analytics & Multi-Paradigm Data Modeling",
    description:
      "A dual-layer OLTP-OLAP architecture with a star schema and an end-to-end ETL pipeline feeding multidimensional decision-support queries, comparing relational, document (NoSQL), and graph (Neo4j) models on query expressiveness, write throughput, and scalability.",
    image: asset("projects/DBMS.webp"),
    url: "https://github.com/harshitha-venkatesh-2204/Django-E-Commerce-App-with-Insights-Dashboard.git",
    tags: ["Star Schema", "ETL", "Neo4j", "SQL / NoSQL"],
  },
  {
    name: "PPG Data Science Insights using R",
    description:
      "Statistical and machine-learning analysis of PPG paint data in R to find the drivers of product performance and customer preference.",
    image: asset("projects/MLDS.webp"),
    url: "https://github.com/harshitha-venkatesh-2204/Data-Driven-Insights-for-PPG-Optimizing-Operations-with-Machine-Learning.git",
    tags: ["R", "Statistics", "Machine Learning", "Tidyverse"],
  },
  {
    name: "Performance Analytics Dashboard & Data Warehouse",
    description:
      "Automated data-warehousing pipeline feeding an analytics dashboard, streamlining data integration, reporting, and insight delivery.",
    image: asset("projects/AdvDBMS.webp"),
    url: "https://github.com/harshitha-venkatesh-2204/Performance-Analytics-Dashboard.git",
    tags: ["TypeScript", "React", "Python", "PostgreSQL"],
  },
  {
    name: "Real Estate Price Prediction",
    description:
      "Random Forest regression model that predicts housing prices from key property features.",
    image: asset("projects/price_prediction.webp"),
    url: "https://github.com/harshitha-venkatesh-2204/Real-Estate-Price-Prediction-with-Random-Forest-Regression.git",
    tags: ["Python", "Scikit-Learn", "Pandas", "Random Forest"],
  },
  {
    name: "Customer Segmentation with K-Means & PCA",
    description:
      "Segmented customers with K-Means on PCA-reduced features to surface distinct behavioral groups for targeted retention strategies.",
    image: asset("projects/kmeans.webp"),
    url: "https://github.com/harshitha-venkatesh-2204/Customer-Segmentation-with-K-Means-Clustering-and-PCA.git",
    tags: ["Python", "Scikit-Learn", "PCA", "K-Means"],
  },
  {
    name: "Hadoop Log N-Gram Analysis",
    description:
      "MapReduce jobs on Hadoop that process large log files into n-gram frequency patterns and usage insights.",
    image: asset("projects/Hadoop.webp"),
    url: "https://github.com/harshitha-venkatesh-2204/Hadoop-Log-N-Gram-Analysis.git",
    tags: ["Hadoop", "MapReduce", "Big Data", "Python"],
  },
  {
    name: "Verifiable Cassandra Blockchain",
    description:
      "Blockchain layer over Cassandra for tamper-evident, verifiable, distributed data storage.",
    image: asset("projects/blockchain.webp"),
    url: "https://github.com/harshitha-venkatesh-2204/Verifiable-Cassandra-Blockchain.git",
    tags: ["Python", "Distributed Systems", "Cassandra", "Blockchain"],
  },
  {
    name: "Netflix Analytics Dashboard (Tableau)",
    description:
      "Interactive Tableau dashboard exploring Netflix viewing trends, genre preferences, and content patterns.",
    image: asset("projects/NetflixDashboard.webp"),
    url: "https://github.com/harshitha-venkatesh-2204/Tableau",
    tags: ["Tableau", "Data Analytics", "Data Visualization", "ETL"],
  },
  {
    name: "Sales Analytics Dashboard (Power BI)",
    description:
      "Interactive Power BI dashboards with DAX measures for sales, KPIs, and customer behavior reporting.",
    image: asset("projects/PowerBI.webp"),
    url: "https://github.com/harshitha-venkatesh-2204/Analytics-Dashboard-Using-Power-BI.git",
    tags: ["Power BI", "ETL", "Data Analytics", "DAX"],
  },
];

export type SkillLevel = "Expert" | "Advanced" | "Intermediate" | "Beginner";

export const SKILL_LEVELS: SkillLevel[] = ["Expert", "Advanced", "Intermediate", "Beginner"];

export interface SkillGroup {
  category: string;
  skills: { name: string; level: SkillLevel }[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: [
      { name: "Python", level: "Expert" },
      { name: "SQL", level: "Expert" },
      { name: "R", level: "Advanced" },
      { name: "TypeScript / JavaScript", level: "Intermediate" },
      { name: "C", level: "Intermediate" },
      { name: "MIPS Assembly", level: "Intermediate" },
    ],
  },
  {
    category: "ML & Statistics",
    skills: [
      { name: "Supervised Learning", level: "Expert" },
      { name: "Feature Engineering", level: "Expert" },
      { name: "Hyperparameter Optimization", level: "Advanced" },
      { name: "A/B & Hypothesis Testing", level: "Advanced" },
      { name: "Causal Inference (DiD)", level: "Advanced" },
      { name: "Cross-Validation & Bootstrap CIs", level: "Advanced" },
      { name: "Model Evaluation (AUC-ROC, F1)", level: "Advanced" },
      { name: "Unsupervised Learning", level: "Advanced" },
    ],
  },
  {
    category: "Deep Learning",
    skills: [
      { name: "CNNs & Transfer Learning", level: "Advanced" },
      { name: "DenseNet & PointNet", level: "Advanced" },
      { name: "BERT & Transformers", level: "Advanced" },
      { name: "PyTorch", level: "Intermediate" },
      { name: "TensorFlow / Keras", level: "Intermediate" },
    ],
  },
  {
    category: "NLP & Generative AI",
    skills: [
      { name: "Retrieval-Augmented Generation", level: "Advanced" },
      { name: "LLM Evaluation & Faithfulness", level: "Advanced" },
      { name: "Prompt Engineering", level: "Advanced" },
      { name: "Dense Embeddings (PubMedBERT)", level: "Advanced" },
      { name: "Amazon Bedrock", level: "Intermediate" },
      { name: "LangChain", level: "Intermediate" },
      { name: "Vector Search (Qdrant)", level: "Intermediate" },
    ],
  },
  {
    category: "Frameworks & Tools",
    skills: [
      { name: "Pandas & NumPy", level: "Expert" },
      { name: "Scikit-learn", level: "Advanced" },
      { name: "Hugging Face Transformers", level: "Advanced" },
      { name: "Streamlit", level: "Advanced" },
      { name: "Git", level: "Advanced" },
      { name: "OpenCV", level: "Intermediate" },
      { name: "Docker", level: "Intermediate" },
    ],
  },
  {
    category: "Data & Cloud",
    skills: [
      { name: "ETL & Star-Schema Modeling", level: "Advanced" },
      { name: "PostgreSQL", level: "Advanced" },
      { name: "MySQL", level: "Advanced" },
      { name: "AWS (S3, RDS, Bedrock)", level: "Intermediate" },
      { name: "MongoDB", level: "Intermediate" },
      { name: "Neo4j", level: "Intermediate" },
      { name: "Snowflake", level: "Intermediate" },
      { name: "Hadoop / MapReduce", level: "Intermediate" },
    ],
  },
  {
    category: "Visualization & BI",
    skills: [
      { name: "Matplotlib & Seaborn", level: "Expert" },
      { name: "Tableau", level: "Advanced" },
      { name: "Power BI", level: "Advanced" },
      { name: "Plotly", level: "Advanced" },
    ],
  },
  {
    category: "Web",
    skills: [
      { name: "React", level: "Advanced" },
      { name: "Node.js", level: "Intermediate" },
      { name: "Next.js", level: "Intermediate" },
      { name: "Django", level: "Intermediate" },
    ],
  },
];

export interface Degree {
  level: string;
  program: string;
  university: string;
  location: string;
  duration: string;
  gpa: string;
  logo: string;
  description: string;
  skills: string[];
}

export const degrees: Degree[] = [
  {
    level: "Master's Degree",
    program: "Master of Science in Information Science",
    university: "University of Pittsburgh",
    location: "Pittsburgh, PA",
    duration: "Aug 2023 - Dec 2024",
    gpa: "3.646/4.0",
    logo: asset("history/pitt.png"),
    description:
      "Focused on machine learning, deep learning, and information systems, with hands-on work building full-stack applications, deploying ML models, and applying AI to real-world problems.",
    skills: [
      "Machine Learning",
      "Neural Networks & Deep Learning",
      "Advanced DBMS",
      "Human Information Processing",
      "Information Visualization",
    ],
  },
  {
    level: "Bachelor's Degree",
    program: "Bachelor of Technology in Electronics and Communication Engineering",
    university: "REVA University",
    location: "Bengaluru, KA",
    duration: "Aug 2017 - May 2021",
    gpa: "8.88/10.0",
    logo: asset("history/REVA.png"),
    description:
      "Strong foundation in programming, data analysis, and mathematical reasoning applied to engineering problems; published two papers on assistive and robotic systems.",
    skills: [
      "OOP using C++",
      "Data Mining",
      "Computer Organization & Operating Systems",
      "Engineering Mathematics",
    ],
  },
];

export interface Award {
  name: string;
  org: string;
  year: string;
  category: string;
  logo: string;
  description: string;
}

export const awards: Award[] = [
  {
    name: "Pennsylvania Robotics and Technology Fellowship (PA-RTF)",
    org: "University of Pittsburgh",
    year: "2024",
    category: "Fellowship",
    logo: asset("history/pitt.png"),
    description:
      "Competitive $2,000 fellowship funding applied research with PathVu, using LiDAR and computer vision to measure curb ramps and check ADA compliance in public infrastructure.",
  },
  {
    name: "Early Promotion for Outstanding Performance",
    org: "Accenture",
    year: "2022",
    category: "Performance",
    logo: asset("history/accenture.jpg"),
    description:
      "Promoted within the first year for high-impact delivery on banking data pipelines and BI dashboards.",
  },
];

export interface Publication {
  name: string;
  venue: string;
  year: number;
  type: "Peer-Reviewed" | "In Preparation";
  url?: string;
  logo?: string;
  summary: string;
}

/* Manuscripts in preparation first, then peer-reviewed. */
export const publications: Publication[] = [
  {
    name: "When the Checker Is Noisier Than the Model: Measuring Number Faithfulness in LLM-Written Business Notes",
    venue: "Preprint in preparation",
    year: 2026,
    type: "In Preparation",
    summary:
      "Introduces NumGate, an open harness that measures unsupported numbers and mis-bound entities, metrics, and periods in LLM-written executive notes, showing that at low error rates checker accuracy, not model accuracy, dominates measurement.",
  },
  {
    name: "Decoding Attention: Analysing Transformer-Based Text-to-Image Generation with MinDALL-E",
    venue: "Manuscript in preparation",
    year: 2026,
    type: "In Preparation",
    summary:
      "Analyzes attention behavior inside MinDALL-E, a lightweight transformer-based text-to-image model, to make how the model composes images from text more interpretable.",
  },
  {
    name: "Biofeedback Glove for Stroke Rehabilitation Therapy",
    venue: "IEEE International Conference",
    year: 2020,
    type: "Peer-Reviewed",
    url: "https://ieeexplore.ieee.org/document/9339524",
    logo: asset("parttime/ieee.png"),
    summary:
      "A low-cost wearable glove integrating flex sensing and actuated finger support for post-stroke motor recovery, validated through biomechanical data and patient-side usability evaluation.",
  },
  {
    name: "SPi-Bot: A Gesture Controlled Virtual Telepresence Robot",
    venue: "International Journal of Modern Agriculture",
    year: 2021,
    type: "Peer-Reviewed",
    url: "https://www.modern-journals.com/index.php/ijma/article/view/1249",
    logo: asset("parttime/Magri.jpeg"),
    summary:
      "A gesture-controlled telepresence platform combining inertial gesture interpretation, wireless command transmission, and on-board video streaming for low-bandwidth teleoperation.",
  },
];

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  category: string;
  logo: string;
  url: string;
}

const ISSUER_LOGOS: Record<string, string> = {
  Microsoft: asset("history/microsoft.png"),
  Meta: asset("history/meta.png"),
  "DeepLearning.AI": asset("history/deeplearning.png"),
  "University of Colorado Boulder": asset("history/colorado.png"),
  "University of Michigan": asset("history/Michigan.png"),
};

/* Ordered by relevance; only the first FEATURED_CERTS are shown until expanded. */
export const FEATURED_CERTS = 8;

export const certifications: Certification[] = (
  [
    {
      name: "Machine Learning Specialization",
      issuer: "DeepLearning.AI",
      year: "2024",
      category: "ML/AI",
      url: "https://www.coursera.org/account/accomplishments/specialization/GSNY7C5KUW6P",
    },
    {
      name: "Neural Networks and Deep Learning",
      issuer: "DeepLearning.AI",
      year: "2024",
      category: "ML/AI",
      url: "https://www.coursera.org/account/accomplishments/verify/X3YW4FMXU2GP",
    },
    {
      name: "Convolutional Neural Networks",
      issuer: "DeepLearning.AI",
      year: "2024",
      category: "ML/AI",
      url: "https://www.coursera.org/account/accomplishments/verify/DRDL6TRUS7FE",
    },
    {
      name: "Sequence Models",
      issuer: "DeepLearning.AI",
      year: "2024",
      category: "ML/AI",
      url: "https://www.coursera.org/account/accomplishments/verify/ZL3BYAL9YPCJ",
    },
    {
      name: "Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization",
      issuer: "DeepLearning.AI",
      year: "2024",
      category: "ML/AI",
      url: "https://www.coursera.org/account/accomplishments/verify/X48269MVSE4K",
    },
    {
      name: "Microsoft Azure Machine Learning",
      issuer: "Microsoft",
      year: "2024",
      category: "Cloud",
      url: "https://www.coursera.org/account/accomplishments/verify/HKC5CCCYNPM8",
    },
    {
      name: "Microsoft Power BI Data Analyst",
      issuer: "Microsoft",
      year: "2025",
      category: "Analytics",
      url: "https://www.coursera.org/account/accomplishments/specialization/0RMZCKATDPX0",
    },
    {
      name: "Meta Data Analyst Specialization",
      issuer: "Meta",
      year: "2024",
      category: "Analytics",
      url: "https://www.coursera.org/account/accomplishments/specialization/YQDJ8QB66J7Q",
    },
    {
      name: "Artificial Intelligence on Microsoft Azure",
      issuer: "Microsoft",
      year: "2024",
      category: "Cloud",
      url: "https://www.coursera.org/account/accomplishments/verify/3CMQUXR5Y9WM",
    },
    {
      name: "Computer Vision in Microsoft Azure",
      issuer: "Microsoft",
      year: "2024",
      category: "Cloud",
      url: "https://www.coursera.org/account/accomplishments/verify/KQHTNEUJ8VBF",
    },
    {
      name: "Python Packages for Data Science",
      issuer: "University of Colorado Boulder",
      year: "2023",
      category: "Data Science",
      url: "https://www.coursera.org/account/accomplishments/verify/K2DEUP7KUUN2",
    },
    {
      name: "Introduction to R Programming and Tidyverse",
      issuer: "University of Colorado Boulder",
      year: "2024",
      category: "Programming",
      url: "https://www.coursera.org/account/accomplishments/verify/8LZYMXQFGABK",
    },
    {
      name: "Python Data Structures",
      issuer: "University of Michigan",
      year: "2023",
      category: "Programming",
      url: "https://www.coursera.org/account/accomplishments/verify/TLBLTYSJDAE8",
    },
    {
      name: "Programming for Everybody (Getting Started with Python)",
      issuer: "University of Michigan",
      year: "2023",
      category: "Programming",
      url: "https://www.coursera.org/account/accomplishments/verify/JLG8CQENQRT9",
    },
  ] as Omit<Certification, "logo">[]
).map((c) => ({ ...c, logo: ISSUER_LOGOS[c.issuer] }));
