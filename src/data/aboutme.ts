export interface AboutMe {
  name: string;
  title: string;
  institution: string;
  description: string;
  email: string;
  imageUrl?: string;
  blogUrl?: string;
  cvUrl?: string;
  googleScholarUrl?: string;
  twitterUsername?: string;
  githubUsername?: string;
  linkedinUsername?: string;
  funDescription?: string; // Gets placed in the left sidebar
  secretDescription?: string; // Gets placed in the bottom
  altName?: string;
  institutionUrl?: string;
}

export const aboutMe: AboutMe = {
  name: "Ansuman Rath",
  title: "Associate Consulting",
  institution: "Acuity Knoweldge Partners",
  // Note that links work in the description
  description:
    "Finance professional with 4+ years of experience in investment research, performance benchmarking, and strategic advisory, supporting leading global financial institutions. Expertise in financial analysis, market sizing, forecasting, KPI development and performance evaluation across asset management businesses. Proven ability to develop analytical frameworks, generate actionable insights, and deliver executive-level recommendations that drive strategic decision-making and business performance improvement.",
  email: "Ansumanrath.career@gmail.com",
  imageUrl:
    "https://images.unsplash.com/photo-1581481615985-ba4775734a9b?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  googleScholarUrl: "",
  githubUsername: "Ansuman9720",
  linkedinUsername: "Ansuman Rath",
  twitterUsername: "",
  blogUrl: "",
  cvUrl: "/Ansuman_Rath_CV.pdf",
  institutionUrl: "",
  // altName: "",
  // secretDescription: "I like dogs.",
};
