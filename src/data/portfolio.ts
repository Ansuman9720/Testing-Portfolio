export interface Portfolio {
  title: string;
  description: string;
  technologies?: string[];
  imageUrl?: string;
  projectUrl?: string;
  codeUrl?: string;
}

export const portfolioData: Portfolio[] = [
  // Example entry
  {
    title: "Optimizing Portfolio Performance: A Comprehensive Analysis of Risk and Return for a Model Portfolio",
    description:
      "Developed a Python-based simulation model to evaluate risk-return trade-offs across multiple scenarios, enabling data-driven portfolio optimization using Sharpe ratio analysis.Implemented advanced diversification strategies and historical return analysis to identify optimal risk management and return potential portfolios, achieving measurable performance enhancements.",
    technologies: ["Python", "Excel"],
    projectUrl: "https://github.com/Ansuman9720/Financial-Analysis-in-Python/blob/main/Nifty_Portfolio%20Optimization%20(1).ipynb",
    imageUrl:
      "",
    codeUrl: "https://github.com/Ansuman9720/Financial-Analysis-in-Python",
  },
];
