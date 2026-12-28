export type Entry = {
  title: string;
  org: string;
  period: string;
  location?: string;
  points?: string[];
};

export const experience: Entry[] = [
  {
    title: "Data Analysis Intern",
    org: "Vijas Technology Pvt Ltd",
    period: "1 – 30 June 2026",
    location: "Remote",
    points: [
      "Cleaned and analysed the Online Retail II dataset (1.07M transaction records) in Pandas: removed duplicates, cancelled orders and invalid values, engineered a revenue feature and applied IQR outlier filtering before EDA.",
      "Delivered a reproducible Jupyter notebook and written report, iterating on reviewer feedback to explain results to non-specialist readers.",
    ],
  },
];

export const education: Entry[] = [
  {
    title: "B.Tech, Computer Science and Engineering",
    org: "Geethanjali College of Engineering and Technology",
    period: "Aug 2024 – 2028",
    location: "Hyderabad, Telangana",
    points: [
      "GPA 8.28 / 10. Currently in third year.",
      "Coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Systems, Computer Networks, Artificial Intelligence.",
    ],
  },
];
