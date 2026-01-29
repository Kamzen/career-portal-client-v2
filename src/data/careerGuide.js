// Centralized data mapped from the FASSET Career Guide
// This file contains the official career pathways, subject requirements, and occupational data

// FASSET Top 10 Ranked Occupations with required subjects and study paths
export const careers = [
  // Rank 1: External Auditor
  {
    rank: 1,
    name: "External Auditor",
    field: "Finance & Accounting",
    icon: "AccountBalanceIcon",
    color: "#4caf50",
    description:
      "Independent professional who conducts external audits of companies",
    subjects: [
      { name: "Mathematics", grade: "Level 6+", required: true },
      { name: "Accounting", grade: "Level 6+", required: true },
      { name: "English", grade: "Level 5+", required: true }
    ],
    careerPath: "BCom Accounting → SAICA Training → Registered Auditor (RA)",
    averageSalary: "R450,000 - R1,200,000",
    specializations: ["Forensic Auditor", "Investigator"],
    professional_body: "IRBA (Independent Regulatory Board for Auditors)"
  },

  // Rank 2: Management Consultant
  {
    rank: 2,
    name: "Management Consultant",
    field: "Business & Management",
    icon: "BusinessIcon",
    color: "#ff9800",
    description:
      "Help organizations solve issues and improve business performance",
    subjects: [
      { name: "Mathematics", grade: "Level 5+", required: true },
      { name: "English", grade: "Level 4+", required: true },
      { name: "Business Studies", grade: "Level 5+", required: false }
    ],
    careerPath:
      "Any degree (Business, Economics, Engineering, Finance) → MBA (optional)",
    averageSalary: "R500,000 - R1,200,000",
    specializations: [
      "Business Analyst",
      "Technology Development Coordinator",
      "Commercial Analyst",
      "Operations Analyst"
    ],
    professional_body:
      "IMCSA (Institute of Management Consultants and Master Coaches)"
  },

  // Rank 3: Accountant in Practice
  {
    rank: 3,
    name: "Accountant in Practice",
    field: "Finance & Accounting",
    icon: "AccountBalanceIcon",
    color: "#4caf50",
    description:
      "Qualified professional who solves financial and business problems",
    subjects: [
      { name: "Mathematics", grade: "Level 6+", required: true },
      { name: "Accounting", grade: "Level 5+", required: true },
      { name: "English", grade: "Level 5+", required: true }
    ],
    careerPath:
      "BCom Accounting or National Diploma → Professional qualification",
    averageSalary: "R350,000 - R900,000",
    specializations: ["Chartered Accountant", "Professional Accountant (SA)"],
    professional_body: "SAICA, SAIPA, or ACCA"
  },

  // Rank 4: Finance Manager / Chief Financial Officer
  {
    rank: 4,
    name: "Finance Manager / Chief Financial Officer",
    field: "Finance & Accounting",
    icon: "AccountBalanceIcon",
    color: "#4caf50",
    description: "Manage and control financial matters of a company",
    subjects: [
      { name: "Mathematics", grade: "Level 6+", required: true },
      { name: "Accounting", grade: "Level 5+", required: true },
      { name: "English", grade: "Level 5+", required: true }
    ],
    careerPath: "Start as Accountant → 5+ years experience → MBA (recommended)",
    averageSalary: "R600,000 - R2,000,000",
    specializations: [
      "Chief Accountant",
      "Budget Manager",
      "Cost Accountant",
      "Project Accountant"
    ],
    professional_body: "SAICA or SAIPA"
  },

  // Rank 5: Financial Accountant
  {
    rank: 5,
    name: "Financial Accountant",
    field: "Finance & Accounting",
    icon: "AccountBalanceIcon",
    color: "#4caf50",
    description: "Manage company financial records and reporting",
    subjects: [
      { name: "Mathematics", grade: "Level 5+", required: true },
      { name: "Accounting", grade: "Level 5+", required: true },
      { name: "English", grade: "Level 4+", required: true }
    ],
    careerPath: "BCom Accounting → Professional Accountant designation",
    averageSalary: "R400,000 - R1,000,000",
    specializations: [
      "Company Accountant",
      "Corporate Accountant",
      "Bank Accountant"
    ],
    professional_body: "SAICA, SAIPA, or ACCA"
  },

  // Rank 6: Tax Professional
  {
    rank: 6,
    name: "Tax Professional",
    field: "Finance & Accounting",
    icon: "AccountBalanceIcon",
    color: "#4caf50",
    description: "Provide tax advice and ensure compliance with tax laws",
    subjects: [
      { name: "Mathematics", grade: "Level 5+", required: true },
      { name: "Accounting", grade: "Level 5+", required: true },
      { name: "English", grade: "Level 4+", required: true }
    ],
    careerPath:
      "BCom Accounting → Tax modules → Tax Technician/Tax Advisor qualification",
    averageSalary: "R250,000 - R700,000",
    specializations: ["Tax Analyst", "Transfer Pricing Specialist"],
    professional_body: "SAIT (South African Institute of Tax Professionals)"
  },

  // Rank 7: Financial Investment Advisor
  {
    rank: 7,
    name: "Financial Investment Advisor",
    field: "Finance & Accounting",
    icon: "TrendingUpIcon",
    color: "#4caf50",
    description:
      "Give advice on investing in securities and portfolio management",
    subjects: [
      { name: "Mathematics", grade: "Level 5+", required: true },
      { name: "Economics", grade: "Level 5+", required: false },
      { name: "English", grade: "Level 4+", required: true }
    ],
    careerPath: "BCom Finance/Economics → FSCA FSP License → CFP (optional)",
    averageSalary: "R350,000 - R1,000,000",
    specializations: [
      "Financial Agent",
      "Listed Securities Analyst",
      "Investment Research Analyst"
    ],
    professional_body: "FSCA or FPI (Financial Planning Institute)"
  },

  // Rank 8: Internal Auditor
  {
    rank: 8,
    name: "Internal Auditor",
    field: "Finance & Accounting",
    icon: "AccountBalanceIcon",
    color: "#4caf50",
    description:
      "Independent assurance and consulting activity to add value to operations",
    subjects: [
      { name: "Mathematics", grade: "Level 5+", required: true },
      { name: "Accounting", grade: "Level 5+", required: true },
      { name: "English", grade: "Level 4+", required: true }
    ],
    careerPath:
      "BCom Accounting or Internal Auditing → Diploma: Technician - Internal Auditing",
    averageSalary: "R350,000 - R800,000",
    specializations: ["Audit Consultant", "ICT Internal Auditor"],
    professional_body: "IIA SA (Institute of Internal Auditors South Africa)"
  },

  // Rank 9: Data Scientist
  {
    rank: 9,
    name: "Data Scientist",
    field: "Information Technology",
    icon: "ComputerIcon",
    color: "#2196f3",
    description:
      "Analyze complex data to help businesses make informed decisions",
    subjects: [
      { name: "Mathematics", grade: "Level 6+", required: true },
      { name: "Physical Science", grade: "Level 5+", required: false },
      { name: "English", grade: "Level 4+", required: true }
    ],
    careerPath:
      "BSc Mathematics/Statistics/CS → Machine Learning specialization",
    averageSalary: "R500,000 - R1,500,000",
    specializations: ["Machine Learning Engineer", "AI Specialist"],
    professional_body: "Industry-specific"
  },

  // Rank 10: Compliance Officer
  {
    rank: 10,
    name: "Compliance Officer",
    field: "Finance & Accounting",
    icon: "AccountBalanceIcon",
    color: "#4caf50",
    description:
      "Ensure organization complies with legal and regulatory requirements",
    subjects: [
      { name: "Mathematics", grade: "Level 4+", required: false },
      { name: "English", grade: "Level 5+", required: true },
      { name: "Business Studies", grade: "Level 4+", required: false }
    ],
    careerPath: "Any business degree → Compliance certification/training",
    averageSalary: "R300,000 - R750,000",
    specializations: ["Financial Markets Compliance"],
    professional_body: "Industry regulators (FSCA, IRBA, etc.)"
  }
];

