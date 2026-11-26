export interface Publication {
  title: string;
  englishTitle?: string;
  journal: string;
  published: string;
  url: string;
  backupUrl?: string;
  summary: string;
  tags: string[];
}

export const publications: Publication[] = [
  {
    title:
      "The Business Process Improvement for the Budget Proposal Process at Banyuwangi City Police (Polresta Banyuwangi) Using the Business Process Improvement Method",
    journal: "JSI: Jurnal Sistem Informasi (E-Journal), Vol. 18 No. 2, Universitas Sriwijaya",
    published: "Oct 31, 2026",
    url: "https://jsi.ejournal.unsri.ac.id/index.php/jsi/article/view/737",
    backupUrl: "https://garuda.kemdiktisaintek.go.id/documents/detail/6880259",
    summary:
      "Co-authored an applied study using Harrington's BPI framework, BPMN modeling (Bizagi Modeler), Value Chain Analysis, and process simulation. Designed standardized SOPs to cut verification delays, document duplication, and LAKIP (Government Performance Accountability) reporting errors.",
    tags: [
      "Business Process Improvement",
      "BPMN (Bizagi Modeler)",
      "Value Chain Analysis",
      "Process Simulation",
      "SOP Design",
    ],
  },
  {
    title:
      "Pelatihan Literasi Teknologi Informasi untuk Optimalisasi Produktivitas SDM pada UMKM Petkur di Surabaya, Jawa Timur",
    englishTitle: "IT Literacy Training for HR Productivity Optimization at UMKM Petkur, Surabaya",
    journal: "Jurnal Pengabdian Masyarakat Indonesia (JPMI), Vol. 6 No. 1, CV Infinite Corporation",
    published: "Feb 28, 2026",
    url: "https://garuda.kemdiktisaintek.go.id/documents/detail/6059677",
    summary:
      "Co-authored a community research study evaluating IT literacy and KPI training across 20 MSME employees. Delivered a KPI dashboard, digital training modules, and an internal company website to streamline workflows and team coordination.",
    tags: [
      "MSME Digital Transformation",
      "KPI Dashboard",
      "IT Literacy",
      "Survey Analysis",
      "Community Research",
    ],
  },
];
