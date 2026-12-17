/* Resolve a file in /public so it works both at "/" and under a
   GitHub Pages sub-path like "/HarshithaVenkatesh/". */
const asset = (path: string) => `${import.meta.env.BASE_URL}assets/${path}`;

const GH = "https://github.com/harshitha-venkatesh-2204";

export interface ExperienceItem {
  company: string;
  role: string;
  duration: string;
  location?: string;
  logo: string;
  kind?: "Research" | "Industry" | "Teaching";
  points: string[];
}

/* Same order as LinkedIn: independent research first, then Catalyst, then
   the rest newest first. Wording follows the LinkedIn profile. */
export const experiences: ExperienceItem[] = [
  {
    company: "Independent Research",
    role: "Independent Researcher",
    duration: "Sep 2025 - Present",
    location: "Remote",
    logo: "",
    kind: "Research",
    points: [
      "NumGate: an open tool that checks every number in a business note written by an LLM against its source table, first whether the number is in the table at all, then whether it is tied to the right entity, metric and period. In 1,440 notes from Claude Opus 5, Sonnet 5 and Haiku 4.5, confirmed error rates were at least 0.05% to 0.47% of checked numbers. The checker turned out to be the noisier instrument: its first version overstated the error rate by about 16 times. Its blind review ran on Claude agents: two reviewers worked independently and a third settled disagreements.",
      "grounded-or-not: labels each claim in an AI answer as supported, partial, unsupported or contradicted against a policy document. Python standard library only, with no models and no paid APIs.",
      "claude-skills: small Claude skills, each shipped with the example it was tested on, starting with number-gate and eval-compare.",
      "Biomedical question answering: an offline RAG pipeline that grounds answers in a curated set of biomedical PDFs using PubMedBERT retrieval, evaluated on 80 hand-verified questions, 20 of them out of scope.",
      "ppad-self-low: a proof that PPAD with a PPAD oracle is still PPAD, with the combinatorial core checked in Lean 4. No outside expert has reviewed it yet.",
    ],
  },
  {
    company: "Catalyst Brands",
    role: "Analyst - Data Science and AI",
    duration: "Apr 2026 - Present",
    logo: asset("history/catalyst.png"),
    kind: "Industry",
    points: [
      "An automated size allocation tool: measured its first season impact with a difference-in-differences study and built its performance review dashboard.",
      "Store grade optimizer: a Python and FastAPI app that recommends inventory grade changes and shows the peer evidence behind each one, so a person approves or rejects every change. In use today.",
      "Price optimizer: building a weekly engine that turns demand and price elasticity forecasts into recommended discount rates for promotions, markdowns and clearance, using mixed integer programming.",
    ],
  },
  {
    company: "University of Pittsburgh",
    role: "Visiting Scholar",
    duration: "Feb 2025 - Feb 2026",
    logo: asset("history/pitt.png"),
    kind: "Research",
    points: [
      "Studied reinforcement learning for neural architecture search (NAS), where an RL agent searches for network designs instead of an engineer designing them by hand.",
      "Built a lightweight BERT model, a smaller BERT that needs less memory and compute to run.",
      "Worked on a project analyzing attention in minDALL-E, a transformer that generates images from text, to explain how a text prompt shapes the image it produces.",
    ],
  },
  {
    company: "Outlier AI",
    role: "AI Engineer (Contract)",
    duration: "Dec 2024 - Feb 2026",
    location: "Remote",
    logo: asset("history/outlier.jpeg"),
    kind: "Industry",
    points: [
      "Scored outputs from GPT-4, Claude Opus and Gemini against task rubrics and picked the most accurate answer for each query.",
      "Rewrote vague seed prompts into structured inputs that met every stated constraint.",
      "Found recurring failure modes (hallucination, instruction drift, formatting errors) and wrote prompt-level fixes for them.",
      "Built React, TypeScript and Next.js interfaces for viewing evaluation runs and comparing model outputs.",
    ],
  },
  {
    company: "University of Pittsburgh",
    role: "Teaching Assistant",
    duration: "Aug 2024 - Dec 2024",
    location: "Pittsburgh, PA",
    logo: asset("history/pitt.png"),
    kind: "Teaching",
    points: [
      "Teaching assistant for CS 0447, Computer Organization and Assembly Language.",
      "Graded MIPS assembly labs for 60+ students.",
      "Analyzed grade distributions to calibrate the grading rubrics.",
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
      "Research internship funded by the Pennsylvania Robotics and Technology Fellowship ($2,000).",
      "Processed 3D LiDAR point clouds in Python, CloudCompare and ArcGIS into geospatial coordinates and slope gradients for ADA compliance checks.",
      "Trained a PointNet model with transfer learning to sort slopes into five classes, with per-class precision, recall and F1 and a failure mode analysis.",
      "Automated detection of noncompliant ramp gradients across kilometers of sidewalk data, replacing manual surveys, and coauthored a research report for infrastructure stakeholders.",
    ],
  },
  {
    company: "Accenture",
    role: "Software Engineer, Big Data Analytics and AI",
    duration: "Jul 2021 - Jul 2023",
    location: "Bengaluru, India",
    logo: asset("history/accenture.jpg"),
    kind: "Industry",
    points: [
      "Joined as Associate Software Engineer on banking data pipelines and dashboards, and earned an early promotion to Software Engineer.",
      "Built Python and SQL ETL pipelines for banking dashboards and restructured ingestion to cut processing time.",
      "Designed and optimized 100+ KPIs defined in JSON in AWS-hosted databases.",
      "Ran AWS S3 and RDS storage for operational and financial data, with data quality and governance controls.",
      "Built React, Node.js and D3.js dashboards for financial operations and A/B tested interface variants with hypothesis tests.",
      "Managed user access control for security compliance.",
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
      "Designed relational database schemas for banking systems covering customer, account and transaction data.",
      "Wrote SQL queries and stored procedures and built REST APIs for account management, fund transfers and loans in .NET.",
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
  title: "AI Engineer",
  email: "harshita.venkatesh01@gmail.com",
  linkedin: "https://www.linkedin.com/in/harshitha-venkatesh",
  github: GH,
  /* Drop a PDF into public/assets/ and set e.g. asset("Harshitha_Venkatesh_Resume.pdf")
     to show a "Résumé" button in the hero and contact sections. */
  resume: "",
  location: "Bengaluru, India",
  years: String(years),
  /* Same photo as the GitHub profile avatar. */
  portrait: asset("portrait.jpg"),
  /* From the LinkedIn About section. */
  about: [
    "A lot of my work is checking model output. At Outlier AI I scored GPT-4, Claude and Gemini outputs against task rubrics and wrote prompt fixes for hallucination and instruction drift. In my own research I build checkers: small programs that take a model's output and its source and say which parts hold up. I also measure the checker, because one that raises false alarms tells you little about the model.",
    "NumGate, the largest, checks every number in a business note written by an LLM against its source table. Across 1,440 notes from three Claude models, its first version overstated the error rate by about 16 times. The blind review behind those results ran on AI agents: two Claude agents checked the numbers independently, recomputing each one from the table, and a third settled disagreements. Two of these checks are now Claude skills that an AI agent can load and run, each published with the example it was tested on.",
    "On the building side, I have LLM tools on Amazon Bedrock in use today: a weekly reporting job where every summary passes schema and rule checks and a human review before it goes out, an internal RAG assistant over company documents, and a FastAPI app where people see the evidence behind each recommendation before they approve it.",
    "Before that, at PathVu, on the Pennsylvania Robotics and Technology Fellowship, I turned LiDAR point clouds into slope measurements, trained a PointNet model to classify slopes, and automated the check for ramps that break ADA rules, which replaced manual surveys. At Accenture I built Python and SQL pipelines and React dashboards for banking operations, and was promoted early.",
    "I also teach. I was a teaching assistant for Computer Organization and Assembly Language at the University of Pittsburgh, where I did my M.S. in Information Science, and I run sessions on dashboards and prompt engineering at work.",
  ],
  researchInterests:
    "Trustworthy, human-centered machine learning: the faithfulness and evaluation of LLM outputs, retrieval-grounded generation for high-stakes domains such as biomedicine, and AI systems that support health and accessibility. My broader aim is domain-grounded systems whose outputs people can verify and rely on, spanning NLP, HCI, and biomedical informatics.",
  expertise: [
    "AI Agents",
    "Large Language Models",
    "Model Evaluation",
    "Retrieval-Augmented Generation",
    "Causal Inference & A/B Testing",
    "Mathematical Optimization",
    "Formal Verification (Lean 4)",
  ],
};

export interface ProjectItem {
  name: string;
  description: string;
  image: string;
  url: string;
  tags: string[];
}

/* Ordered strongest / most relevant first; only the first FEATURED_PROJECTS
   are shown until expanded. */
export const FEATURED_PROJECTS = 9;

export const projects: ProjectItem[] = [
  {
    name: "NumGate: Number Faithfulness in LLM Notes",
    description:
      "Checks every number in an LLM-written business note against its source table. In a preregistered study of 1,440 notes from Claude Opus 5, Sonnet 5 and Haiku 4.5, confirmed error rates were at least 0.22%, 0.05% and 0.47% of checked numbers, and the gate's own precision was 30.6%. Paper and live dashboard included.",
    image: asset("projects/numgate.svg"),
    url: `${GH}/NumGate`,
    tags: ["LLM Evaluation", "Faithfulness", "Python", "Preprint"],
  },
  {
    name: "grounded-or-not: Claim Checker for AI Answers",
    description:
      "A deterministic checker for a common support-team failure: an AI assistant answers from a policy document and adds things the policy never says. It splits the answer into claims and labels each one supported, partial, unsupported or contradicted, with the closest policy sentence. Python standard library only.",
    image: asset("projects/grounded.svg"),
    url: `${GH}/grounded-or-not`,
    tags: ["Fact Checking", "Grounding", "Python", "pytest"],
  },
  {
    name: "PPAD Is Self-Low (Lean 4 Proof)",
    description:
      "A proof that PPAD with a PPAD oracle is still PPAD: any instance that makes oracle calls is turned into one ordinary instance. The combinatorial core is machine-checked in Lean 4, and the repo includes test suites and the preprint. Not yet reviewed by an outside expert.",
    image: asset("projects/ppad.svg"),
    url: `${GH}/ppad-self-low`,
    tags: ["Complexity Theory", "Lean 4", "Z3", "Formal Verification"],
  },
  {
    name: "claude-skills: Tested Skills for Claude",
    description:
      "Small skills for Claude that each do one thing, shipped with the example they were tested on and that test's real output. Includes number-gate, which applies NumGate's number-support rules to any note, and eval-compare, which says whether the gap between two eval runs is real or noise.",
    image: asset("projects/skills.svg"),
    url: `${GH}/claude-skills`,
    tags: ["Claude Skills", "AI Agents", "Python", "Evaluation"],
  },
  {
    name: "Offline Biomedical QA with RAG",
    description:
      "An offline question answering pipeline that grounds a language model's answers in a curated set of biomedical PDFs, using PubMedBERT dense embeddings with cosine top-k retrieval. Evaluated with ROUGE and BERTScore on 80 hand-verified questions, 20 of them out of scope: raw PubMedBERT embeddings refused none of those until a sentence-trained variant replaced them.",
    image: asset("projects/RAG.webp"),
    url: `${GH}/Biomedical-Chatbot-using-RAG`,
    tags: ["RAG", "PubMedBERT", "ROUGE / BERTScore", "Evaluation"],
  },
  {
    name: "Breast Cancer Detection with DenseNet121",
    description:
      "DenseNet121, pre-trained on ImageNet and fine-tuned to classify breast ultrasound images as benign, malignant or normal, reaching 92% accuracy on the validation set. A Streamlit app shows the class probabilities for each uploaded image.",
    image: asset("projects/BreastCancer.webp"),
    url: `${GH}/Breast-Cancer-Detection`,
    tags: ["DenseNet121", "Transfer Learning", "Medical Imaging", "Streamlit"],
  },
  {
    name: "Decoding Attention in minDALL-E",
    description:
      "A Visiting Scholar project at the University of Pittsburgh analyzing attention in minDALL-E, a transformer that generates images from text, to explain how a text prompt shapes the image it produces.",
    image: asset("projects/mindalle.svg"),
    url: GH,
    tags: ["Transformers", "Text-to-Image", "Interpretability", "PyTorch"],
  },
  {
    name: "E-Commerce Analytics & Multi-Paradigm Data Modeling",
    description:
      "A dual-layer OLTP-OLAP design on a Kaggle e-commerce dataset: an operational database, a star-schema warehouse fed by an ETL pipeline, and decision-support queries, compared across relational, document (NoSQL) and graph (Neo4j) models.",
    image: asset("projects/AdvDBMS.webp"),
    url: `${GH}/analyze-ecommerce`,
    tags: ["Star Schema", "ETL", "Neo4j", "SQL / NoSQL"],
  },
  {
    name: "Temperature Change & CO2 Emissions Dashboard",
    description:
      "A Plotly Dash app with six charts on CO2 emissions and temperature change across 211 countries from 1980 to 2021: CO2 and temperature over time, two world maps, a Sankey diagram of the ten largest emitters by source, emissions by source, and a correlation heatmap.",
    image: asset("projects/co2.svg"),
    url: `${GH}/TemperatureChangeAndCO2Emissions`,
    tags: ["Plotly Dash", "Python", "Data Visualization", "Climate Data"],
  },
  {
    name: "Emporium: Django Store with Analytics Dashboard",
    description:
      "An online handbag store built with Django and SQLite. Customers browse, fill a cart and check out; staff sign in separately to manage orders, customers and products and to see a business analytics dashboard.",
    image: asset("projects/DBMS.webp"),
    url: `${GH}/Django-E-Commerce-App-with-Insights-Dashboard`,
    tags: ["Django", "Python", "SQLite", "Analytics"],
  },
  {
    name: "PPG Data Science Insights using R",
    description:
      "Statistical and machine-learning analysis of PPG paint data in R to find the drivers of product performance and customer preference.",
    image: asset("projects/MLDS.webp"),
    url: `${GH}/Data-Driven-Insights-for-PPG-Optimizing-Operations-with-Machine-Learning`,
    tags: ["R", "Statistics", "Machine Learning", "Tidyverse"],
  },
  {
    name: "Insights: Performance Analytics Dashboard",
    description:
      "A one-page sales dashboard built with React, ApexCharts and the Tabler UI kit: four headline cards with sparklines above five charts covering sales by category, price against popularity, best and worst sellers, and sales by region.",
    image: asset("projects/insights.svg"),
    url: `${GH}/Performance-Analytics-Dashboard`,
    tags: ["React", "ApexCharts", "Tabler", "JavaScript"],
  },
  {
    name: "California House Price Prediction",
    description:
      "A notebook that predicts the median house value of California districts, comparing linear regression, a decision tree and a random forest with 10-fold cross-validation, then tuning the random forest with a grid search.",
    image: asset("projects/price_prediction.webp"),
    url: `${GH}/house-price-prediction`,
    tags: ["Python", "Scikit-Learn", "Random Forest", "Regression"],
  },
  {
    name: "Customer Segmentation with PCA & Clustering",
    description:
      "Sorts 2,212 customers from a marketing campaign dataset into four segments. The features are scaled and reduced to three components with PCA, the elbow method is run with K-Means, and agglomerative clustering assigns the final labels.",
    image: asset("projects/kmeans.webp"),
    url: `${GH}/customer-segmentation-kmeans-pca`,
    tags: ["Python", "Scikit-Learn", "PCA", "Agglomerative Clustering"],
  },
  {
    name: "Hadoop Log N-Gram Analysis",
    description:
      "Hadoop in Docker with Python MapReduce jobs that count n-grams and analyze web server logs.",
    image: asset("projects/Hadoop.webp"),
    url: `${GH}/Hadoop-Log-N-Gram-Analysis`,
    tags: ["Hadoop", "MapReduce", "Docker", "Python"],
  },
  {
    name: "Verifiable Cassandra Blockchain",
    description:
      "Verifies Cassandra query results using Merkle trees and the Ethereum blockchain.",
    image: asset("projects/blockchain.webp"),
    url: `${GH}/Verifiable-Cassandra-Blockchain`,
    tags: ["Python", "Cassandra", "Merkle Trees", "Ethereum"],
  },
  {
    name: "Netflix Catalogue Dashboard (Tableau)",
    description:
      "A Tableau dashboard of the Netflix catalogue: titles by country on a map, the rating distribution, the movie and TV show split, top genres, titles added per year, and a per-title lookup.",
    image: asset("projects/NetflixDashboard.webp"),
    url: `${GH}/netflix-tableau-dashboard`,
    tags: ["Tableau", "Data Visualization", "Dashboards", "Maps"],
  },
  {
    name: "UK Road Accident Dashboard (Power BI)",
    description:
      "A one-page Power BI report on UK road accident casualties comparing 2022 with 2021: headline cards with year-over-year change, casualties by vehicle and road type, urban and rural and day and night splits, a casualty map, and road surface and weather filters.",
    image: asset("projects/PowerBI.webp"),
    url: `${GH}/road-accident-powerbi-dashboard`,
    tags: ["Power BI", "Data Visualization", "Dashboards", "Maps"],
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
      { name: "Mathematical Optimization (MIP)", level: "Intermediate" },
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
      { name: "Reinforcement Learning (NAS)", level: "Intermediate" },
    ],
  },
  {
    category: "NLP & Generative AI",
    skills: [
      { name: "AI Agents", level: "Advanced" },
      { name: "LLM Evaluation & Faithfulness", level: "Advanced" },
      { name: "Retrieval-Augmented Generation", level: "Advanced" },
      { name: "Claim Grounding & Fact Checking", level: "Advanced" },
      { name: "Prompt Engineering", level: "Advanced" },
      { name: "Amazon Bedrock", level: "Advanced" },
      { name: "Dense Embeddings (PubMedBERT)", level: "Advanced" },
      { name: "Agent Skills (Claude)", level: "Intermediate" },
    ],
  },
  {
    category: "Formal Verification",
    skills: [
      { name: "Lean 4", level: "Intermediate" },
      { name: "Z3 (SMT Solver)", level: "Intermediate" },
      { name: "Computational Complexity", level: "Intermediate" },
    ],
  },
  {
    category: "Frameworks & Tools",
    skills: [
      { name: "Pandas & NumPy", level: "Expert" },
      { name: "Scikit-learn", level: "Advanced" },
      { name: "Hugging Face Transformers", level: "Advanced" },
      { name: "FastAPI", level: "Advanced" },
      { name: "pytest", level: "Advanced" },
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
      { name: "AWS (S3, RDS)", level: "Intermediate" },
      { name: "MongoDB", level: "Intermediate" },
      { name: "Neo4j", level: "Intermediate" },
      { name: "Snowflake", level: "Intermediate" },
      { name: "Hadoop / MapReduce", level: "Intermediate" },
      { name: "LiDAR & GIS (CloudCompare, ArcGIS)", level: "Intermediate" },
    ],
  },
  {
    category: "Visualization & BI",
    skills: [
      { name: "Matplotlib & Seaborn", level: "Expert" },
      { name: "Tableau", level: "Advanced" },
      { name: "Power BI", level: "Advanced" },
      { name: "Plotly & Dash", level: "Advanced" },
      { name: "D3.js", level: "Intermediate" },
    ],
  },
  {
    category: "Web",
    skills: [
      { name: "React", level: "Advanced" },
      { name: "Node.js", level: "Intermediate" },
      { name: "Next.js", level: "Intermediate" },
      { name: "Django", level: "Intermediate" },
      { name: ".NET (REST APIs)", level: "Intermediate" },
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
    gpa: "3.65/4.0",
    logo: asset("history/pitt.png"),
    description:
      "Focused on machine learning, deep learning, and information systems. Teaching Assistant for CS 0447, Computer Organization and Assembly Language.",
    skills: [
      "Machine Learning",
      "Neural Networks & Deep Learning",
      "Advanced DBMS",
      "Information Visualization",
      "Human Information Processing",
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
      "Published two papers from undergraduate research: a biofeedback glove for stroke rehabilitation (IEEE ICAECC 2020) and SPi-Bot, a gesture-controlled telepresence robot (International Journal of Modern Agriculture, 2021).",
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
      "$2,000 fellowship that funded my LiDAR research with PathVu on curb ramps and ADA compliance.",
  },
  {
    name: "Early Promotion",
    org: "Accenture",
    year: "2022",
    category: "Performance",
    logo: asset("history/accenture.jpg"),
    description:
      "Promoted from Associate Software Engineer to Software Engineer ahead of the usual timeline.",
  },
];

export interface Publication {
  name: string;
  venue: string;
  year: number;
  type: "Peer-Reviewed" | "Preprint" | "In Preparation";
  url?: string;
  logo?: string;
  summary: string;
}

/* Matches the LinkedIn Publications section. ppad-self-low stays under
   Projects until it has an arXiv ID. */
export const publications: Publication[] = [
  {
    name: "When the Checker Is Noisier Than the Model: Measuring Number Faithfulness in LLM-Written Business Notes",
    venue: "Preprint (GitHub), Oct 2026",
    year: 2026,
    type: "Preprint",
    url: `${GH}/NumGate/blob/main/paper/numgate.pdf`,
    summary:
      "Measures how many numbers in executive notes written by LLMs are wrong, and shows that the checker's own accuracy dominates the result at low error rates. Data, code and an interactive dashboard are public.",
  },
  {
    name: "Biofeedback Glove for Stroke Rehabilitation Therapy",
    venue: "IEEE, 2020 Third International Conference on Advances in Electronics, Computers and Communications (ICAECC)",
    year: 2020,
    type: "Peer-Reviewed",
    url: "https://ieeexplore.ieee.org/document/9339524",
    logo: asset("parttime/ieee.png"),
    summary:
      "A low-cost wearable glove with flex sensing and actuated finger support for motor recovery after stroke.",
  },
  {
    name: "SPi-Bot: A Gesture Controlled Virtual Telepresence Robot",
    venue: "International Journal of Modern Agriculture, Jun 2021",
    year: 2021,
    type: "Peer-Reviewed",
    url: "https://web.archive.org/web/20250908060945/https://www.modern-journals.com/index.php/ijma/article/view/1249",
    logo: asset("parttime/Magri.jpeg"),
    summary:
      "A telepresence robot driven by hand gestures, with wireless commands and onboard video streaming.",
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
};

/* LinkedIn's list and order, with the beginner courses left off. Still missing:
   "Natural Language Processing in Microsoft Azure" (needs its year and
   credential URL). Only the first FEATURED_CERTS are shown until expanded. */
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
      name: "Sequence Models",
      issuer: "DeepLearning.AI",
      year: "2024",
      category: "ML/AI",
      url: "https://www.coursera.org/account/accomplishments/verify/ZL3BYAL9YPCJ",
    },
    {
      name: "Neural Networks and Deep Learning",
      issuer: "DeepLearning.AI",
      year: "2024",
      category: "ML/AI",
      url: "https://www.coursera.org/account/accomplishments/verify/X3YW4FMXU2GP",
    },
    {
      name: "Improving Deep Neural Networks: Hyperparameter Tuning, Regularization and Optimization",
      issuer: "DeepLearning.AI",
      year: "2024",
      category: "ML/AI",
      url: "https://www.coursera.org/account/accomplishments/verify/X48269MVSE4K",
    },
    {
      name: "Convolutional Neural Networks",
      issuer: "DeepLearning.AI",
      year: "2024",
      category: "ML/AI",
      url: "https://www.coursera.org/account/accomplishments/verify/DRDL6TRUS7FE",
    },
    {
      name: "Artificial Intelligence on Microsoft Azure",
      issuer: "Microsoft",
      year: "2024",
      category: "Cloud",
      url: "https://www.coursera.org/account/accomplishments/verify/3CMQUXR5Y9WM",
    },
    {
      name: "Microsoft Azure Machine Learning",
      issuer: "Microsoft",
      year: "2024",
      category: "Cloud",
      url: "https://www.coursera.org/account/accomplishments/verify/HKC5CCCYNPM8",
    },
    {
      name: "Computer Vision in Microsoft Azure",
      issuer: "Microsoft",
      year: "2024",
      category: "Cloud",
      url: "https://www.coursera.org/account/accomplishments/verify/KQHTNEUJ8VBF",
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
  ] as Omit<Certification, "logo">[]
).map((c) => ({ ...c, logo: ISSUER_LOGOS[c.issuer] }));
