export type Credential = {
  title: string;
  issuer: string;
  date: string;
  detail?: string;
  /** Only set when the certificate itself prints a public verification URL. */
  verifyUrl?: string;
};

export type CredentialGroup = {
  id: "coursework" | "simulations" | "competitions";
  title: string;
  blurb: string;
  items: Credential[];
};

/** Every entry below is backed by a certificate file or the résumé. Dates come from the documents. */
export const professional: Credential = {
  title: "Salesforce Certified Platform Developer",
  issuer: "Salesforce",
  date: "24 October 2026",
  detail: "Credential ID 8237384 · section scores 88–100%",
};

/** An industry assessment, not a vendor certification: kept visually separate from the Salesforce credential. */
export const assessment: Credential = {
  title: "AWS Cloud Practitioner Assessment",
  issuer: "nasscom",
  date: "23 December 2026",
  detail: "Gold, 100%",
};

export const inPreparation = "AWS Certified Cloud Practitioner (CLF-C02)";

export const credentialGroups: CredentialGroup[] = [
  {
    id: "coursework",
    title: "Coursework & practice",
    blurb: "Courses completed in full, and practice-problem sets.",
    items: [
      {
        title: "CS50x: Introduction to Computer Science",
        issuer: "Harvard University",
        date: "2025",
        detail: "Ten problem sets and a final project",
        verifyUrl: "https://cs50.harvard.edu/certificates/7f3b7557-c7f6-42d4-86b3-f3697fdb76a4",
      },
      { title: "Artificial Intelligence Primer", issuer: "Infosys", date: "25 April 2026" },
      { title: "500 difficulty rating", issuer: "CodeChef", date: "4 March 2026", detail: "All practice problems completed" },
      { title: "JavaScript Projects for Beginners", issuer: "CodeChef", date: "5 March 2026", detail: "All practice problems completed" },
    ],
  },
  {
    id: "simulations",
    title: "Virtual job simulations",
    blurb: "Self-paced Forage programmes that mimic a company’s work. They are not certifications.",
    items: [
      { title: "Advanced Software Engineering", issuer: "Walmart Global Tech", date: "June 2026", detail: "Data structures, architecture and relational design" },
      { title: "Software Engineering", issuer: "JPMorgan Chase", date: "June 2026", detail: "Kafka, H2 and REST API integration" },
      { title: "Quantitative Research", issuer: "JPMorgan Chase", date: "June 2026", detail: "Price data, commodity contract pricing, credit risk" },
      { title: "Software Engineer at a Start-Up", issuer: "Y Combinator", date: "June 2026", detail: "Full-stack feature work and analytics" },
      { title: "Cybersecurity Analyst", issuer: "Tata", date: "April 2026", detail: "Identity and access management" },
      { title: "GenAI-Powered Data Analytics", issuer: "Tata", date: "April 2026" },
      { title: "Cybersecurity", issuer: "Mastercard", date: "April 2026", detail: "Phishing simulation design and analysis" },
      { title: "Cyber", issuer: "Deloitte", date: "April 2026" },
      { title: "Technology", issuer: "Deloitte", date: "April 2026" },
      { title: "Data Analytics", issuer: "Deloitte", date: "April 2026" },
      { title: "Operations", issuer: "Goldman Sachs", date: "April 2026" },
    ],
  },
  {
    id: "competitions",
    title: "Hackathons, codeathons & events",
    blurb: "Mostly team events. Participation certificates unless stated.",
    items: [
      {
        title: "AWS Winter Hacks 2026",
        issuer: "Team Core Vortex",
        date: "December 2026",
        detail: "Project: HearthNet",
      },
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
      {
        title: "HackWithHyderabad 3.0",
        issuer: "Hack With India × Devnovate",
        date: "3 October 2026",
        detail: "Eight-hour hackathon at the Microsoft Office, Hyderabad",
      },
      { title: "HackVerse 1.0", issuer: "Canaco Technologies", date: "April 2026", detail: "24-hour AI hackathon" },
      {
        title: "Introduction to App Development",
        issuer: "Forge Alumnus",
        date: "31 October 2026",
        detail: "Workshop on Android app development",
      },
    ],
  },
];
