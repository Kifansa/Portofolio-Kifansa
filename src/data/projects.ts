export interface ProjectMetric {
  label: string;
  value: string;
  desc: string;
}

export interface ProjectSlide {
  title: string;
  image: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  badge: string;
  teamBadge?: string;
  summary: string;
  problem: string;
  architecture: string;
  impact: string;
  tools: string[];
  metrics: ProjectMetric[];
  slides: ProjectSlide[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    id: "siberharian-rag-dss",
    title: "SiberHarian: Automated Cybersecurity Intelligence & RAG Decision Support System",
    category: "AI & Machine Learning Engineering",
    badge: "AI & Machine Learning Engineering",
    summary:
      "Automated daily cybersecurity intelligence and RAG decision support system built for JatimProv-CSIRT (East Java Government Cybersecurity Team, Diskominfo Jawa Timur). Scrapes, deduplicates, classifies, and grounds threat alerts in verified security frameworks.",
    problem:
      "Cybersecurity analysts at JatimProv-CSIRT had to monitor fast-moving threat advisories every day. Manual filtering consumed hours and increased the risk of unverified AI summaries.",
    architecture:
      "Built a scheduled daily Python pipeline that scrapes public cybersecurity feeds and normalizes articles. Runs semantic deduplication with multilingual embeddings and FAISS indexing, grounds an LLM via RAG in eCSIRT, MITRE ATT&CK, MITRE D3FEND, and NIST CSF 2.0, archives history in SQLite, and publishes to two interfaces.",
    impact:
      "Reduced AI hallucinations using retrieval grounding, deterministic confidence thresholds, and human-in-the-loop verification. Converts raw daily threat feeds into structured, prioritized mitigation briefs.",
    tools: [
      "Python",
      "Retrieval-Augmented Generation (RAG)",
      "FAISS",
      "NLP",
      "Web Scraping",
      "SQLite",
      "Decision Support System",
    ],
    metrics: [
      { label: "Automated Cadence", value: "Daily", desc: "Zero-touch scheduled pipeline" },
      { label: "Grounded RAG", value: "4 Frameworks", desc: "eCSIRT, MITRE ATT&CK/D3FEND, NIST CSF 2.0" },
      { label: "Delivery Channels", value: "2 Interfaces", desc: "Analyst DSS dashboard & public portal" },
    ],
    slides: [
      {
        title: "SiberHarian Threat Intelligence Portal & Grounded RAG DSS",
        image: "/images/projects/SIberHarian.webp",
        description:
          "Automated daily ingestion, FAISS semantic deduplication, 4-framework grounded RAG engine, SQLite historical archiving, and dual-interface analyst and public brief delivery.",
      },
    ],
    githubUrl: "https://github.com/Kifansa",
  },
  {
    id: "automotive-ev-bi",
    title: "Indonesia Automotive Sales & EV Adoption Intelligence System",
    category: "Strategic Business Intelligence & Market Analytics",
    badge: "Business Intelligence",
    summary:
      "Multi-brand automotive sales intelligence system analyzing 100,000+ transaction records. Tracks EV adoption velocity, buyer demographics, financing reliance, and regional dealership performance.",
    problem:
      "Indonesia's automotive market is shifting rapidly toward electric vehicles. Dealerships, OEMs, and financing partners lacked centralized intelligence to track model demand, satisfaction gaps, and regional inventory.",
    architecture:
      "Built automated data cleaning workflows in Python (Pandas) across 100K+ transaction rows. Designed a 5-page interactive Tableau Public dashboard with dynamic parameters, drill-downs, and CSAT cross-tabs.",
    impact:
      "Delivered 3 executive recommendations: raise dealer service standards above a 3.0/5.0 CSAT plateau, offer tailored credit incentives for leading EV models (BYD Dolphin, Seal, M6), and rebalance inventory toward Java urban corridors.",
    tools: [
      "Tableau Public",
      "Python (Pandas)",
      "Exploratory Data Analysis",
      "Business Intelligence",
      "Statistical Analysis",
      "Data Wrangling",
    ],
    metrics: [
      { label: "Data Volume", value: "100K+", desc: "Transaction records modeled" },
      { label: "Gross Revenue", value: "Rp 9.46 T", desc: "Multi-brand volume analyzed" },
      { label: "Credit Reliance", value: "75%", desc: "Purchases via auto financing" },
    ],
    slides: [
      {
        title: "Executive Summary & KPIs",
        image: "/images/projects/dashboard-slide-1.webp",
        description: "Macro sales performance overview, brand market share distribution, and province-level volume mapping.",
      },
      {
        title: "Sales & Product Dynamics",
        image: "/images/projects/dashboard-slide-2.webp",
        description: "Top 10 vehicle models by sales volume, EV vs ICE comparison, and pricing distribution curves.",
      },
      {
        title: "Customer Demographics & CSAT",
        image: "/images/projects/dashboard-slide-3.webp",
        description: "Buyer age distribution, gender ratios, regional concentrations, and satisfaction benchmark analysis.",
      },
      {
        title: "Financial & Loan Tenure Analysis",
        image: "/images/projects/dashboard-slide-4.webp",
        description: "Cash vs credit ratio, loan tenure distribution (12-60 months), and dealer financing metrics.",
      },
      {
        title: "Strategic Recommendations",
        image: "/images/projects/dashboard-slide-5.webp",
        description: "Executive business recommendations for automotive dealerships, OEMs, and financing partners.",
      },
    ],
    liveUrl:
      "https://public.tableau.com/app/profile/kifansa.naufal.fadhlurrohman/viz/IndonesiaCarSales-Kifansa/InsightKesimpulan",
    liveLabel: "Open Live Dashboard",
    githubUrl: "https://github.com/Kifansa",
  },
  {
    id: "bbm-sentiment-nlp",
    title: "Macro-Policy Sentiment & Automated NLP Pipeline: Non-Subsidized Fuel Hikes",
    category: "NLP & Automated Sentiment Pipeline",
    badge: "NLP & Automated Sentiment Pipeline",
    teamBadge: "Collaborative Team Project (3-Contributor Squad)",
    summary:
      "Automated NLP pipeline combining News API ingestion, YouTube comment scraping, and Google Looker Studio reporting. Measures public economic reaction following non-subsidized fuel price hikes in Indonesia.",
    problem:
      "Sudden price hikes in non-subsidized fuel (Pertamax series) trigger immediate macroeconomic anxiety. Institutions and market analysts lacked an objective pipeline to track grassroots sentiment across digital discussions.",
    architecture:
      "Collaborated in a 3-contributor squad to ingest 578 news articles and comments (May 4 to Jun 19) via News API and YouTube scraping. Normalized Indonesian text, classified polarity across three sentiment classes, and published time-series telemetry in Google Looker Studio.",
    impact:
      "Quantified a 60.2% negative sentiment ratio (348 records) versus 37.4% positive (216 records) and 2.4% neutral (14 records). Isolated high-frequency negative tokens ('naik', 'harga', 'rakyat', 'subsidi', 'pertamax') and mapped post-announcement reaction spikes.",
    tools: [
      "Python",
      "Natural Language Processing (NLP)",
      "Web Scraping",
      "YouTube Data API",
      "Google Looker Studio",
      "Time-Series Telemetry",
    ],
    metrics: [
      { label: "Public Ingestion", value: "578", desc: "News & comment records (May 4 to Jun 19)" },
      { label: "Sentiment Split", value: "60.2% Neg", desc: "348 negative, 216 positive, 14 neutral" },
      { label: "Team Velocity", value: "3 Members", desc: "Cross-functional squad delivery" },
    ],
    slides: [
      {
        title: "Public Sentiment & Topic Telemetry",
        image: "/images/projects/dashboard-project-2.webp",
        description: "End-to-end sentiment distribution (60.2% negative, 37.4% positive, 2.4% neutral), negative token frequency matrix, source breakdown, and May 4 to Jun 19 reaction curves.",
      },
    ],
    githubUrl: "https://github.com/Kifansa",
  },
  {
    id: "retail-dw-predictive",
    title: "Retail Data Warehouse & Predictive KPI Forecasting Architecture",
    category: "Cloud Data Warehouse",
    badge: "Cloud Data Warehouse",
    teamBadge: "Collaborative Team Project (3-Contributor Squad)",
    summary:
      "Cloud data warehouse reference architecture combining Star Schema modeling, K-Means segmentation (k = 3), and time-series sales forecasting. Powers a Google Looker Studio KPI monitor across three retail branches.",
    problem:
      "Multi-branch retail teams often work with fragmented transaction logs. Managers struggle to track profit targets, forecast monthly sales trends, and identify high-value customer segments.",
    architecture:
      "Co-built a 3-member cloud analytics reference pipeline transforming 1,000 multi-branch retail transactions into a Star Schema Data Warehouse. Ran K-Means customer clustering (k = 3) and actual-vs-predicted trend forecasting in Python, then connected outputs to Google Looker Studio.",
    impact:
      "Monitored $15,380.05 gross income at 90.98% target achievement and 6.97 average customer rating across Naypyitaw, Mandalay, and Yangon. Identified Food & Beverages as top revenue ($56,144.96) alongside balanced cash (34.7%), e-wallet (34.1%), and credit card (31.2%) shares.",
    tools: [
      "Cloud Data Warehouse",
      "Star Schema Modeling",
      "K-Means Clustering",
      "Predictive Forecasting",
      "Python",
      "Google Looker Studio",
    ],
    metrics: [
      { label: "Target Realization", value: "90.98%", desc: "$15,380.05 gross income tracked" },
      { label: "Customer Clusters", value: "k = 3", desc: "K-Means rating vs sales segments" },
      { label: "Avg Rating", value: "6.97 / 10", desc: "Across 1,000 multi-branch orders" },
    ],
    slides: [
      {
        title: "Executive Monitor & Forecast Cockpit",
        image: "/images/projects/dashboard-project-3.webp",
        description: "Executive performance snapshot, actual vs predicted sales trendline (Jan 1 to Apr 19), 3-branch benchmarks, product line revenue, and K-Means (k = 3) customer cluster scatter.",
      },
    ],
    githubUrl: "https://github.com/Kifansa",
  },
];
