export const profile = {
  name: "Ochonogor Endurance Chibeze",
  role: "Senior Software Engineer",
  location: "Lagos, Nigeria",
  email: "chibeze.ochonogor@gmail.com",
  portfolio: "https://classeze.github.io",
  linkedin: "https://www.linkedin.com/in/chibeze-ochonogor",
  github: "https://github.com/classEze",
  summary:
    "I build and maintain enterprise applications, backend services and cloud-deployed systems. My experience spans full-stack engineering, distributed systems, application security and delivery automation.",
};

export const highlights = [
  { value: "9+ years", label: "Professional software engineering" },
  { value: "1M+", label: "Users served by a promotional platform I worked on" },
  { value: "10+", label: "Brands supported by that platform" },
  { value: "5 engineers", label: "Team leadership on product delivery" },
];

export const projects = [
  {
    name: "Digital Promotional System",
    type: "Enterprise loyalty & promotions",
    description:
      "A B2B platform for brand onboarding, user management, promotional-code generation, campaign execution and customer rewards.",
    contribution:
      "Contributed to product development and maintenance across application services, user management, messaging workflows, deployment and security.",
    scale: "Reported platform scale: 1M+ users and 10+ brands.",
    technologies: [
      "Java",
      "Spring Boot",
      "React",
      "TypeScript",
      "Kafka",
      "BullMQ",
      "Kubernetes",
    ],
  },
  {
    name: "Voucher Management System",
    type: "Voucher commerce & merchant redemption",
    description:
      "A platform that enables customers to purchase partner vouchers and redeem them at participating merchant locations.",
    contribution:
      "Led a five-engineer team in delivering the platform. Add a more detailed account of your individual technical contributions here.",
    scale:
      "Retail partners included major shopping malls and merchants in Nigeria.",
    technologies: ["Java", "React", "Microservices", "Docker", "Kubernetes"],
  },
  {
    name: "Points-Based Loyalty System",
    type: "Customer rewards",
    description:
      "A loyalty solution that awards points for customer purchases and selected service interactions according to configurable business rules.",
    contribution:
      "Describe the services, rules engine, integrations or user-facing capabilities you personally worked on.",
    scale:
      "Integrated to over 10 brands in the Nigeria market to drive user engagement and customer loyalty.",
    technologies: [
      "Backend services",
      "Business rules",
      "Messaging",
      "Databases",
    ],
  },
  {
    name: "BGPay",
    type: "Payment platform",
    description:
      "A payment platform delivered during your time at Babban Gona to support business operations.",
    contribution:
      "Led a five-engineer team. Add the architecture, integrations and your own implementation responsibilities where disclosure is permitted.",
    scale: "Served over 50,000 users across Nigeria.",
    technologies: [
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "GCP",
      "Reactjs",
    ],
  },
];

export const experience = [
  {
    company: "Interswitch Group",
    role: "Senior Software Developer",
    period: "May 2022 – Present",
    detail:
      "Enterprise loyalty, Payment Gateway Integration,  promotional, voucher and customer-rewards platforms; backend services, frontend applications, messaging, Kubernetes delivery and monitoring.",
  },
  {
    company: "Babban Gona",
    role: "Team Lead",
    period: "February 2021 – May 2022",
    detail:
      "Led a five-engineer team delivering BGPay and contributed to AgricOs microservices and GKE deployment workflows.",
  },
  {
    company: "Mutual Benefits Assurance Plc",
    role: "Software Developer",
    period: "January 2020 – February 2021",
    detail:
      "Insurance and HR enterprise applications, APIs, reporting utilities and authentication.",
  },
  {
    company: "MiddleTrust LLC",
    role: "Full-Stack Developer",
    period: "June 2017 – January 2020",
    detail:
      "React interfaces, Node.js APIs, application state management, validation and payment-gateway integrations.",
  },
];

export const skillGroups = [
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend",
    items: ["Java", "Spring Boot", "Node.js", "Express", ".NET", "REST APIs"],
  },
  {
    title: "Distributed systems",
    items: [
      "Microservices",
      "Apache Kafka",
      "BullMQ",
      "Redis",
      "Asynchronous processing",
    ],
  },
  {
    title: "Cloud & delivery",
    items: [
      "Docker",
      "Kubernetes",
      "GCP / GKE",
      "AWS",
      "Azure",
      "Jenkins",
      "Argo CD",
      "GitHub Actions",
      "Cloudflare R2",
    ],
  },
  {
    title: "Data & observability",
    items: ["PostgreSQL", "SQL Server", "MySQL", "MongoDB", "Datadog"],
  },
];