// Subject Requirements by Field of Study
export const fieldSubjectRequirements = {
  "Medicine & Health": {
    required: ["Mathematics", "Physical Science", "Life Sciences"],
    optional: ["Science"],
    description: "Healthcare professions requiring strong science foundation"
  },
  Engineering: {
    required: ["Mathematics", "Physical Science"],
    optional: ["Life Sciences"],
    description: "Engineering disciplines requiring mathematics and physics"
  },
  "Information Technology": {
    required: ["Mathematics", "Physical Science"],
    optional: ["Computer Science"],
    description: "Computing and technology careers"
  },
  "Financial Services": {
    required: ["Mathematics", "Accounting", "English"],
    optional: ["Economics"],
    description: "Finance, accounting, and banking careers"
  },
  "Arts & Social Sciences": {
    required: ["English", "Mathematics or Mathematical Literacy"],
    optional: ["Economics", "Management Sciences"],
    description: "Business, economics, and management careers"
  },
  Education: {
    required: ["Mathematics or Mathematical Literacy", "English"],
    optional: ["Life Sciences", "Physical Science"],
    description: "Teaching and educational roles"
  },
  Law: {
    required: ["English", "Mathematics or Mathematical Literacy"],
    optional: ["Life Orientation"],
    description: "Legal profession careers"
  }
};

