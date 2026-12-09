export interface SkillGroup {
  folder: string;
  /** reveal stagger between chips, ms */
  stagger: number;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  { folder: "frontend/", stagger: 60, items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS"] },
  { folder: "backend/", stagger: 60, items: ["Go (Gin)", "Node.js", "REST APIs", "MongoDB", "PostgreSQL", "MySQL"] },
  {
    folder: "cloud-devops/",
    stagger: 50,
    items: ["AWS (S3)", "Vercel", "Docker", "Kubernetes", "Jenkins", "ArgoCD", "Grafana", "Prometheus"],
  },
  { folder: "languages-tools/", stagger: 60, items: ["Java", "Python", "Git", "Linux", "Figma"] },
];

export const marquee = ["Next.js", "Go", "TypeScript", "MongoDB", "Docker", "Kubernetes", "AWS", "ArgoCD", "Grafana"];
