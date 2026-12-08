export interface ToolItem {
  name: string;
  icon: string;
  usedIn: string;
}

export const tools: ToolItem[] = [
  { name: "Python", icon: "python", usedIn: "Used in: SiberHarian RAG, EV BI, NLP & Retail DW" },
  { name: "SQL (PostgreSQL & MySQL)", icon: "sql", usedIn: "Core: Database Systems & Data Engineering" },
  { name: "Tableau Public", icon: "tableau", usedIn: "Used in: Indonesia Automotive & EV BI" },
  { name: "Microsoft Power BI", icon: "powerbi", usedIn: "Stack: BI Reporting & Analytics" },
  { name: "Google Looker Studio", icon: "datastudio", usedIn: "Used in: Sentiment NLP & Retail DW" },
  { name: "Microsoft Excel", icon: "excel", usedIn: "Used in: Data Wrangling & KPI Reporting" },
  { name: "Pandas", icon: "pandas", usedIn: "Used in: EV Intelligence & Data Mining TA" },
  { name: "NumPy", icon: "numpy", usedIn: "Used in: Numerical & ML Workflows" },
  { name: "Scikit-Learn", icon: "scikit", usedIn: "Used in: Retail Clustering & Data Mining TA" },
  { name: "Jupyter Notebook", icon: "jupyter", usedIn: "Used in: EDA, Forecasting & Modeling" },
  { name: "Git & GitHub", icon: "github", usedIn: "Used in: Production & Team Workflows" },
  { name: "R Programming", icon: "r", usedIn: "Stack: Statistical Data Analysis" },
  { name: "Java", icon: "java", usedIn: "Used in: OOP Teaching Assistantship" },
  { name: "HTML5 & CSS3", icon: "htmlcss", usedIn: "Used in: Web Interfaces & Content Publishing" },
  { name: "SQLite", icon: "sqlite", usedIn: "Used in: SiberHarian Historical Archiving" },
  { name: "SAP ERP (SCM 500)", icon: "sap", usedIn: "Used in: Supply Chain Management TA" },
  { name: "React", icon: "react", usedIn: "Used in: Interactive Web Islands (kifansa.my.id)" },
];
