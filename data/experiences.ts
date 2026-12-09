export interface Experience {
  period: string;
  role: string;
  company: string;
  logo: string;
  logoAlt: string;
  /** tile behind the logo */
  logoBg: string;
  logoPadding: number;
  paragraphs: string[];
  tech: string[];
}

export const experiences: Experience[] = [
  {
    period: "Nov 2025 – present",
    role: "Full-Stack Developer",
    company: "Fundea LLC · Ulaanbaatar",
    logo: "/logos/fundea.png",
    logoAlt: "Fundea logo",
    logoBg: "#FFFFFF",
    logoPadding: 0,
    paragraphs: [
      "Working on the fundea.mn crowdfunding platform with React, Next.js, Node.js and Go: building web features, REST APIs and system integrations, shipping new functionality and fixing bugs. Day to day I use Docker and Git in a team workflow focused on reliability and code quality.",
    ],
    tech: ["React", "Next.js", "Node.js", "Go", "REST APIs", "Docker"],
  },
  {
    period: "Jun 2025 – Aug 2025 · internship",
    role: "DevOps Engineer Intern",
    company: "Khan Bank",
    logo: "/logos/khanbank-emblem.png",
    logoAlt: "Khan Bank logo",
    logoBg: "#FFFFFF",
    logoPadding: 0,
    paragraphs: [
      "Managed and automated CI/CD pipelines with Jenkins and ArgoCD, deployed and monitored containerized apps on Docker and Kubernetes, set up Prometheus and Grafana monitoring and alerting, and worked in a Linux environment with Git alongside the development team.",
    ],
    tech: ["Jenkins", "ArgoCD", "Docker", "Kubernetes", "Grafana", "Prometheus"],
  },
  {
    period: "Oct 2023 – Nov 2023 · part-time",
    role: "Software QA Tester",
    company: "Erxes Mongolia LLC",
    logo: "/logos/erxes.png",
    logoAlt: "Erxes logo",
    logoBg: "#FFFFFF",
    logoPadding: 6,
    paragraphs: [
      "Tested customer engagement and growth marketing tools: created and executed test cases, reported bugs and worked with developers to improve stability and user experience.",
    ],
    tech: ["Qase.io", "Cypress"],
  },
  {
    period: "during university",
    role: "Mentor Student club",
    company: "Member · mentoring, hackathons, team projects",
    logo: "/logos/mentor-student.svg",
    logoAlt: "Mentor Student club logo",
    logoBg: "#111827",
    logoPadding: 8,
    paragraphs: [
      "A student club where senior students mentor younger students in information technology. We enter hackathons and startup competitions as a club and develop projects together.",
      "1st place at MUST Startup 2024, 3rd at MUST Startup 2025 and 3rd at Dev Hackathon 2026.",
    ],
    tech: [],
  },
];
