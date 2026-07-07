export interface Experience {
  date: string;
  title: string;
  company: string;
  description?: string;
  advisor?: string;
  manager?: string;
  companyUrl?: string;
}

export const experienceData: Experience[] = [
  {
    date: "March 2024- Present",
    title: "Associate",
    company: "Acuity Analytics",
    description:
      "Conduct benchmarking and market-sizing analyses across 200+ global asset managers and 20+ geographies, evaluating AUM growth, investment performance, profitability, cost efficiency, revenue, net flows, and operating models using regression-based forecasting and KPI frameworks to support strategic decision-making.Deliver 120+ executive benchmarking reports, developing financial and operational models to assess revenue drivers, margin trends, productivity, peer positioning, performance gaps, and strategic growth opportunities for leading global asset managers.Lead end-to-end project delivery, including analytical modeling, quality assurance, client communication, executive reporting, and collaboration with technology teams to automate reporting, enhance database architecture, and ensure timely, high-quality implementation.",
    advisor: "",
    companyUrl: "",
  },
  {
    date: "February 2022- November 2023",
    title: "Research Associate Analyst",
    company: "Morningstar",
    description:
      "Analyzed global asset management funds, evaluating risk-adjusted returns, benchmark positioning, portfolio characteristics, and performance attribution to support investment research and ensure high-quality analytical outputs through rigorous data validation.Assessed thematic and ESG-focused investment strategies, analyzing sustainability metrics, portfolio exposures, emerging market trends, and long-term performance to support index development and investment decision-making.Collaborated with cross-functional teams to enhance research processes, document curation guidelines, and improve internal research applications, earning a Spot Award (Feb 2023) for significantly improving team productivity and the quality of research and review processes.",
    manager: "",
    companyUrl: "",
  },
];
