export type Credential = {
  title: string;
  issuer: string;
  date: string;
  detail?: string;
  /** Only set when the certificate itself prints a public verification URL. */
  verifyUrl?: string;
};

export type CredentialGroup = {
  id: "professional" | "coursework" | "simulations" | "competitions";
  title: string;
  blurb: string;
  items: Credential[];
};

/** Every entry below is backed by a certificate file or the résumé. Dates come from the documents. */
export const professional: Credential = {
  title: "Salesforce Certified Platform Developer",
  issuer: "Salesforce",
  date: "October 2026",
  detail: "Credential ID 8237384",
};

export const credentialGroups: CredentialGroup[] = [
  {
    id: "coursework",
    title: "Academic coursework",
    blurb: "University-level courses completed in full.",
    items: [
      {
        title: "CS50x: Introduction to Computer Science",
        issuer: "Harvard University",
        date: "2025",
        detail: "Problem sets and a final project",
        verifyUrl: "https://cs50.harvard.edu/certificates/7f3b7557-c7f6-42d4-86b3-f3697fdb76a4",
      },
      { title: "Artificial Intelligence Primer", issuer: "Infosys", date: "April 2026" },
    ],
  },
  {
    id: "simulations",
    title: "Virtual job simulations",
    blurb: "Self-paced Forage programmes that mimic a company’s engineering work. They are not certifications.",
    items: [
      { title: "Advanced Software Engineering", issuer: "Walmart Global Tech", date: "June 2026", detail: "Data structures, architecture and relational design" },
      { title: "Software Engineering", issuer: "JPMorgan Chase", date: "June 2026", detail: "Kafka, H2 and REST API integration" },
      { title: "GenAI-Powered Data Analytics", issuer: "Tata", date: "April 2026" },
      { title: "Software Engineer at a Start-Up", issuer: "Y Combinator", date: "June 2026" },
      { title: "Technology", issuer: "Deloitte", date: "April 2026" },
    ],
  },
  {
    id: "competitions",
    title: "Codeathons & hackathons",
    blurb: "Team events. Participation certificates unless stated.",
    items: [
      {
        title: "Grand Codeathon, Microsoft Office",
        issuer: "Forge Alumnus × InnoYatra × HackForge.ai",
        date: "2026",
        detail: "Reached through the preliminary round below; project: CryptoNex",
      },
      {
        title: "Codeathon preliminary round, GCET",
        issuer: "Forge Alumnus × InnoYatra × HackForge.ai",
        date: "17 September 2026",
        detail: "Eight-hour round; team placed top three; project: Retensa",
      },
      { title: "HackVerse 1.0", issuer: "Canaco Technologies", date: "April 2026", detail: "24-hour AI hackathon" },
      { title: "HackWithHyderabad 3.0", issuer: "Participant", date: "" },
    ],
  },
];
