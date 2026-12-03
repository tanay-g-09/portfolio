export type Credential = {
  title: string;
  issuer: string;
  date: string;
  detail?: string;
  /** Only set when the certificate itself prints a public verification URL. */
  verifyUrl?: string;
};

export type CredentialGroup = {
  id: "professional" | "coursework" | "simulations" | "hackathons";
  title: string;
  items: Credential[];
};

/** Every entry below is backed by a certificate file or the resume. */
export const credentialGroups: CredentialGroup[] = [
  {
    id: "professional",
    title: "Professional certification",
    items: [
      {
        title: "Salesforce Certified Platform Developer",
        issuer: "Salesforce",
        date: "October 2026",
        detail: "Credential ID 8237384 · Apex, SOQL, Lightning Web Components",
      },
    ],
  },
  {
    id: "coursework",
    title: "Academic coursework",
    items: [
      {
        title: "CS50x: Introduction to Computer Science",
        issuer: "Harvard University",
        date: "2025",
        detail: "Ten problem sets and a final project",
        verifyUrl: "https://cs50.harvard.edu/certificates/7f3b7557-c7f6-42d4-86b3-f3697fdb76a4",
      },
      {
        title: "Artificial Intelligence Primer",
        issuer: "Infosys",
        date: "April 2026",
      },
    ],
  },
  {
    id: "simulations",
    title: "Virtual job simulations",
    items: [
      { title: "Software Engineering", issuer: "JPMorgan Chase · Forage", date: "June 2026", detail: "Kafka, H2 and REST API integration" },
      { title: "Advanced Software Engineering", issuer: "Walmart Global Tech · Forage", date: "June 2026", detail: "Data structures, architecture, relational design" },
      { title: "Software Engineer at a Start-Up", issuer: "Y Combinator · Forage", date: "June 2026" },
      { title: "GenAI-Powered Data Analytics", issuer: "Tata · Forage", date: "April 2026" },
      { title: "Technology", issuer: "Deloitte · Forage", date: "April 2026" },
    ],
  },
  {
    id: "hackathons",
    title: "Hackathon participation",
    items: [
      { title: "Codeathon (preliminary round)", issuer: "Forge Alumnus × InnoYatra × HackForge.ai", date: "September 2026", detail: "Hosted at GCET; worked on CryptoNex" },
      { title: "HackVerse 1.0", issuer: "Canaco Technologies", date: "April 2026", detail: "24-hour AI hackathon" },
      { title: "HackWithHyderabad 3.0", issuer: "Participant", date: "" },
    ],
  },
];
