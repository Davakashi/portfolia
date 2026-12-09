export interface Project {
  slug: string;
  title: string;
  /** "hackathon" projects get the large card with a result badge */
  kicker: "hackathon" | "web app";
  year?: string;
  image: string;
  imageAlt: string;
  /** short text on the card */
  blurb: string;
  /** longer text in the detail modal */
  summary: string;
  role: string;
  status: string;
  context: string;
  problem?: string;
  solution?: string;
  result?: string;
  features: string[];
  /** small chips on the card */
  tags: string[];
  /** chips in the modal */
  stack: string[];
  url?: string;
  urlLabel?: string;
}

// Display order: cards, modal prev/next and command palette all follow this array.
export const projects: Project[] = [
  {
    slug: "carbon-credit-marketplace",
    title: "Carbon Credit Marketplace",
    kicker: "hackathon",
    year: "2024",
    image: "/events/must-startup-2024.jpg",
    imageAlt: "The team at MUST Startup 2024",
    blurb: "A blockchain-based marketplace for carbon credits.",
    summary: "A blockchain-based marketplace for carbon credits.",
    role: "Developer",
    status: "1st place",
    context: "MUST Startup 2024",
    features: [],
    tags: ["blockchain", "marketplace"],
    stack: ["Blockchain"],
  },
  {
    slug: "ai-safety-helmet",
    title: "AI Safety Helmet",
    kicker: "hackathon",
    year: "2025",
    image: "/events/must-startup-2025.jpg",
    imageAlt: "The team at MUST Startup 2025",
    blurb: "A smart helmet with an AI camera for hazard detection and impact alerts.",
    summary: "A smart helmet with an AI camera for hazard detection and impact alerts.",
    role: "Developer",
    status: "3rd place",
    context: "MUST Startup 2025",
    features: ["AI camera for hazard detection", "Impact alerts"],
    tags: ["computer vision", "iot"],
    stack: ["Computer vision", "IoT"],
  },
  {
    slug: "smart-city-system",
    title: "Smart City System",
    kicker: "hackathon",
    year: "2026",
    image: "/events/dev-hackathon-2026-card.jpg",
    imageAlt: "The team at Dev Hackathon 2026",
    blurb: "A smart city system.",
    summary: "A smart city system built at Dev Hackathon 2026.",
    role: "Developer",
    status: "3rd place",
    context: "Dev Hackathon 2026",
    features: [],
    tags: ["smart city"],
    stack: ["Smart city"],
  },
  {
    slug: "moviedb-explorer",
    title: "MovieDB Explorer",
    kicker: "web app",
    image: "/projects/moviedb.jpg",
    imageAlt: "MovieDB Explorer screenshot",
    blurb:
      "Search and explore movies through the TMDB API, with details, ratings, genres and poster previews in a responsive React UI.",
    summary: "A web app for exploring and searching movies using the TMDB API.",
    role: "Solo developer",
    status: "Open source",
    context: "Personal project",
    problem: "Finding a movie and its key details quickly across a large catalogue.",
    solution: "A React front end on the TMDB API with search, detail pages and poster previews.",
    result: "Live at davakashi.github.io/MovieDB.",
    features: ["Movie search", "Details, ratings and genres", "Poster previews", "Responsive UI"],
    tags: [],
    stack: ["React", "TMDB API"],
    url: "https://davakashi.github.io/MovieDB/",
    urlLabel: "live demo",
  },
];