export const quizQuestions = [
  {
    id: 1,
    question: "Do you enjoy working with numbers and financial data?",
    field: "Finance",
    icon: "AccountBalanceIcon",
    description:
      "Finance careers involve managing money, investments, and financial planning"
  },
  {
    id: 2,
    question: "Are you interested in programming and building software?",
    field: "IT",
    icon: "ComputerIcon",
    description:
      "IT careers focus on technology, software development, and digital solutions"
  },
  {
    id: 3,
    question:
      "Do you like analyzing business processes and improving efficiency?",
    field: "Business",
    icon: "BusinessIcon",
    description:
      "Business careers involve strategy, management, and organizational development"
  },
  {
    id: 4,
    question:
      "Are you interested in auditing and ensuring regulatory compliance?",
    field: "Finance",
    icon: "AccountBalanceIcon",
    description:
      "Auditing and compliance careers focus on financial controls and governance"
  },
  {
    id: 5,
    question: "Do you want to help businesses make strategic decisions?",
    field: "Business",
    icon: "BusinessIcon",
    description: "Consulting and advisory roles in business transformation"
  },
  {
    id: 6,
    question:
      "Are you curious about data analysis and artificial intelligence?",
    field: "IT",
    icon: "ComputerIcon",
    description:
      "Data science and AI careers leveraging mathematics and programming"
  },
  {
    id: 7,
    question: "Would you like to work with investments and financial markets?",
    field: "Finance",
    icon: "TrendingUpIcon",
    description: "Investment advisory and financial markets careers"
  },
  {
    id: 8,
    question: "Do you enjoy teaching and helping others learn?",
    field: "Education",
    icon: "SchoolIcon",
    description: "Education and training careers"
  },
  {
    id: 9,
    question: "Are you interested in tax planning and compliance?",
    field: "Finance",
    icon: "AccountBalanceIcon",
    description: "Tax professional and advisor careers"
  },
  {
    id: 10,
    question: "Do you want to lead and manage teams in organizations?",
    field: "Business",
    icon: "BusinessIcon",
    description: "Management and leadership opportunities"
  }
];

export const careerSuggestions = {
  Finance: {
    icon: "AccountBalanceIcon",
    color: "#4caf50",
    careers: [
      {
        name: "External Auditor",
        description:
          "Conduct independent audits and express opinions on financial statements",
        salary: "R450k - R1.2M",
        rank: 1
      },
      {
        name: "Finance Manager",
        description: "Manage financial matters and control company finances",
        salary: "R600k - R2M",
        rank: 4
      },
      {
        name: "Financial Accountant",
        description: "Manage company financial records and reporting",
        salary: "R400k - R1M",
        rank: 5
      },
      {
        name: "Tax Professional",
        description: "Provide tax advice and ensure compliance",
        salary: "R250k - R700k",
        rank: 6
      },
      {
        name: "Investment Advisor",
        description: "Give advice on securities and portfolio management",
        salary: "R350k - R1M",
        rank: 7
      },
      {
        name: "Internal Auditor",
        description: "Provide objective assurance on organizational operations",
        salary: "R350k - R800k",
        rank: 8
      }
    ]
  },
  IT: {
    icon: "ComputerIcon",
    color: "#2196f3",
    careers: [
      {
        name: "Data Scientist",
        description: "Analyze complex data to support business decisions",
        salary: "R500k - R1.5M",
        rank: 9
      },
      {
        name: "Software Developer",
        description: "Design and develop software applications",
        salary: "R300k - R800k"
      },
      {
        name: "Systems Architect",
        description: "Design and manage IT infrastructure and systems",
        salary: "R400k - R900k"
      }
    ]
  },
  Business: {
    icon: "BusinessIcon",
    color: "#ff9800",
    careers: [
      {
        name: "Management Consultant",
        description: "Help organizations solve issues and improve performance",
        salary: "R500k - R1.2M",
        rank: 2
      },
      {
        name: "Business Analyst",
        description: "Bridge technology and business to improve processes",
        salary: "R350k - R750k"
      },
      {
        name: "Operations Manager",
        description: "Manage business operations and efficiency",
        salary: "R300k - R700k"
      }
    ]
  },
  Education: {
    icon: "SchoolIcon",
    color: "#9c27b0",
    careers: [
      {
        name: "Educator",
        description: "Teach and develop students in academic subjects",
        salary: "R200k - R500k"
      },
      {
        name: "Training Coordinator",
        description: "Develop and deliver training programs",
        salary: "R250k - R600k"
      }
    ]
  }
};
