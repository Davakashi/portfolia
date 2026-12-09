export const site = {
  name: ["Davaajargal", "Tumurtogoo"] as const,
  handle: "Davakashi",
  domain: "davakashi.dev",
  title: "Davaajargal Tumurtogoo — Full-Stack Developer",
  description:
    "Full-stack developer from Ulaanbaatar building web apps with Go and Next.js, and the pipelines that ship them. Open to full-time Frontend, Full-Stack and DevOps roles.",
  email: "daavka.desu@gmail.com",
  github: { label: "github.com/Davakashi", url: "https://github.com/Davakashi" },
  linkedin: { label: "Davaajargal Tumurtogoo", url: "https://www.linkedin.com/in/davaajargal-tumurtogoo-a32a48385/" },
  cv: "/Davakashi-CV.pdf",
  location: "Ulaanbaatar, Mongolia",
  availability: "Open to full-time roles",
  roles: ["Full-Stack Developer", "Go & Next.js Engineer", "DevOps Enthusiast"],
  // hero tagline, split into words at render; tone sets the colour
  tagline: [
    { text: "I build", tone: "text" },
    { text: "web apps", tone: "accent" },
    { text: "and the pipelines that ship them.", tone: "muted" },
  ] as const,
  heroMeta: ["lang: mn, en", "tz: UTC+8"],
  photo: { src: "/profile.jpg", tag: "IMG_1070.jpg", alt: "Portrait of Davaajargal Tumurtogoo" },
  terminal: [
    { cmd: "whoami", out: "Davakashi, Full-Stack Developer" },
    { cmd: "cat location.txt", out: "Ulaanbaatar, Mongolia (UTC+8)" },
    { cmd: "cat roles.txt", out: "frontend · full-stack · devops" },
    { cmd: "ls ./stack", out: "nextjs  go  mongodb  docker  k8s" },
    { cmd: "status --availability", out: "open to full-time roles", dot: true },
  ],
};

// Order drives the section rail; `nav` marks entries shown in the top nav / mobile menu.
export const sections = [
  { id: "top", label: "top", nav: false },
  { id: "about", label: "about", nav: true },
  { id: "skills", label: "skills", nav: true },
  { id: "projects", label: "projects", nav: true },
  { id: "experience", label: "experience", nav: true },
  { id: "education", label: "education", nav: false },
  { id: "contact", label: "contact", nav: true },
];

export const about = {
  paragraphs: [
    "I'm Davaajargal Tumurtogoo, Davakashi online, a full-stack developer from Ulaanbaatar with a Bachelor of Engineering in Computer Software Engineering and about a year and a half of professional experience. I take products from an empty repo to production: the data model, the Go services, the Next.js front end, and the pipeline that deploys them.",
    "At university I'm part of the Mentor Student club, where senior students mentor younger students in information technology. As a club we enter hackathons and startup competitions and build projects together, which taught me to scope tightly and ship early.",
  ],
  principles: [
    {
      title: "Shipping real products",
      text: "Live users and real deadlines. At Fundea I work on a platform running in production at fundea.mn.",
    },
    {
      title: "Clean architecture",
      text: "Clear boundaries between services, typed contracts, code the next developer can read.",
    },
    { title: "DevOps from day one", text: "Docker, CI/CD and monitoring set up early, so releases are routine." },
  ],
  stats: [
    { value: 1.5, decimals: 1, plus: true, label: "years of professional experience" },
    { value: 4, decimals: 0, plus: true, label: "projects shipped" },
    { value: 3, decimals: 0, plus: false, label: "hackathon podium finishes" },
  ],
};

export const education = {
  degree: "B.E. Computer Software Engineering",
  school: "Mongolian University of Science and Technology",
  years: "2022 – 2026",
  gpa: "3.75",
  rows: [
    { label: "club", text: "Mentor Student club: mentoring, hackathons and team projects" },
    { label: "results", text: "1st at MUST Startup 2024, 3rd at MUST Startup 2025, 3rd at Dev Hackathon 2026" },
  ],
};
