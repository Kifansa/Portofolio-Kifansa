export interface Experience {
  title: string;
  organization: string;
  period: string;
  type: "work" | "organization";
  workMode?: "On-site" | "Remote";
  highlights: string[];
}

export const experiences: Experience[] = [
  {
    title: "Machine Learning Engineer (Internship)",
    organization: "Dinas Komunikasi dan Informatika Provinsi Jawa Timur",
    period: "Jul 2026 - Nov 2026",
    type: "work",
    workMode: "On-site",
    highlights: [
      "Built an end-to-end, fully automated AI threat intelligence and decision support system (SiberHarian) helping JatimProv-CSIRT analysts prioritize daily cybersecurity responses.",
      "Architected a daily Python scraping and ingestion pipeline with FAISS vector indexing and RAG grounded in eCSIRT, MITRE ATT&CK, MITRE D3FEND, and NIST CSF 2.0 to minimize hallucinations.",
      "Delivered structured daily threat briefs through an internal analyst dashboard and public web portal supported by SQLite archiving and human-in-the-loop verification.",
    ],
  },
  {
    title: "Website Content Writer",
    organization: "Information Systems Department, Telkom University Surabaya",
    period: "Mar 2024 - Sep 2026",
    type: "work",
    workMode: "Remote",
    highlights: [
      "Authored 50+ technical articles, editorial pieces, and press releases translating computing topics into accessible web content.",
      "Earned Top 5 recognition across all Telkom University branch campuses for Highest Organic Search Traffic and Evergreen Content Growth through structured SEO workflows.",
    ],
  },
  {
    title: "Teaching Assistant | Data Mining",
    organization: "Telkom University Surabaya",
    period: "Mar 2026 - May 2026",
    type: "work",
    workMode: "On-site",
    highlights: [
      "Mentored ±40 undergraduate students in hands-on Python labs covering EDA, data cleaning, feature engineering, and predictive modeling with Pandas and Scikit-Learn.",
      "Coached students to look beyond standalone statistical metrics and translate model trade-offs into practical business recommendations.",
    ],
  },
  {
    title: "Teaching Assistant | Supply Chain Management",
    organization: "Telkom University Surabaya",
    period: "Mar 2026 - May 2026",
    type: "work",
    workMode: "On-site",
    highlights: [
      "Trained ±160 undergraduate students in hands-on SAP SCM 500 lab practicums simulating material requirements planning (MRP), procurement, and distribution workflows.",
      "Troubleshot live ERP transactions and grounded operational case studies in real supply chain decision trade-offs.",
    ],
  },
  {
    title: "Teaching Assistant | Object-Oriented Programming",
    organization: "Telkom University Surabaya",
    period: "Mar 2025 - Jun 2025",
    type: "work",
    workMode: "On-site",
    highlights: [
      "Mentored ±40 undergraduate students in core Java OOP architectures, including inheritance, polymorphism, encapsulation, and interface design patterns, conducting weekly code reviews and debugging sessions.",
    ],
  },
  {
    title: "Research Assistant",
    organization: "Telkom University Surabaya",
    period: "Dec 2024 - Apr 2025",
    type: "work",
    workMode: "On-site",
    highlights: [
      "Diagnosed operational productivity bottlenecks across 20 MSME employees (UMKM Petkur Surabaya) through survey and evaluation analysis.",
      "Delivered a functional KPI dashboard, digital training modules, and an internal company website, and co-authored a peer-reviewed publication in Jurnal Pengabdian Masyarakat Indonesia (JPMI).",
    ],
  },
  {
    title: "Vice Director of Logistics | Marketing Crew",
    organization: "Telkom University Surabaya",
    period: "Dec 2024 - Aug 2025",
    type: "organization",
    highlights: [
      "Led cross-divisional logistics operations and standardized equipment borrowing and room-booking workflows with structured inventory controls.",
      "Directed venue readiness for large-scale university events and represented Telkom University in external school recruitment roadshows.",
    ],
  },
  {
    title: "Human Resources Development (HRD) Division & Tech-Up Bootcamp Project Manager",
    organization: "IMSII (Indonesian Information Systems Student Association)",
    period: "May 2024 - Jan 2025",
    type: "organization",
    highlights: [
      "Led the Tech-Up Bootcamp as Project Manager in partnership with BPSDMP Kominfo Surabaya, aligning external government stakeholders and cross-functional teams to train 50+ participants in UI/UX and Graphic Design.",
      "Served as Executive Secretary for Rakorwil IMSII East Java, coordinating regional delegates and delivering the official accountability report (LPJ).",
    ],
  },
  {
    title: "Sponsorship Coordinator",
    organization: "Brain Challenge Season 2",
    period: "May 2024 - Jul 2024",
    type: "organization",
    highlights: [
      "Directed fundraising strategy, authored sponsorship prospectuses, and managed corporate partnership deliverables for a regional academic competition.",
    ],
  },
];
