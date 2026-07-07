export interface Education {
  year: string;
  institution: string;
  degree: string;
  advisor?: string;
  thesis?: string;
  thesisUrl?: string;
}

export const educationData: Education[] = [
  // If you don't want to show education, just make the array empty.
  {
    year: "2020-2022",
    institution: "National Institute of Securities Market",
    degree: "PGDM in Securities Market",
    advisor: "",
  },
  {
    year: "2015-2018",
    institution: "Utkal University",
    degree: "Bachelors in Commerce",
    thesis: "",
    // Optional links to thesis
    // thesisUrl: ""
  },
];
